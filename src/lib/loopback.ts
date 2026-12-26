// src/lib/loopback.ts
// 接回路（2026-12-26 第一批）：录入即回报 + 待处理 + 清悬置的纯逻辑。
// 只描述状态，不下买卖判断（红线：三行都是状态，买卖自己定）。

import type { OperationRecord } from './operations';
import type { Position } from './positions';

/* ---------------- 日期工具 ---------------- */

export function addBusinessDays(dateStr: string, n: number): string {
  const d = new Date(dateStr + 'T12:00:00');
  let added = 0;
  while (added < n) {
    d.setDate(d.getDate() + 1);
    const day = d.getDay();
    if (day !== 0 && day !== 6) added++;
  }
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function daysBetween(a: string, b: string): number {
  const ms = Date.parse(b + 'T12:00:00') - Date.parse(a + 'T12:00:00');
  return Math.round(ms / 86400000);
}

/* ---------------- 复盘待办 ---------------- */

const ACK_KEY = 'gushenle_review_ack_v1';

export function loadReviewAck(): Set<string> {
  if (typeof window === 'undefined') return new Set();
  try {
    const arr = JSON.parse(window.localStorage.getItem(ACK_KEY) || '[]');
    return new Set(Array.isArray(arr) ? arr : []);
  } catch {
    return new Set();
  }
}

export function ackReview(key: string): void {
  if (typeof window === 'undefined') return;
  const s = loadReviewAck();
  s.add(key);
  try {
    window.localStorage.setItem(ACK_KEY, JSON.stringify([...s].slice(-2000)));
  } catch {
    /* ignore */
  }
}

export interface ReviewTodo {
  key: string;
  op: OperationRecord;
  horizon: 5 | 20;
  dueDate: string;
  overdueDays: number;
}

/** 5/20 个交易日复盘到期（到期后 21 天内仍提醒，未确认的） */
export function reviewTodos(
  ops: OperationRecord[],
  today: string,
  ack: Set<string>,
): ReviewTodo[] {
  const out: ReviewTodo[] = [];
  for (const op of ops) {
    if (!op.date) continue;
    for (const h of [5, 20] as const) {
      const due = addBusinessDays(op.date, h);
      const overdue = daysBetween(due, today);
      const key = `${op.id}:${h}`;
      if (overdue >= 0 && overdue <= 21 && !ack.has(key)) {
        out.push({ key, op, horizon: h, dueDate: due, overdueDays: overdue });
      }
    }
  }
  return out.sort((a, b) => b.overdueDays - a.overdueDays);
}

/* ---------------- 历史同类对比 ---------------- */

export interface HistoryCompare {
  count: number;
  avgPrice: number | null;
  lastDate: string | null;
  lastPrice: number | null;
  /** 本笔价相对历史同类均价的偏离 % */
  vsAvgPct: number | null;
}

export function historyCompare(
  ops: OperationRecord[],
  symbol: string,
  action: 'buy' | 'sell',
  price: number,
  excludeId?: string,
): HistoryCompare {
  const prior = ops
    .filter(
      (o) =>
        o.symbol.toUpperCase() === symbol.toUpperCase() &&
        o.action === action &&
        o.id !== excludeId &&
        o.price > 0,
    )
    .sort((a, b) => b.date.localeCompare(a.date) || b.createdAt - a.createdAt);
  if (prior.length === 0) {
    return { count: 0, avgPrice: null, lastDate: null, lastPrice: null, vsAvgPct: null };
  }
  const avg = prior.reduce((s, o) => s + o.price, 0) / prior.length;
  return {
    count: prior.length,
    avgPrice: Math.round(avg * 100) / 100,
    lastDate: prior[0].date,
    lastPrice: prior[0].price,
    vsAvgPct: avg > 0 ? Math.round(((price - avg) / avg) * 1000) / 10 : null,
  };
}

/* ---------------- 位置格（状态描述，非判断） ---------------- */

export function positionCell(score: number): { zh: string; en: string } {
  if (score >= 80) return { zh: '高位格（律动分 80+）', en: 'High cell (rhythm 80+)' };
  if (score >= 60) return { zh: '偏高格（律动分 60–79）', en: 'Upper cell (rhythm 60–79)' };
  if (score >= 40) return { zh: '中位格（律动分 40–59）', en: 'Middle cell (rhythm 40–59)' };
  if (score >= 20) return { zh: '偏低格（律动分 20–39）', en: 'Lower cell (rhythm 20–39)' };
  return { zh: '低位格（律动分 0–19）', en: 'Low cell (rhythm 0–19)' };
}

/* ---------------- 重放预览（清悬置：先看差在哪，再一键对齐） ---------------- */

export interface ReplayDiff {
  symbol: string;
  /** 当前持仓股数（无持仓为 0） */
  currentShares: number;
  /** 按流水重放应得股数 */
  replayShares: number;
}

export interface ReplayPreview {
  diffs: ReplayDiff[];
  /** 流水里有股数、可重放的笔数 */
  replayable: number;
  /** 无股数、重放跳过的笔数 */
  skippedNoQty: number;
  /** 重放后仍对不上的卖出（流水缺买入） */
  failedSells: number;
}

/**
 * 纯模拟全量重放（与 rebuildPositionsFromOperations 同口径：日期升序、
 * 同日 createdAt 升序、卖出扑空挂起重试），不改任何数据。
 * diffs 非空 = 持仓与流水对不齐（幽灵持仓/漏同步都在这里现形）。
 */
export function previewReplay(ops: OperationRecord[], positions: Position[]): ReplayPreview {
  const sorted = [...ops].sort(
    (a, b) => (a.date || '').localeCompare(b.date || '') || a.createdAt - b.createdAt,
  );
  const book = new Map<string, number>();
  let replayable = 0;
  let skippedNoQty = 0;
  const tryApply = (op: OperationRecord): boolean => {
    const sym = op.symbol.toUpperCase();
    const qty = op.qty as number;
    if (op.action === 'buy') {
      book.set(sym, (book.get(sym) ?? 0) + qty);
      return true;
    }
    const cur = book.get(sym) ?? 0;
    if (cur <= 0) return false;
    book.set(sym, Math.max(0, cur - qty));
    return true;
  };
  let pending: OperationRecord[] = [];
  for (const op of sorted) {
    if (!op.qty || !(op.qty > 0)) {
      skippedNoQty++;
      continue;
    }
    replayable++;
    if (!tryApply(op)) pending.push(op);
  }
  while (pending.length > 0) {
    const before = pending.length;
    const next: OperationRecord[] = [];
    for (const op of pending) if (!tryApply(op)) next.push(op);
    pending = next;
    if (pending.length === before) break;
  }
  const cur = new Map(positions.map((p) => [p.symbol.toUpperCase(), p.shares]));
  const syms = new Set([...cur.keys(), ...book.keys()]);
  const diffs: ReplayDiff[] = [];
  for (const sym of syms) {
    const c = cur.get(sym) ?? 0;
    const r = book.get(sym) ?? 0;
    if (Math.abs(c - r) > 1e-9) diffs.push({ symbol: sym, currentShares: c, replayShares: r });
  }
  diffs.sort((a, b) => a.symbol.localeCompare(b.symbol));
  return { diffs, replayable, skippedNoQty, failedSells: pending.length };
}

/* ---------------- Schwab CSV 解析 ---------------- */

export interface CsvTrade {
  date: string; // YYYY-MM-DD
  symbol: string;
  action: 'buy' | 'sell';
  qty: number;
  price: number;
  /** 文件内顺序（0 起）：同日先后只靠它，绝不重排丢弃 */
  seq: number;
}

/** 极简 CSV 行解析（支持引号与引号内逗号） */
function parseCsvLine(line: string): string[] {
  const out: string[] = [];
  let cur = '';
  let inQ = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (inQ) {
      if (ch === '"') {
        if (line[i + 1] === '"') {
          cur += '"';
          i++;
        } else inQ = false;
      } else cur += ch;
    } else if (ch === '"') inQ = true;
    else if (ch === ',') {
      out.push(cur);
      cur = '';
    } else cur += ch;
  }
  out.push(cur);
  return out.map((s) => s.trim());
}

