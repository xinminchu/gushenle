// src/components/memory/SymbolReview.tsx
// 按标的复盘：操作记录 + 我在资讯圈的分享，按标的归类，一只一只看。
// 数据源：本地操作记忆（ops + reviews）+ 自己的资讯帖子（myPosts）。

'use client';

import React, { useMemo, useEffect, useRef, useState } from 'react';
import { tx } from '@/lib/hant';
import { verdictFor, type OperationRecord } from '@/lib/operations';
import { splitSymbols, type FamilyPost } from '@/lib/family';
import { useAuth } from '@/context/AuthContext';
import { trackFunnelEvent } from '@/lib/funnel';

interface Review { r5: number | null; r20: number | null }

interface SymStat {
  symbol: string;
  name?: string;
  buys: number;
  sells: number;
  goodBuy: number;
  highBuy: number;
  goodSell: number;
  missSell: number;
  posts: FamilyPost[];
  lastDate: string;
}

export default function SymbolReview({
  ops,
  reviews,
  myPosts,
  lang,
  loggedIn,
}: {
  ops: OperationRecord[];
  reviews: Record<string, Review>;
  myPosts: FamilyPost[];
  lang: 'zh' | 'hant' | 'en';
  loggedIn: boolean;
}) {
  const { user } = useAuth();
  // 习惯漏斗 v1：复盘区挂载即记一次 review_view（挂载一次记一次）
  const funnelDoneRef = useRef(false);
  useEffect(() => {
    if (funnelDoneRef.current) return;
    funnelDoneRef.current = true;
    trackFunnelEvent('review_view', { userId: user?.id ?? null });
  }, [user?.id]);
  const stats = useMemo<SymStat[]>(() => {
    const map = new Map<string, SymStat>();
    const get = (symbol: string): SymStat => {
      const key = symbol.toUpperCase();
      let s = map.get(key);
      if (!s) {
        s = { symbol: key, buys: 0, sells: 0, goodBuy: 0, highBuy: 0, goodSell: 0, missSell: 0, posts: [], lastDate: '' };
        map.set(key, s);
      }
      return s;
    };
    for (const op of ops) {
      const s = get(op.symbol);
      if (op.date > s.lastDate) s.lastDate = op.date;
      if (!s.name && op.name) s.name = op.name;
      if (op.action === 'buy') s.buys++;
      else s.sells++;
      // 复盘结论：口径与记忆页复盘小结一致（用 20 天，没有就用 5 天）
      const rv = reviews[op.id];
      if (rv) {
        const fwd = rv.r20 ?? rv.r5;
        const v = verdictFor(op.action, fwd, lang);
        if (v) {
          const real = fwd != null && Math.abs(fwd) >= 0.05;
          if (op.action === 'sell' && !v.good) s.missSell++;
          if (op.action === 'sell' && v.good && real) s.goodSell++;
          if (op.action === 'buy' && !v.good) s.highBuy++;
          if (op.action === 'buy' && v.good && real) s.goodBuy++;
        }
      }
    }
    for (const p of myPosts) {
      for (const sym of splitSymbols(p.symbol)) {
        get(sym).posts.push(p);
      }
    }
    return [...map.values()].sort(
      (a, b) => b.buys + b.sells + b.posts.length - (a.buys + a.sells + a.posts.length),
    );
  }, [ops, reviews, myPosts, lang]);

  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState<'count' | 'recent' | 'symbol'>('count');
  const [filter, setFilter] = useState<'all' | 'posts' | 'verdict'>('all');
  const [expanded, setExpanded] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  const shown = useMemo(() => {
    const q = query.trim().toUpperCase();
    let list = stats.filter((s) => {
      if (q && !s.symbol.includes(q) && !(s.name ?? '').toUpperCase().includes(q)) return false;
      if (filter === 'posts' && s.posts.length === 0) return false;
      if (filter === 'verdict' && s.goodBuy + s.highBuy + s.goodSell + s.missSell === 0) return false;
      return true;
    });
    list = [...list].sort((a, b) => {
      if (sortBy === 'symbol') return a.symbol.localeCompare(b.symbol);
      if (sortBy === 'recent') return b.lastDate.localeCompare(a.lastDate);
      return b.buys + b.sells + b.posts.length - (a.buys + a.sells + a.posts.length);
    });
    return list;
  }, [stats, query, sortBy, filter]);

  if (stats.length === 0) return null;
  const visible = expanded ? shown : shown.slice(0, 8);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
      <button
        onClick={() => setCollapsed((c) => !c)}
        className="w-full flex items-center justify-between text-left"
      >
        <span className="text-xs font-semibold text-slate-200">
          {tx(lang, `Review by ticker (${stats.length})`, `按标的复盘（${stats.length} 只）`)}
        </span>
        <span className="text-[10px] text-slate-500">{collapsed ? tx(lang, 'Expand ▾', '展开 ▾') : tx(lang, 'Collapse ▴', '收起 ▴')}</span>
      </button>
      {!collapsed && (
        <>
      <div className="flex flex-wrap items-center gap-1.5 mt-2">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={tx(lang, 'Search ticker…', '检索代码…')}
          className="flex-1 min-w-[110px] bg-slate-800 border border-slate-700 rounded-lg px-2 py-1.5 text-xs text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-emerald-500"
        />
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
          className="bg-slate-800 border border-slate-700 rounded-lg px-1.5 py-1.5 text-[11px] text-slate-300 focus:outline-none"
        >
          <option value="count">{tx(lang, 'Most trades', '笔数最多')}</option>
          <option value="recent">{tx(lang, 'Most recent', '最近交易')}</option>
          <option value="symbol">{tx(lang, 'Ticker A–Z', '代码 A–Z')}</option>
        </select>
        {(['all', 'posts', 'verdict'] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`text-[11px] px-2 py-1.5 rounded-lg border transition-colors ${
              filter === f
                ? 'border-emerald-500/50 text-emerald-300 bg-emerald-500/10'
                : 'border-slate-700 text-slate-400 hover:text-slate-200'
            }`}
          >
            {f === 'all' ? tx(lang, 'All', '全部') : f === 'posts' ? tx(lang, 'With posts', '有分享') : tx(lang, 'With verdict', '有复盘')}
          </button>
        ))}
      </div>
      {!loggedIn && (
        <p className="text-[10px] text-slate-600 mb-2">
          {tx(lang, 'Log in to link your community posts here', '登录后，这里的复盘会关联你在资讯圈的分享')}
        </p>
      )}
      <div className="divide-y divide-slate-800/70">
        {visible.map((s) => {
          const verdicts: string[] = [];
          if (s.goodBuy > 0) verdicts.push(tx(lang, `${s.goodBuy} bought right`, `买对${s.goodBuy}`));
          if (s.highBuy > 0) verdicts.push(tx(lang, `${s.highBuy} bought high`, `买高${s.highBuy}`));
          if (s.goodSell > 0) verdicts.push(tx(lang, `${s.goodSell} sold right`, `卖对${s.goodSell}`));
          if (s.missSell > 0) verdicts.push(tx(lang, `${s.missSell} sold early`, `卖飞${s.missSell}`));
          const latest = s.posts[0];
          return (
            <div key={s.symbol} className="py-2.5">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-slate-100">
                  {s.symbol}
                  {s.name && <span className="ml-1.5 text-[11px] font-normal text-slate-500">{s.name}</span>}
                </span>
                <span className="text-[10px] text-slate-500">
                  {tx(lang, `${s.buys} buys ${s.sells} sells`, `${s.buys}买${s.sells}卖`)}
                  {s.posts.length > 0 && (
                    <span className="text-violet-400/80"> · {tx(lang, `${s.posts.length} posts`, `分享${s.posts.length}`)}</span>
                  )}
                </span>
              </div>
              {verdicts.length > 0 && (
                <div className="text-[11px] text-slate-500 mt-0.5">
                  {tx(lang, 'Review: ', '复盘：')}{verdicts.join(' · ')}
                </div>
              )}
              {latest && (
                <div className="text-[11px] text-slate-500 mt-1 leading-relaxed">
                  <span className="mr-1">{latest.post_type === 'thesis' ? '💡' : '⚠️'}</span>
                  {latest.content.length > 60 ? `${latest.content.slice(0, 60)}…` : latest.content}
                </div>
              )}
            </div>
          );
        })}
      </div>
      {shown.length === 0 && (
        <p className="text-[11px] text-slate-600 py-3 text-center">{tx(lang, 'No ticker matches.', '没有符合的标的。')}</p>
      )}
      {shown.length > 8 && (
        <button
          onClick={() => setExpanded((e) => !e)}
          className="w-full text-center text-[11px] text-slate-400 hover:text-slate-200 py-2"
        >
          {expanded
            ? tx(lang, 'Show less ▴', '收起 ▴')
            : tx(lang, `Show all ${shown.length} ▾`, `展开全部 ${shown.length} 只 ▾`)}
        </button>
      )}
        </>
      )}
    </div>
  );
}

