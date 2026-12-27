import { NextRequest, NextResponse } from 'next/server';
import { buildJudgment, statusLabel, type StatusKey } from '@/lib/rhythm';
import { getFullSeries, getLiveQuote, pickDisplayPrice } from '@/lib/marketData';
import { symbolToName } from '@/lib/stockAliases';
import { findStock } from '@/lib/stockList';
import type { Lang } from '@/lib/i18n';
import { toHantDeep, tx } from '@/lib/hant';

/**
 * 按谷峰律动描述自选股的当前状态。
 *
 * 产品立场（状态描述，不是水晶球）：
 * ① 涨太猛了（overheated）与还在往下跌（weakLow）单独列为极端状态；
 * ② 其余按状态排序，最多列 3 只；
 * ③ 每只只引用律动诊断（分数/状态/阈值），不预测涨跌，买卖自己定。
 */

interface AdviseInput {
  symbol: string;
  name: string;
}

/** 候选排序：涨势加速 > 跌不动了 > 横盘 > 跌过头了 > 高位稳着涨 */
const RANK: Record<string, number> = {
  risingAccel: 0,
  bottomUp: 1,
  sideways: 2,
  oversoldBottom: 3,
  hotStrong: 4,
};

/** 单独列出的极端状态 */
const EXCLUDED = new Set(['overheated', 'weakLow']);

function candidateReason(
  statusKey: StatusKey,
  score: number,
  hot: number,
  lang: Lang,
): string {
  const s = Math.round(score);
  const label = statusLabel(statusKey, lang);
  if (lang === 'en') {
    switch (statusKey) {
      case 'risingAccel':
        return `Rhythm ${s} — ${label}, still below the overheat line (${hot}).`;
      case 'bottomUp':
        return `Rhythm ${s} — ${label}. Downward momentum is fading and the level is not high.`;
      case 'sideways':
        return `Rhythm ${s} — ${label}. Direction is unclear and the level is mid-range.`;
      case 'oversoldBottom':
        return `Rhythm ${s} — ${label}. Oversold has not reliably meant a bounce; further falls are common.`;
      case 'hotStrong':
        return `Rhythm ${s} — ${label}. The trend is still strong and the level is high.`;
      default:
        return `Rhythm ${s} — ${label}.`;
    }
  }
  switch (statusKey) {
    case 'risingAccel':
      return `律动 ${s} 分，${label}，离过热线（${hot} 分）还有距离。`;
    case 'bottomUp':
      return `律动 ${s} 分，${label}，下跌速度在减小，位置不高。`;
    case 'sideways':
      return `律动 ${s} 分，${label}，方向不明，位置在中间地带。`;
    case 'oversoldBottom':
      return `律动 ${s} 分，${label}。超卖状态历史上并不保证反弹，继续跌也常见。`;
    case 'hotStrong':
      return `律动 ${s} 分，${label}，趋势还强，位置偏高。`;
    default:
      return `律动 ${s} 分，${label}。`;
  }
}

function excludedReason(statusKey: StatusKey, score: number, lang: Lang): string {
  const s = Math.round(score);
  const label = statusLabel(statusKey, lang);
  if (lang === 'en') {
    if (statusKey === 'overheated') return `Rhythm ${s} — ${label}. Near 3-month highs and still fast.`;
    if (statusKey === 'weakLow') return `Rhythm ${s} — ${label}. Still falling, with no clear slowing.`;
    return `Rhythm ${s} — ${label}.`;
  }
  if (statusKey === 'overheated') return `律动 ${s} 分，${label}，位置在近 3 个月高位，速度还没慢下来。`;
  if (statusKey === 'weakLow') return `律动 ${s} 分，${label}，还在往下跌，跌速没有明显放缓。`;
  return `律动 ${s} 分，${label}。`;
}

/**
 * 单只咨询的结论：只引用律动诊断，不预测涨跌。
 * side=buy 回答"这只现在能不能买"，side=sell 回答"这只现在能不能卖"。
 */