function parseDateCell(s: string): string | null {
  const t = s.trim().replace(/^"|"$/g, '');
  let m = t.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (m) return `${m[1]}-${m[2]}-${m[3]}`;
  m = t.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})/);
  if (m) return `${m[3]}-${m[1].padStart(2, '0')}-${m[2].padStart(2, '0')}`;
  m = t.match(/^(\d{1,2})\/(\d{1,2})\/(\d{2})$/);
  if (m) return `20${m[3]}-${m[1].padStart(2, '0')}-${m[2].padStart(2, '0')}`;
  return null;
}

function parseNumCell(s: string): number {
  const n = parseFloat(s.replace(/[$,()\s]/g, ''));
  return Number.isFinite(n) ? n : NaN;
}

/**
 * 解析 Schwab 交易导出 CSV（History → Export）。
 * 文件头常有账户信息前言行，表头行含 Date/Action/Symbol/Quantity/Price；
 * 只收 Buy/Sell（Bought/Sold），分红/利息/转账等非交易行跳过并计数。
 * 返回顺序 = 文件原序（seq），导入时再按方向判读真实先后。
 */
export function parseSchwabCsv(text: string): { trades: CsvTrade[]; skipped: number } {
  const lines = text.replace(/^\uFEFF/, '').split(/\r?\n/);
  let headerIdx = -1;
  let cols: Record<string, number> = {};
  for (let i = 0; i < lines.length; i++) {
    const cells = parseCsvLine(lines[i]).map((c) => c.toLowerCase());
    const find = (...names: string[]) => cells.findIndex((c) => names.includes(c));
    const d = find('date');
    const a = find('action', 'type', 'transaction type');
    const s = find('symbol', 'ticker');
    if (d >= 0 && a >= 0 && s >= 0) {
      headerIdx = i;
      cols = {
        date: d,
        action: a,
        symbol: s,
        qty: find('quantity', 'qty', 'shares'),
        price: find('price', 'price/share', 'unit price'),
      };
      break;
    }
  }
  if (headerIdx < 0 || cols.qty < 0 || cols.price < 0) return { trades: [], skipped: 0 };
  const trades: CsvTrade[] = [];
  let skipped = 0;
  for (let i = headerIdx + 1; i < lines.length; i++) {
    if (!lines[i].trim()) continue;
    const cells = parseCsvLine(lines[i]);
    const actionRaw = (cells[cols.action] || '').toLowerCase();
    const action = /^(buy|bought)/.test(actionRaw)
      ? 'buy'
      : /^(sell|sold)/.test(actionRaw)
        ? 'sell'
        : null;
    const date = parseDateCell(cells[cols.date] || '');
    const symbol = (cells[cols.symbol] || '').toUpperCase().replace(/[^A-Z0-9.\-]/g, '');
    const qty = Math.abs(parseNumCell(cells[cols.qty] || ''));
    const price = Math.abs(parseNumCell(cells[cols.price] || ''));
    if (!action || !date || !symbol || !(qty > 0) || !(price > 0)) {
      skipped++;
      continue;
    }
    trades.push({ date, symbol, action, qty, price, seq: trades.length });
  }
  return { trades, skipped };
}

/** 与已有流水比对去重（同日/同标的/同方向/同股数/价差 ≤0.01 视为同一笔） */
export function markCsvDups(
  trades: CsvTrade[],
  ops: OperationRecord[],
): Array<CsvTrade & { dup: boolean }> {
  return trades.map((t) => ({
    ...t,
    dup: ops.some(
      (o) =>
        o.date === t.date &&
        o.symbol.toUpperCase() === t.symbol &&
        o.action === t.action &&
        Math.abs((o.qty ?? 0) - t.qty) < 1e-9 &&
        Math.abs(o.price - t.price) <= 0.01,
    ),
  }));
}

/**
 * 导入顺序：文件原序判方向。Schwab 导出通常最新在上（日期倒序），
 * 同日先后 = seq 倒序；若文件是旧→新，同日 = seq 正序。
 * 返回按真实先后（旧→新）排好的数组，seq 本身不动。
 */
export function importOrder<T extends { date: string; seq: number }>(rows: T[]): T[] {
  if (rows.length < 2) return [...rows];
  const bySeq = [...rows].sort((a, b) => a.seq - b.seq);
  const newestFirst = bySeq[0].date >= bySeq[bySeq.length - 1].date;
  return newestFirst ? bySeq.reverse() : bySeq;
}
