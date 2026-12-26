'use client';

import React, { useState, useEffect } from 'react';
// 相对路径导入组件
import BottomNav from '../components/BottomNav';
import SiteFooter from '../components/SiteFooter';
import { useSiteInfo } from '../components/modals/SiteInfoModal';
import PortfolioTab from '../components/tabs/PortfolioTab';
import MemoryTab from '../components/tabs/MemoryTab';
import CommunityTab from '../components/tabs/CommunityTab';
import FunTab from '../components/tabs/FunTab';

// 导入谷峰律动看板组件
import RhythmDashboard from '@/components/RhythmDashboard';
import LoopbackCard from '@/components/LoopbackCard';
import TradingSayings from '@/components/TradingSayings';
import MarketRegime from '@/components/MarketRegime';
import AppHeader from '@/components/AppHeader';
import { WatchlistProvider, useWatchlist } from '@/components/WatchlistContext';
import { AuthProvider } from '@/context/AuthContext';
import { LanguageProvider } from '@/context/LanguageContext';

export default function Home() {
  return (
    <AuthProvider>
      <LanguageProvider>
        <WatchlistProvider>
          <HomeInner />
        </WatchlistProvider>
      </LanguageProvider>
    </AuthProvider>
  );
}

function HomeInner() {
  // 启动探针：React 成功挂载即标记存活，layout 里的探针脚本就不再弹横幅
  useEffect(() => {
    try {
      (window as unknown as Record<string, unknown>).__gsl_alive = true;
      document.getElementById('gsl-boot-fail')?.remove();
    } catch {
      /* 忽略 */
    }
  }, []);

  // 当前激活的页签状态：'today' | 'portfolio' | 'memory' | 'community' | 'fun'
  const [activeTab, setActiveTab] = useState<string>('today');
  const { setFocusSymbol } = useWatchlist();
  const { openSection, modal } = useSiteInfo();

  // 持仓页点某只 -> 跳到今日页看它的律动诊断，并回到顶部对准诊断卡
  const viewSymbol = (symbol: string) => {
    setFocusSymbol(symbol);
    setActiveTab('today');
    setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 80);
  };

  // 持仓故事"补一笔" -> 跳到记忆页，输入框预填"买入XXX"
  const [memoryPrefill, setMemoryPrefill] = useState<string | null>(null);
  const goMemory = (symbol: string) => {
    setMemoryPrefill(symbol);
    setActiveTab('memory');
    setTimeout(() => {
      window.scrollTo({ top: 0 });
      setMemoryPrefill(null);
    }, 80);
  };

  // K 线图事件圆点 -> 跳到资讯页财经日历，对准该日期并高亮
  const [calendarFocus, setCalendarFocus] = useState<string | null>(null);
  const goCalendar = (date: string) => {
    setCalendarFocus(date);
    setActiveTab('community');
    setTimeout(() => {
      document.getElementById('finance-calendar')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 150);
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 selection:bg-emerald-500/30 relative pb-32">
      {/* 全页面共用顶栏：所有 tab 顶部都显示 */}
      <AppHeader />

      {/* 动态渲染当前选中的 Tab 页面（全站统一手机宽度：max-w-md 居中，电脑上不拉宽） */}
      <div className="w-full">
        {activeTab === 'today' && (
          <section className="p-4 max-w-md mx-auto">
            {/* 接回路：我的变化 + 待处理 + 记一笔，打开即见（2026-12-26） */}
            <div className="mb-4">
              <LoopbackCard
                onGoMemory={() => {
                  setActiveTab('memory');
                  setTimeout(() => window.scrollTo({ top: 0 }), 80);
                }}
                onGoPortfolio={() => setActiveTab('portfolio')}
              />
            </div>
            <div className="mb-4">
              <MarketRegime />
            </div>
            <RhythmDashboard onGoPortfolio={() => setActiveTab('portfolio')} onGoCalendar={goCalendar} />
            <div className="mt-4">
              <TradingSayings />
            </div>
          </section>
        )}
        {activeTab === 'portfolio' && <PortfolioTab onViewSymbol={viewSymbol} onGoMemory={goMemory} />}
        {activeTab === 'memory' && <MemoryTab prefillSymbol={memoryPrefill} />}
        {activeTab === 'community' && <CommunityTab calendarFocus={calendarFocus} />}
        {activeTab === 'fun' && <FunTab />}
      </div>

      {/* 站点页脚：简介 / 用法 / 版权法律 / 时间轴 */}
      <SiteFooter onOpen={openSection} />
      {modal}

      {/* 底部导航栏 */}
      <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
    </main>
  );
}