function singleVerdict(
  side: 'buy' | 'sell',
  statusKey: StatusKey,
  score: number,
  lang: Lang,
): string {
  const s = Math.round(score);
  const label = statusLabel(statusKey, lang);
  if (lang === 'en') {
    if (side === 'sell') {
      switch (statusKey) {
        case 'overheated':
          return `Rhythm ${s} — ${label}. Near 3-month highs and still fast. This is a state reading; buying and selling is your call.`;
        case 'hotStrong':
          return `Rhythm ${s} — ${label}. The trend is still strong and the level is high.`;
        case 'risingAccel':
          return `Rhythm ${s} — ${label}. Momentum is solid and the level is below the overheated zone.`;
        case 'sideways':
          return `Rhythm ${s} — ${label}. Direction is unclear and the level is mid-range.`;
        case 'bottomUp':
          return `Rhythm ${s} — ${label}. The slide is slowing and the level is not high.`;
        case 'oversoldBottom':
          return `Rhythm ${s} — ${label}. Oversold has not reliably meant a bounce; further falls are common.`;
        case 'weakLow':
          return `Rhythm ${s} — ${label}. Still falling, with no clear slowing.`;
      }
    } else {
      switch (statusKey) {
        case 'overheated':
          return `Rhythm ${s} — ${label}. Near 3-month highs and still fast.`;
        case 'hotStrong':
          return `Rhythm ${s} — ${label}. The trend is still strong and the level is high.`;
        case 'risingAccel':
          return `Rhythm ${s} — ${label}, still below the overheat line.`;
        case 'sideways':
          return `Rhythm ${s} — ${label}. Direction is unclear and the level is mid-range.`;
        case 'bottomUp':
          return `Rhythm ${s} — ${label}. The slide is slowing and the level is not high.`;
        case 'oversoldBottom':
          return `Rhythm ${s} — ${label}. Oversold has not reliably meant a bounce; further falls are common.`;
        case 'weakLow':
          return `Rhythm ${s} — ${label}. Still falling, with no clear slowing.`;
      }
    }
    return `Rhythm ${s} — ${label}.`;
  }
  if (side === 'sell') {
    switch (statusKey) {
      case 'overheated':
        return `律动 ${s} 分，${label}，位置在近 3 个月高位，速度还没慢下来。这是状态描述，买卖自己定。`;
      case 'hotStrong':
        return `律动 ${s} 分，${label}，趋势还强，位置偏高。`;
      case 'risingAccel':
        return `律动 ${s} 分，${label}，涨势有劲，位置还没到过热区。`;
      case 'sideways':
        return `律动 ${s} 分，${label}，方向不明，位置在中间地带。`;
      case 'bottomUp':
        return `律动 ${s} 分，${label}，下跌速度在减小，位置不高。`;
      case 'oversoldBottom':
        return `律动 ${s} 分，${label}。超卖状态历史上并不保证反弹，继续跌也常见。`;
      case 'weakLow':
        return `律动 ${s} 分，${label}，还在往下跌，跌速没有明显放缓。`;
    }
  } else {
    switch (statusKey) {
      case 'overheated':
        return `律动 ${s} 分，${label}，位置在近 3 个月高位，速度还没慢下来。`;
      case 'hotStrong':
        return `律动 ${s} 分，${label}，趋势还强，位置偏高。`;
      case 'risingAccel':
        return `律动 ${s} 分，${label}，离过热线还有距离。`;
      case 'sideways':
        return `律动 ${s} 分，${label}，方向不明，位置在中间地带。`;
      case 'bottomUp':
        return `律动 ${s} 分，${label}，下跌速度在减小，位置不高。`;
      case 'oversoldBottom':
        return `律动 ${s} 分，${label}。超卖状态历史上并不保证反弹，继续跌也常见。`;
      case 'weakLow':
        return `律动 ${s} 分，${label}，还在往下跌，跌速没有明显放缓。`;
    }
  }
  return `律动 ${s} 分，${label}。`;
}

/**
 * 展示价：盘中/盘后/盘前用实时报价，否则用日线收盘价。
 * 口径与 /api/rhythm 共用 marketData.pickDisplayPrice（诊断永远走日线收盘序列）。
 * live 接口失败时静默降级为收盘价。
 */
async function priceForDisplay(
  symbol: string,
  series: { date: string; close: number }[],
): Promise<{ price: number; priceLive: boolean }> {
  const last = series[series.length - 1];
  const live = await getLiveQuote(symbol).catch(() => null);
  const { price, session } = pickDisplayPrice(last.close, last.date, live);
  return { price, priceLive: session !== 'close' };
}

async function judgeOne(symbol: string, lang: Lang) {
  const { series, source } = await getFullSeries(symbol);
  const closes = series.map((p) => p.close);
  if (closes.length === 0) return null;
  const j = buildJudgment(closes, lang);
  const { price, priceLive } = await priceForDisplay(symbol, series);
  return {
    price,
    priceLive,
    score: j.score,
    statusKey: j.statusKey,
    status: j.status,
    hot: j.thresholds.hot,
    simulated: source === 'simulated',
  };
}

