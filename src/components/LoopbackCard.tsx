'use client';

/**
 * 接回路卡（2026-12-26 第一批）：首页顶部「我的变化 + 待处理 + 记一笔」。
 * 录入 3 步：点记一笔 → 选标的填股数/价（价可空，按现价记）→ 保存，
 * 保存立刻回报三样：律动位置格、与自己历史同类对比、5/20 天复盘到期日。
 * Schwab CSV 导入（去重预览、顺序保真）与一键清悬置（重放预览→确认→可恢复）也在这里。
 * 红线：只描述状态，不喊买卖点。
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import { Camera, CheckCircle2, FileUp, PenLine, Undo2, X } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { tx } from '@/lib/hant';
import { loadOperations, todayStr, type OperationRecord } from '@/lib/operations';
import {
  loadPositions,
  saveOperationAndSync,
  undoSaveAndSync,
  applyOperationToPositions,
  markSynced,
  markLastImport,
  lastImportAt,
  type Position,
  type SaveAndSyncResult,
} from '@/lib/positions';
import { rebuildPositionsFromOperations, restoreRebuildBackup, hasRebuildBackup } from '@/lib/rebuild';
import { getRhythm } from '@/lib/market';
import {
  addBusinessDays,
  daysBetween,
  historyCompare,
  importOrder,
  loadReviewAck,
  ackReview,
  markCsvDups,
  parseSchwabCsv,
  positionCell,
  previewReplay,
  reviewTodos,
  type CsvTrade,
} from '@/lib/loopback';

interface Reward {
  syncMsg: string | null;
  syncOk: boolean;
  cellText: string | null;
  historyText: string;
  reviewText: string;
  undo: SaveAndSyncResult;
}

type CsvRow = CsvTrade & { dup: boolean; checked: boolean };

export default function LoopbackCard({
  onGoMemory,
  onGoPortfolio,
}: {
  onGoMemory: () => void;
  onGoPortfolio: () => void;
}) {
  const { lang } = useLanguage();
  const [mounted, setMounted] = useState(false);
  const [ops, setOps] = useState<OperationRecord[]>([]);
  const [positions, setPositions] = useState<Position[]>([]);
  const [ack, setAck] = useState<Set<string>>(new Set());
  const [showForm, setShowForm] = useState(false);
  const [symbol, setSymbol] = useState('');
  const [action, setAction] = useState<'buy' | 'sell'>('buy');
  const [qty, setQty] = useState('');
  const [price, setPrice] = useState('');
  const [date, setDate] = useState(todayStr());
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState('');
  const [reward, setReward] = useState<Reward | null>(null);
  const [csvRows, setCsvRows] = useState<CsvRow[] | null>(null);
  const [csvNote, setCsvNote] = useState('');
  const [clearMsg, setClearMsg] = useState('');
  const [confirmClear, setConfirmClear] = useState(false);
  const csvRef = useRef<HTMLInputElement>(null);

  const refresh = () => {
    setOps(loadOperations());
    setPositions(loadPositions());
    setAck(loadReviewAck());
  };
  useEffect(() => {
    setMounted(true);
    refresh();
  }, []);

  const today = todayStr();
  const todos = useMemo(() => reviewTodos(ops, today, ack), [ops, today, ack]);
  const preview = useMemo(
    () => (ops.length > 0 ? previewReplay(ops, positions) : null),
    [ops, positions],
  );
  const lastOp = ops[0] ?? null;
  const weekCount = ops.filter((o) => daysBetween(o.date, today) >= 0 && daysBetween(o.date, today) < 7).length;
  const chips = useMemo(() => {
    const seen: string[] = [];
    for (const p of positions) if (!seen.includes(p.symbol)) seen.push(p.symbol);
    for (const o of ops) {
      const s = o.symbol.toUpperCase();
      if (!seen.includes(s)) seen.push(s);
      if (seen.length >= 8) break;
    }
    return seen.slice(0, 8);
  }, [positions, ops]);
  const lastImport = mounted ? lastImportAt() : null;
  const importStaleDays =
    lastImport != null ? Math.floor((Date.now() - lastImport) / 86400000) : null;

  if (!mounted) return null;

  const save = async () => {
    const sym = symbol.trim().toUpperCase();
    const q = parseFloat(qty);
    let p = parseFloat(price.replace(/,/g, ''));
    setFormError('');
    if (!sym) {
      setFormError(tx(lang, 'Pick or type a symbol first', '先选或填一个代码'));
      return;
    }
    if (!(q > 0)) {
      setFormError(tx(lang, 'Enter the share count', '填一下股数'));
      return;
    }
    setSaving(true);
    let cellText: string | null = null;
    let score: number | undefined;
    let statusText = '';
    // 填了价格就不等行情：先落账，位置格随后补上（上游慢不能卡录入）
    const fetchCell = async (): Promise<number | null> => {
      try {
        const data = await getRhythm(sym, '3M', { lang });
        score = data.judgment.score;
        statusText = data.judgment.status;
        const cell = positionCell(score);
        cellText = tx(
          lang,
          `Position cell: ${cell.en} · status "${statusText}" (${score} pts, state only)`,
          `位置格：${cell.zh} · 当前状态「${statusText}」（${score} 分，只是状态）`,
        );
        return data.price;
      } catch {
        return null;
      }
    };
    if (!(p > 0)) {
      const live = await fetchCell();
      if (live && live > 0) p = live;
      else {
        setSaving(false);
        setFormError(
          tx(lang, 'No price entered and live quote failed — enter the trade price', '没填价格、现价也没拉到——把成交价填上'),
        );
        return;
      }
    }
    const hist = historyCompare(ops, sym, action, p);
    const res = saveOperationAndSync({
      symbol: sym,
      action,
      price: Math.round(p * 10000) / 10000,
      qty: q,
      date: date || today,
      source: 'one-tap',
      adviceScore: score,
      adviceSnapshot: statusText || undefined,
    });
    const historyText =
      hist.count === 0
        ? tx(lang, `First ${action} of ${sym} on record`, `这是你记录里第一次${action === 'buy' ? '买入' : '卖出'} ${sym}`)
        : tx(
            lang,
            `Your past ${hist.count} ${action === 'buy' ? 'buys' : 'sells'} of ${sym} averaged $${hist.avgPrice} (last ${hist.lastDate} @ $${hist.lastPrice}); this one is ${hist.vsAvgPct != null && hist.vsAvgPct >= 0 ? '+' : ''}${hist.vsAvgPct}% vs that average`,
            `你过去 ${hist.count} 次${action === 'buy' ? '买入' : '卖出'} ${sym} 均价 $${hist.avgPrice}（上次 ${hist.lastDate} @ $${hist.lastPrice}），这笔相对均价 ${hist.vsAvgPct != null && hist.vsAvgPct >= 0 ? '+' : ''}${hist.vsAvgPct}%`,
          );
    setReward({
      syncMsg: res.syncMsg,
      syncOk: res.syncOk,
      cellText,
      historyText,
      reviewText: tx(
        lang,
        `Review due: 5 trading days ~${addBusinessDays(date || today, 5)}, 20 trading days ~${addBusinessDays(date || today, 20)} — it will show in today's to-dos`,
        `复盘到期：5 个交易日约 ${addBusinessDays(date || today, 5)}、20 个交易日约 ${addBusinessDays(date || today, 20)}，到期会进首页待处理`,
      ),
      undo: res,
    });
    setSaving(false);
    setShowForm(false);
    if (!cellText) {
      // 位置格异步补：行情回来后更新回报面板（失败就留空，不假装）
      void fetchCell().then(() => {
        if (cellText) setReward((r) => (r ? { ...r, cellText } : r));
      });
    }
    setQty('');
    setPrice('');
    refresh();
  };

  const onCsvFile = async (f: File) => {
    const text = await f.text();
    const { trades, skipped } = parseSchwabCsv(text);
    if (trades.length === 0) {
      setCsvNote(
        tx(
          lang,
          'No Buy/Sell rows found — export from Schwab History as CSV and try again',
          '没找到 Buy/Sell 行——从 Schwab 的 History 导出 CSV 再试',
        ),
      );
      setCsvRows(null);
      return;
    }
    const rows = markCsvDups(trades, loadOperations()).map((t) => ({ ...t, checked: !t.dup }));
    setCsvRows(rows);
    setCsvNote(
      tx(
        lang,
        `${trades.length} trades parsed${skipped ? `, ${skipped} non-trade rows skipped` : ''}; ${rows.filter((r) => r.dup).length} already on record (unchecked). File order is preserved for same-day sequence.`,
        `解析出 ${trades.length} 笔${skipped ? `，跳过 ${skipped} 行非交易记录` : ''}；${rows.filter((r) => r.dup).length} 笔已在流水里（已取消勾选）。同日先后按文件顺序保真。`,
      ),
    );
  };

  const importCsv = () => {
    if (!csvRows) return;
    const picked = importOrder(csvRows.filter((r) => r.checked && !r.dup));
    const savedOrder: Array<{ id: string; date: string; seq: number }> = [];
    let synced = 0;
    const pending: Array<{ row: CsvRow; opId: string }> = [];
    for (const r of picked) {
      const { rec, syncOk } = saveOperationAndSync({
        symbol: r.symbol,
        action: r.action,
        price: r.price,
        qty: r.qty,
        date: r.date,
        source: 'import',
        thesis: tx(lang, 'Imported from Schwab CSV', 'Schwab CSV 导入'),
      });
      savedOrder.push({ id: rec.id, date: r.date, seq: savedOrder.length });
      if (syncOk) synced++;
      else pending.push({ row: r, opId: rec.id });
    }
    let queue = pending;
    while (queue.length > 0) {
      const before = synced;
      const next: typeof queue = [];
      for (const item of queue) {
        const r = applyOperationToPositions({
          symbol: item.row.symbol,
          action: item.row.action,
          price: item.row.price,
          qty: item.row.qty,
          date: item.row.date,
        });
        if (r.ok) {
          markSynced(item.opId);
          synced++;
        } else next.push(item);
      }
      queue = next;
      if (synced === before) break;
    }
    for (const item of queue) {
      const r = applyOperationToPositions(
        { symbol: item.row.symbol, action: item.row.action, price: item.row.price, qty: item.row.qty, date: item.row.date },
        { allowAbsentSell: true },
      );
      if (r.ok) {
        markSynced(item.opId);
        synced++;
      }
    }
    try {
      const raw = window.localStorage.getItem('gushenle_operations_v1');
      const list = raw ? JSON.parse(raw) : null;
      if (Array.isArray(list) && savedOrder.length > 0) {
        const byId = new Map(savedOrder.map((x) => [x.id, x]));
        for (const rec of list as Array<{ id?: unknown; createdAt?: number }>) {
          const x = rec && typeof rec.id === 'string' ? byId.get(rec.id) : undefined;
          if (x) rec.createdAt = Date.parse(x.date) + x.seq;
        }
        window.localStorage.setItem('gushenle_operations_v1', JSON.stringify(list));
      }
    } catch {
      /* 顺序改写失败不影响导入本身 */
    }
    markLastImport();
    setCsvRows(null);
    setCsvNote(
      tx(lang, `Imported ${picked.length} trades, ${synced} synced to holdings ✓`, `已导入 ${picked.length} 笔，${synced} 笔同步到持仓 ✓`),
    );
    refresh();
  };

  const doClear = () => {
    const r = rebuildPositionsFromOperations();
    setConfirmClear(false);
    setClearMsg(
      tx(
        lang,
        `Replayed ${r.applied} trades; holdings now match the journal${r.failed.length ? ` (${r.failed.length} sells still unmatched — journal is missing buys)` : ''}. Backup saved, restore below if needed.`,
        `已重放 ${r.applied} 笔，持仓与流水对齐${r.failed.length ? `（${r.failed.length} 笔卖出仍对不上——流水缺对应买入）` : ''}。重放前备份已存，需要可恢复。`,
      ),
    );
    refresh();
  };

  const inputCls =
    'w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-emerald-500';

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 space-y-3">
      {/* 我的变化 */}
      <div className="flex items-baseline justify-between gap-2 flex-wrap">
        <h2 className="text-sm font-bold text-slate-100">{tx(lang, 'My changes', '我的变化')}</h2>
        <span className="text-[11px] text-slate-400">
          {tx(
            lang,
            `${positions.length} holdings · ${weekCount} logged this week${lastOp ? ` · last ${lastOp.symbol} ${lastOp.date}` : ' · nothing logged yet'}`,
            `持仓 ${positions.length} 只 · 本周记了 ${weekCount} 笔${lastOp ? ` · 最近一笔 ${lastOp.symbol} ${lastOp.date}` : ' · 还没记过'}`,
          )}
        </span>
      </div>

      {/* 三个入口 */}
      <div className="grid grid-cols-3 gap-2">
        <button
          onClick={() => setShowForm((v) => !v)}
          className="bg-emerald-600 hover:bg-emerald-500 text-white py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-1.5"
        >
          <PenLine className="w-4 h-4" /> {tx(lang, 'Log a trade', '记一笔')}
        </button>
        <button
          onClick={() => csvRef.current?.click()}
          className="bg-slate-800 hover:bg-slate-700 text-slate-200 py-2.5 rounded-xl text-sm font-medium flex items-center justify-center gap-1.5"
        >
          <FileUp className="w-4 h-4" /> Schwab CSV
        </button>
        <button
          onClick={onGoMemory}
          className="bg-slate-800 hover:bg-slate-700 text-slate-200 py-2.5 rounded-xl text-sm font-medium flex items-center justify-center gap-1.5"
        >
          <Camera className="w-4 h-4" /> {tx(lang, 'Screenshot', '截图导入')}
        </button>
        <input
          ref={csvRef}
          type="file"
          accept=".csv,text/csv"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) void onCsvFile(f);
            e.target.value = '';
          }}
        />
      </div>

      {/* 快速表单：3 步内完成 */}
      {showForm && (
        <div className="space-y-2.5 rounded-xl bg-slate-800/60 border border-slate-700/60 p-3">
          {chips.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {chips.map((s) => (
                <button
                  key={s}
                  onClick={() => setSymbol(s)}
                  className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                    symbol === s ? 'bg-emerald-600 text-white' : 'bg-slate-700 text-slate-300'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          )}
          <div className="grid grid-cols-2 gap-2">
            <input
              value={symbol}
              onChange={(e) => setSymbol(e.target.value.toUpperCase())}
              placeholder={tx(lang, 'Symbol', '代码')}
              className={inputCls}
              autoCapitalize="characters"
            />
            <div className="flex gap-2">
              {(['buy', 'sell'] as const).map((a) => (
                <button
                  key={a}
                  onClick={() => setAction(a)}
                  className={`flex-1 rounded-lg text-sm font-medium ${
                    action === a
                      ? a === 'buy'
                        ? 'bg-rose-600 text-white'
                        : 'bg-emerald-600 text-white'
                      : 'bg-slate-700 text-slate-300'
                  }`}
                >
                  {a === 'buy' ? tx(lang, 'Buy', '买入') : tx(lang, 'Sell', '卖出')}
                </button>
              ))}
            </div>
            <input
              type="number"
              inputMode="decimal"
              value={qty}
              onChange={(e) => setQty(e.target.value)}
              placeholder={tx(lang, 'Shares', '股数')}
              className={inputCls}
            />
            <input
              type="number"
              inputMode="decimal"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder={tx(lang, 'Price (blank = live)', '价格（空=现价）')}
              className={inputCls}
            />
          </div>
          <div className="flex gap-2 items-center">
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className={`${inputCls} flex-1`} />
            <button
              onClick={() => void save()}
              disabled={saving}
              className="flex-1 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white py-2 rounded-lg text-sm font-semibold"
            >
              {saving ? tx(lang, 'Saving…', '保存中…') : tx(lang, 'Save', '保存')}
            </button>
          </div>
          {formError && <p className="text-[11px] text-amber-300">⚠️ {formError}</p>}
        </div>
      )}

      {/* 录入即回报 */}
      {reward && (
        <div className="rounded-xl bg-emerald-950/50 border border-emerald-800/60 p-3 space-y-1.5 text-xs text-slate-200 leading-relaxed">
          <div className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <p className="flex-1">
              {reward.syncMsg
                ? tx(lang, `Logged. ${reward.syncMsg}`, `已记入。${reward.syncMsg}`)
                : tx(lang, 'Logged.', '已记入。')}
            </p>
            <button onClick={() => setReward(null)} className="text-slate-500 shrink-0" aria-label="close">
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          {reward.cellText && <p>📍 {reward.cellText}</p>}
          <p>🪞 {reward.historyText}</p>
          <p>🗓️ {reward.reviewText}</p>
          <button
            onClick={() => {
              undoSaveAndSync(reward.undo);
              setReward(null);
              refresh();
            }}
            className="text-[11px] text-sky-400 font-medium flex items-center gap-1"
          >
            <Undo2 className="w-3 h-3" /> {tx(lang, 'Undo this entry', '撤销这一笔')}
          </button>
        </div>
      )}

      {/* CSV 预览 */}
      {csvNote && <p className="text-[11px] text-sky-300 leading-relaxed">{csvNote}</p>}
      {csvRows && (
        <div className="space-y-2">
          <div className="max-h-56 overflow-y-auto rounded-lg border border-slate-800">
            <table className="w-full text-[11px]">
              <tbody>
                {csvRows.map((r, i) => (
                  <tr key={i} className={`border-t border-slate-800 ${r.dup ? 'opacity-40' : ''}`}>
                    <td className="py-1.5 px-2">
                      <input
                        type="checkbox"
                        checked={r.checked}
                        disabled={r.dup}
                        onChange={() =>
                          setCsvRows(csvRows.map((x, j) => (j === i ? { ...x, checked: !x.checked } : x)))
                        }
                        className="w-3.5 h-3.5 accent-emerald-500"
                      />
                    </td>
                    <td className="py-1.5 px-1 text-slate-400 tabular-nums whitespace-nowrap">{r.date}</td>
                    <td className="py-1.5 px-1 text-slate-100 font-semibold">{r.symbol}</td>
                    <td className={`py-1.5 px-1 ${r.action === 'buy' ? 'text-rose-300' : 'text-emerald-300'}`}>
                      {r.action === 'buy' ? tx(lang, 'Buy', '买入') : tx(lang, 'Sell', '卖出')}
                      {r.dup && <span className="text-slate-500"> · {tx(lang, 'on record', '已存在')}</span>}
                    </td>
                    <td className="py-1.5 px-1 text-right text-slate-300 tabular-nums">{r.qty}</td>
                    <td className="py-1.5 px-1 text-right text-slate-300 tabular-nums">${r.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setCsvRows(null)}
              className="flex-1 bg-slate-700 text-slate-200 py-2 rounded-lg text-xs font-medium"
            >
              {tx(lang, 'Cancel', '取消')}
            </button>
            <button
              onClick={importCsv}
              disabled={!csvRows.some((r) => r.checked && !r.dup)}
              className="flex-1 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white py-2 rounded-lg text-xs font-semibold"
            >
              {tx(lang, 'Import', '导入')} ({csvRows.filter((r) => r.checked && !r.dup).length})
            </button>
          </div>
        </div>
      )}

      {/* 待处理 */}
      {(todos.length > 0 || (preview && preview.diffs.length > 0) || (importStaleDays != null && importStaleDays >= 30)) && (
        <div className="rounded-xl bg-slate-800/60 border border-slate-700/60 p-3 space-y-2">
          <h3 className="text-xs font-bold text-slate-200">
            {tx(lang, 'To handle', '待处理')}
            <span className="text-slate-500 font-normal">
              {' '}
              · {todos.length + (preview && preview.diffs.length > 0 ? 1 : 0)}
            </span>
          </h3>
          {todos.slice(0, 5).map((t) => (
            <div key={t.key} className="flex items-center gap-2 text-xs text-slate-300">
              <span className="flex-1 leading-relaxed">
                🗓️ {t.op.symbol} {t.op.action === 'buy' ? tx(lang, 'buy', '买入') : tx(lang, 'sell', '卖出')}{' '}
                {t.op.date} · {tx(lang, `${t.horizon}-day review due`, `${t.horizon} 天复盘到期`)}
                {t.overdueDays > 0 ? tx(lang, ` (${t.overdueDays}d ago)`, `（${t.overdueDays} 天前）`) : ''}
              </span>
              <button onClick={onGoMemory} className="text-sky-400 font-medium shrink-0">
                {tx(lang, 'Review', '去复盘')}
              </button>
              <button
                onClick={() => {
                  ackReview(t.key);
                  refresh();
                }}
                className="text-slate-500 shrink-0"
              >
                {tx(lang, 'Done', '已看')}
              </button>
            </div>
          ))}
          {todos.length > 5 && (
            <button onClick={onGoMemory} className="text-[11px] text-sky-400">
              {tx(lang, `+${todos.length - 5} more reviews in Memory`, `还有 ${todos.length - 5} 条复盘在记忆页`)}
            </button>
          )}

          {/* 一键清悬置：持仓与流水对不齐时出现，先预览差在哪 */}
          {preview && preview.diffs.length > 0 && (
            <div className="space-y-1.5 text-xs text-slate-300 leading-relaxed">
              <p>
                ⚠️{' '}
                {tx(
                  lang,
                  `Holdings and journal disagree on ${preview.diffs.length} symbols: ${preview.diffs
                    .map((d) => `${d.symbol} held ${d.currentShares} vs journal ${d.replayShares}`)
                    .join('; ')}`,
                  `持仓与流水有 ${preview.diffs.length} 只对不齐：${preview.diffs
                    .map((d) => `${d.symbol} 持仓 ${d.currentShares} 股 vs 流水应得 ${d.replayShares} 股`)
                    .join('；')}`,
                )}
              </p>
              {preview.failedSells > 0 && (
                <p className="text-amber-300">
                  {tx(
                    lang,
                    `${preview.failedSells} sells have no matching buys in the journal — replay alone cannot fix those; import the missing history first.`,
                    `另有 ${preview.failedSells} 笔卖出在流水里找不到对应买入——重放治不了，先补导入历史。`,
                  )}
                </p>
              )}
              {!confirmClear ? (
                <button
                  onClick={() => setConfirmClear(true)}
                  className="bg-amber-600 hover:bg-amber-500 text-white px-3 py-1.5 rounded-lg text-xs font-semibold"
                >
                  {tx(lang, 'Align holdings to journal (one click)', '一键按流水对齐持仓')}
                </button>
              ) : (
                <div className="flex gap-2 items-center flex-wrap">
                  <span className="text-amber-300">
                    {tx(
                      lang,
                      'Holdings will be rebuilt from the journal. Current holdings are backed up first.',
                      '持仓将按流水重建，当前持仓先备份。确认？',
                    )}
                  </span>
                  <button onClick={doClear} className="bg-amber-600 text-white px-3 py-1.5 rounded-lg text-xs font-semibold">
                    {tx(lang, 'Confirm', '确认对齐')}
                  </button>
                  <button onClick={() => setConfirmClear(false)} className="text-slate-400 text-xs">
                    {tx(lang, 'Cancel', '取消')}
                  </button>
                </div>
              )}
            </div>
          )}
          {importStaleDays != null && importStaleDays >= 30 && (
            <p className="text-[11px] text-slate-400">
              {tx(
                lang,
                `Last brokerage import was ${importStaleDays} days ago — a fresh CSV or screenshot keeps the journal aligned.`,
                `上次券商导入是 ${importStaleDays} 天前——导一份新 CSV 或截图，流水就跟得上。`,
              )}
            </p>
          )}
        </div>
      )}

      {clearMsg && (
        <div className="text-xs text-emerald-300 leading-relaxed space-y-1">
          <p>✓ {clearMsg}</p>
          {hasRebuildBackup() && (
            <button
              onClick={() => {
                if (restoreRebuildBackup()) {
                  setClearMsg(tx(lang, 'Restored holdings from before the replay.', '已恢复重放前的持仓。'));
                  refresh();
                }
              }}
              className="text-sky-400 font-medium flex items-center gap-1"
            >
              <Undo2 className="w-3 h-3" /> {tx(lang, 'Restore pre-replay holdings', '恢复重放前持仓')}
            </button>
          )}
        </div>
      )}

      <button onClick={onGoPortfolio} className="text-[11px] text-slate-500 hover:text-slate-300">
        {tx(lang, 'Holdings detail →', '持仓明细 →')}
      </button>
    </div>
  );
}