export async function POST(req: NextRequest) {
  // 繁体：中文链路照常生成，输出前整包转繁体（键名不动）
  // 英文：直接生成英文（不走繁体转换）
  let lang: Lang = 'zh';
  const out = (d: unknown, status?: number) =>
    NextResponse.json(lang === 'hant' ? toHantDeep(d) : d, status ? { status } : undefined);
  try {
    const body = await req.json();
    lang = body.lang === 'en' ? 'en' : body.lang === 'hant' ? 'hant' : 'zh';

    // 单只咨询模式：问"今天可以卖IBM吗"这种
    if (body.mode === 'single' && typeof body.symbol === 'string' && body.symbol.trim()) {
      const symbol = body.symbol.trim().toUpperCase();
      const side = body.side === 'sell' ? 'sell' : 'buy';
      const name = typeof body.name === 'string' && body.name.trim()
        ? body.name.trim()
        : symbolToName(symbol);
      let judged: Awaited<ReturnType<typeof judgeOne>>;
      try {
        judged = await judgeOne(symbol, lang);
      } catch {
        judged = null;
      }
      if (!judged || !judged.statusKey || judged.simulated) {
        return out(
          { error: tx(lang, `Couldn't find market data for ${symbol} — check the code`, `没找到 ${symbol} 的行情数据，检查下代码对不对`) },
          404,
        );
      }
      return out({
        success: true,
        single: {
          symbol,
          name,
          price: Number(judged.price.toFixed(2)),
          priceLive: judged.priceLive,
          score: Math.round(judged.score),
          status: judged.status,
          side,
          verdict: singleVerdict(side, judged.statusKey, judged.score, lang),
          blurb: findStock(symbol)?.blurb ?? null,
        },
        asOf: new Date().toISOString().slice(0, 10),
      });
    }

    const inputs: AdviseInput[] = Array.isArray(body.symbols) ? body.symbols : [];
    const exclude = new Set(
      (Array.isArray(body.exclude) ? body.exclude : []).map((s: string) =>
        String(s).toUpperCase(),
      ),
    );

    const list = inputs
      .filter((i) => i && typeof i.symbol === 'string' && i.symbol.trim())
      .slice(0, 12)
      .map((i) => ({
        symbol: i.symbol.trim().toUpperCase(),
        name: typeof i.name === 'string' && i.name.trim() ? i.name.trim() : i.symbol.trim().toUpperCase(),
      }));

    if (list.length === 0) {
      return out({ error: tx(lang, 'No stocks to evaluate', '没有可评估的股票') }, 400);
    }

    const judged = await Promise.all(
      list.map(async ({ symbol, name }) => {
        try {
          const { series } = await getFullSeries(symbol);
          const closes = series.map((p) => p.close);
          if (closes.length === 0) return { symbol, name, ok: false as const };
          const j = buildJudgment(closes, lang);
          const { price, priceLive } = await priceForDisplay(symbol, series);
          return {
            symbol,
            name,
            ok: true as const,
            price,
            priceLive,
            score: j.score,
            statusKey: j.statusKey,
            status: j.status,
            hot: j.thresholds.hot,
            held: exclude.has(symbol),
          };
        } catch {
          return { symbol, name, ok: false as const };
        }
      }),
    );

    const okList = judged.filter((r) => r.ok) as Array<
      Extract<(typeof judged)[number], { ok: true }>
    >;

    // 已持有的不推荐"买新的"，单独列出
    const held = okList.filter((r) => r.held);
    const fresh = okList.filter((r) => !r.held);

    const excluded = fresh
      .filter((r) => !r.statusKey || EXCLUDED.has(r.statusKey))
      .map((r) => ({
        symbol: r.symbol,
        name: r.name,
        price: Number(r.price.toFixed(2)),
        priceLive: r.priceLive,
        score: Math.round(r.score),
        status: r.status,
        reason: r.statusKey ? excludedReason(r.statusKey, r.score, lang) : tx(lang, 'Not enough data to judge.', '数据不足，无法判断。'),
        blurb: findStock(r.symbol)?.blurb ?? null,
      }));

    const candidates = fresh
      .filter((r) => r.statusKey && !EXCLUDED.has(r.statusKey))
      .sort((a, b) => {
        const ra = RANK[a.statusKey as string] ?? 9;
        const rb = RANK[b.statusKey as string] ?? 9;
        if (ra !== rb) return ra - rb;
        return a.score - b.score; // 同状态下分数越低离过热越远
      })
      .slice(0, 3)
      .map((r) => ({
        symbol: r.symbol,
        name: r.name,
        price: Number(r.price.toFixed(2)),
        priceLive: r.priceLive,
        score: Math.round(r.score),
        status: r.status,
        reason: candidateReason(r.statusKey as StatusKey, r.score, r.hot, lang),
        blurb: findStock(r.symbol)?.blurb ?? null,
      }));

    return out({
      success: true,
      candidates,
      excluded,
      held: held.map((r) => ({ symbol: r.symbol, name: r.name })),
      asOf: new Date().toISOString().slice(0, 10),
    });
  } catch (error: any) {
    console.error('advise 失败:', error);
    return out({ error: tx(lang, 'Rhythm scan failed — try again later', '律动扫描失败，稍后再试') }, 500);
  }
}
