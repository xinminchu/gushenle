/* ---------------- 盘前早报（pre-market morning briefing） ----------------
   固定四栏目（隔夜要闻 / 盘前异动 / 今日日历 / 情绪市况），内容每天只换一批。
   设计纪律（2026-10-19 Sam 拍板，与主播观点同一套人工审核门）：
   - 一句话一条，只摆事实；禁止预测性措辞，禁止任何买卖建议（建仓红线）。
   - 每条注明来源；原因无一手证据时写"原因未确认"，不臆断。
   - 固定免责声明：「公开资讯整理 · 不构成投资建议」。
   - BATCHES 只增不改：历史期数保留，不重写已发布内容。
   内容由每日 ~07:17 CT 的草稿脚本生成初稿（scripts/morning-briefing-draft.mjs），
   Mas 当日上午核实来源后才写入发布；无合格内容时整期跳过，不凑数。 */

export type BriefingSectionId = 'overnight' | 'premarket' | 'calendar' | 'sentiment';

export interface BriefingItem {
  /** 一句话事实（中文） */
  text: string;
  /** 来源名，如 "Reuters" / "美联储官网" */
  source: string;
  /** 原文链接（可选） */
  url?: string;
}

export interface MorningBriefing {
  /** 美东交易日 YYYY-MM-DD */
  date: string;
  overnight: BriefingItem[];
  premarket: BriefingItem[];
  calendar: BriefingItem[];
  sentiment: BriefingItem[];
}

export const BRIEFING_SECTION_META: Record<
  BriefingSectionId,
  { zh: string; en: string; num: string }
> = {
  overnight: { zh: '隔夜要闻', en: 'Overnight Headlines', num: '一' },
  premarket: { zh: '盘前异动', en: 'Pre-Market Movers', num: '二' },
  calendar: { zh: '今日日历', en: "Today's Calendar", num: '三' },
  sentiment: { zh: '情绪市况', en: 'Market State', num: '四' },
};

export const BRIEFING_DISCLAIMER = {
  zh: '公开资讯整理 · 不构成投资建议',
  en: 'Public information compiled — not investment advice',
};

/* 创刊号（2026-10-21）：首期内容由 Mas 按来源逐条核实后写入；
   数字交叉核对：指数收盘（eOption/WXYwaves/Investrade 三源一致）、
   VIX（四源一致 17.31/-6.13%）、QQQ（stockanalysis.com/heygotrade/hey 3 源一致 717.63/-0.10%）、
   期货盘前（TipRanks/StockTi/Investopedia 三源一致）。
   均线值为单源（heygotrade）近似值，已在正文标注。 */
const BATCH_2026_10_21: MorningBriefing = {
  date: '2026-10-21',
  overnight: [
    {
      text: '美股周二（10-20）收盘：道指涨 1.02% 报 52,495.88 点，标普 500 涨 0.28% 报 7,712.57 点并收回 50 日均线，纳指微跌 0.02% 报 26,424.82 点，罗素 2000 涨 1.65% 报 2,773.41 点。',
      source: 'eOption / WXYwaves / Investrade 收盘复盘',
      url: 'https://www.eoption.com/market-review-october-20-2026/',
    },
    {
      text: 'SpaceX 公布 Q3 财报：营收 145.8 亿美元、同比增 161%，净利润 44 亿美元（6 月 IPO 后首次季度盈利）；马斯克确认 SpaceX 与特斯拉已各自成立独立董事特别委员会研究潜在合并，暂无条款、无保证。',
      source: 'TipRanks（转述 Reuters）',
      url: 'https://www.tipranks.com/news/futures-rise-on-latest-corporate-earnings-spacex-pops-on-solid-q3-and-merger-buzz',
    },
    {
      text: '奈飞 Q3 喜忧参半，Q4 营收指引与 2026 年广告收入指引不及预期，盘前跌超 6%；超微电脑（SMCI）将下季度初步营收指引上调至 185–195 亿美元，盘前涨约 12%。',
      source: 'TipRanks / eOption 盘前',
      url: 'https://www.tipranks.com/news/futures-rise-on-latest-corporate-earnings-spacex-pops-on-solid-q3-and-merger-buzz',
    },
    {
      text: '英国 9 月 CPI 年率升至 3.5%（前值 3.1%、预期 3.4%），为近 11 个月最高，11 月英国央行加息预期升温。',
      source: 'Reuters',
      url: 'https://www.tradingview.com/news/dpa_afx:1f516a4483ba1:0-uk-inflation-rises-to-3-5/',
    },
    {
      text: '油价隔夜回升：周二 Brent 收 108.79 美元（-0.7%）、WTI 收 97.82 美元（-0.7%），周三盘前 Brent 反弹至约 109 美元、WTI 逼近 100 美元。',
      source: 'TipRanks / WXYwaves',
    },
  ],
  premarket: [
    {
      text: '股指期货盘前走高（约 8:30 ET）：纳指 100 期货约 +0.62%，标普 500 期货约 +0.24%，道指期货约 +0.19%。',
      source: 'TipRanks 期货早评',
      url: 'https://www.tipranks.com/news/futures-rise-on-latest-corporate-earnings-spacex-pops-on-solid-q3-and-merger-buzz',
    },
    {
      text: '个股盘前：SpaceX（SPCX）涨约 9–10%（Q3 大胜 + 特斯拉合并议题），SMCI 涨约 12%（上调指引），MU 涨约 2–3%，NFLX 跌超 6%（指引失望）。',
      source: 'TipRanks / eOption / AlphaMaxing 盘前扫描',
    },
    {
      text: '特斯拉、Meta、IBM 将于今日盘后发布财报（特斯拉电话会 17:30 ET）。',
      source: 'TipRanks / Pepperstone / EarningsWhispers',
    },
  ],
  calendar: [
    {
      text: '7:00 ET（6:00 CT）：MBA 抵押贷款申请周报（截至 10 月 16 日一周，30 年期利率 7.41%）。',
      source: 'eOption / Deepscope 经济日历',
      url: 'https://www.eoption.com/morning-preview-october-21-2026/',
    },
    {
      text: '10:00 ET（9:00 CT）：BLS 季度平均周薪（Usual Weekly Earnings）。',
      source: 'FRED 发布日历',
    },
    {
      text: '10:30 ET（9:30 CT）：EIA 周度石油库存报告。',
      source: 'eOption / Deepscope 经济日历',
    },
    {
      text: '13:00 ET（12:00 CT）：美国财政部拍卖 130 亿美元 20 年期国债。',
      source: 'eOption 晨间前瞻',
    },
    {
      text: '财报日（盘后）：特斯拉、Meta、IBM；COIN 与 MSTR 定于 10 月 29 日盘后（均为公司官方确认）。',
      source: '公司公告 / worldmarketstats 财报日历',
    },
  ],
  sentiment: [
    {
      text: '上一交易日（10-20）VIX 收盘 17.31（-6.13%）。',
      source: 'FRED VIXCLS 口径（四源一致）',
    },
    {
      text: 'QQQ 10-20 收 717.63 美元（-0.10%），较 50 日均线（约 726.62 美元）低约 1.2%，较 200 日均线（约 675.95 美元）高约 6.2%（均线值为单源近似值）。',
      source: 'stockanalysis.com / heygotrade',
    },
    {
      text: '10 年期美债收益率约 5.12%（10-20 收盘 -3bp）。',
      source: 'WXYwaves / marketbriefer',
    },
  ],
};

/* 第二期（2026-10-22）：Mas 按来源逐条核实后写入。
   数字交叉核对：QQQ 收盘 725.2 / +1.05% 与 50 日均线 726.75 均为 Mas 用站内
   /api/rhythm 日线自行计算（200 日均线因站内日线不足 200 根，本期不写）；
   QQQ 盘前 -1.57% 为站内 Nasdaq 管线 8:26 ET 实时价；VIX 10-21 收 16.68
   （Swingfolio / portfolio-terminal / ad-hoc-news 三源一致）；期货数字
   regardsofwallstreet 与 Investopedia 口径一致（ES -1.0% / NQ -1.7% /
   YM -0.54%，约 7:50 ET，延迟约 10 分钟）；财报数字来自 teslabriefing
   拆解（TSLA）与 Zacks（META）/ Investopedia（LRCX）。 */
const BATCH_2026_10_22: MorningBriefing = {
  date: '2026-10-22',
  overnight: [
    {
      text: '特斯拉 10-21 盘后发 Q3 财报：经营利润同比降 56% 至 7.18 亿美元，CFO 将全年资本支出指引从 250 亿美元以上下调至约 200 亿美元；股价收盘 386.47 美元（+3.4%），盘后跌约 3%。',
      source: 'teslabriefing 财报拆解 / 路透',
      url: 'https://teslabriefing.com/en/earnings/2026-q3',
    },
    {
      text: 'Meta 盘后发 Q3 财报：营收 646 亿美元（同比 +26%，超预期）、调整后 EPS 7.40 美元（预期 6.52 美元），GAAP EPS 3.83 美元（含约 99 亿美元青少年心理健康诉讼和解拨备）；Q4 营收指引 730–760 亿美元（中点超预期），盘前跌约 1.9%。',
      source: 'Zacks / Yahoo Finance',
      url: 'https://www.zacks.com/stock/news/3012188/meta-platforms-meta-tops-q3-earnings-and-revenue-estimates',
    },
    {
      text: '芯片设备商 Lam Research 因展望不及预期、盘前跌约 7%，半导体板块承压（SOXX 跌超 3%）。',
      source: 'Investopedia 盘前',
      url: 'https://www.investopedia.com/5-things-to-know-before-the-stock-market-opens-on-thursday-october-22-2026-12187570',
    },
    {
      text: '原油走高：Brent 约 112 美元、WTI 约 99.5 美元（均涨约 2%），伊朗紧张推升油价。',
      source: 'Stocktwits / Investopedia',
      url: 'https://stocktwits.com/news-articles/markets/equity/nasdaq-futures-slide-premarket-as-ai-spending-worries-resurface-oil-tops-112-on-iran-tensions-supply-concerns/cZxw43bRBwp',
    },
  ],
  premarket: [
    {
      text: '股指期货盘前（约 7:50 ET，延迟约 10 分钟）：ES 约 -1.0%（~7,724 点）、NQ 约 -1.7%（~29,511 点）、YM 约 -0.54%（~52,770 点）。',
      source: 'regardsofwallstreet / Investopedia',
      url: 'https://www.regardsofwallstreet.com/premarket',
    },
    {
      text: 'QQQ 盘前跌约 1.6%（站内 8:26 ET 盘前价 713.79 美元；上一交易日收 725.2 美元，+1.05%）。',
      source: '站内 /api/rhythm（Nasdaq 管线）',
    },
    {
      text: '比特币约 81,600 美元（-2%，昨日高点 84,800 美元），COIN、MSTR 盘前跟随走弱。',
      source: 'Investopedia 盘前',
    },
  ],
  calendar: [
    {
      text: '今日（美东）：8:30 初请失业金（预期 20 万、前值 19.9 万），10:00 9 月领先指标，11:00 堪萨斯城联储 10 月制造业调查；FOMC 会前缄默期，今日无官员讲话安排。',
      source: 'TheStreet Pro / CAMS 晨报',
      url: 'https://pro.thestreet.com/stock-market-today',
    },
    {
      text: '今日财报：PG、UNP、WDC、BX、LMT、VLO、NEM、CMCSA、HON 等；NBIS（持仓）出现在 TheStreet 10-22 财报名单中，发布时间点待公司 IR 确认。',
      source: 'TheStreet Pro',
      url: 'https://pro.thestreet.com/earnings/2026-10-22',
    },
  ],
  sentiment: [
    {
      text: 'VIX 10-21 收盘 16.68（-3.64%）；今晨盘前指示约 18.2–18.4（+9–10%）。',
      source: 'Swingfolio / portfolio-terminal（市场口径）',
    },
    {
      text: 'QQQ 10-21 收 725.2 美元（+1.05%），低于 50 日均线 726.75 美元约 0.2%（站内日线计算，均线值近似）。',
      source: '站内 /api/rhythm',
    },
    {
      text: '10 年期美债收益率约 5.05–5.15%。',
      source: 'Investopedia 盘前',
    },
  ],
};

const BATCH_2026_10_23: MorningBriefing = {
  date: '2026-10-23',
  overnight: [
    {
      text: '特斯拉 Q3 财报：营收 280.5 亿美元（超预期的 279 亿）、调整后 EPS 0.48 美元（预期 0.43 美元），但将 2026 年资本支出指引从 250 亿美元以上下调至约 200 亿美元；股价收盘 374.58 美元（-3.08%）。',
      source: 'Reuters / TipRanks / Motley Fool',
      url: 'https://www.reuters.com/business/nasdaq-futures-drop-over-1-ai-worries-resurface-oil-climbs-2026-10-22/',
    },
    {
      text: 'Meta Q3 财报：营收 646 亿美元（超预期的 633.7 亿）、GAAP EPS 3.83 美元（预期 6.54 美元，未达预期主因约 99 亿美元青少年心理健康诉讼和解；调整后 7.40 美元）；同时宣布 2 拆 1 并发行无投票权 C 类股以资助 AI 投入；盘后跌约 1.9%。',
      source: 'TipRanks / Reuters / SummaMoney',
      url: 'https://www.tipranks.com/news/why-is-the-stock-market-down-today-10-22-26',
    },
    {
      text: '原油走高：Brent 涨约 3% 至约 112 美元（近五个月高点），胡塞武装袭击沙特油田；特朗普称中期选举（11/3）前暂不对伊朗动武。',
      source: 'Reuters / TipRanks',
      url: 'https://www.reuters.com/business/nasdaq-futures-drop-over-1-ai-worries-resurface-oil-climbs-2026-10-22/',
    },
    {
      text: '美国上周初请失业金降至 19.4 万（预期 20 万），处于历史低位，就业市场未现警讯。',
      source: 'CoinDesk 市场直播 10-22',
      url: 'https://www.coindesk.com/business/2026/10/22/live-updates-bitcoin-s-round-trip-to-usd85-000-burns-traders-on-both-sides?post-id=9074d3220a68',
    },
  ],
  premarket: [
    {
      text: '股指期货盘前（8:28 ET，延迟 10 分钟）：ES -0.34%（约 7,678 点）、NQ -0.18%（约 29,090 点）、YM -0.75%（约 52,669 点）。',
      source: 'regardsofwallstreet',
      url: 'https://www.regardsofwallstreet.com/premarket',
    },
    {
      text: 'QQQ 盘前约 703.6 美元（-0.12%）；自选与持仓盘前均窄幅波动（-0.5% 至 +0.5%），无突出异动。',
      source: '站内 /api/rhythm（Nasdaq 管线，8:23–8:28 ET）',
    },
  ],
  calendar: [
    {
      text: '今日（美东）：8:30 初请失业金（上周 19.4 万，预期 20 万）；今日无其他重要宏观数据安排。',
      source: 'CoinDesk 市场直播 / RapidTradeView 日历',
    },
    {
      text: '今日财报（盘前）：美国运通 AXP、SLB；NBIS（持仓）仍出现在第三方日历的"日期未确认"名单，发布时间点待公司 IR 确认。',
      source: 'RapidTradeView 10-19–23 财报日历',
      url: 'https://www.rapidtradeview.trade/earnings/this-week',
    },
  ],
  sentiment: [
    {
      text: 'VIX 10-22 收盘约 19.03；今晨盘前指示约 19.83（+4.2%，10 分钟延迟）。',
      source: 'regardsofwallstreet',
      url: 'https://www.regardsofwallstreet.com/premarket',
    },
    {
      text: 'QQQ 10-22 收 704.47 美元（-2.86%），站内日线 50 日均线 726.37 美元：收盘价低于 50 日线约 3.0%，已连续 5 个交易日收在 50 日线之下（上次收在之上是 10-15）。',
      source: '站内 /api/rhythm',
    },
    {
      text: '10 年期美债收益率约 4.95%（盘前指示，10 分钟延迟）。',
      source: 'regardsofwallstreet',
      url: 'https://www.regardsofwallstreet.com/premarket',
    },
  ],
};

const BATCH_2026_10_26: MorningBriefing = {
  date: '2026-10-26',
  overnight: [
    {
      text: '原油回落：WTI 跌约 2% 至约 101 美元/桶，上周五因中东局势大涨后回吐；胡塞武装周末继续袭击沙特利雅得机场与石油设施。',
      source: 'Reuters / TipRanks / Investopedia',
      url: 'https://wncy.com/2026/10/26/us-stock-futures-edge-up-as-oil-falls-heading-into-earnings-barrage/',
    },
    {
      text: '马斯克周日发文称，缺乏 AI 数据中心以外可观收入的公司已基本借不到钱，并预言算力租赁行业将整合；CoreWeave 与 Nebius 盘前跌约 3%，持仓 IREN 跌 2.6%。',
      source: 'Reuters',
      url: 'https://wncy.com/2026/10/26/us-stock-futures-edge-up-as-oil-falls-heading-into-earnings-barrage/',
    },
    {
      text: '上周五三大指数收跌（标普 -0.52%、纳指 -0.21%、道指 -1.24%）；全周标普跌 0.47%、纳指跌 0.71%、道指涨 0.41%。',
      source: 'eOption / TipRanks',
      url: 'https://www.eoption.com/morning-preview-october-26-2026/',
    },
  ],
  premarket: [
    {
      text: '股指期货盘前（约 05:19 ET）：道指期货 +0.49%（+257 点）、标普 +0.30%（+23.25 点）、纳指 +0.25%（+73 点）。',
      source: 'Reuters',
      url: 'https://wncy.com/2026/10/26/us-stock-futures-edge-up-as-oil-falls-heading-into-earnings-barrage/',
    },
    {
      text: 'QQQ 盘前约 710 美元（+0.8%）；特斯拉盘前 381.26 美元（+2.43%）、英伟达 213.65 美元（+1.22%），持仓 IREN 盘前 24.45 美元（-1.83%）。',
      source: '站内 /api/rhythm（Nasdaq 管线，8:26–8:28 ET）',
    },
  ],
  calendar: [
    {
      text: '今日（美东）：8:30 芝加哥联储全国活动指数（9 月）、10:30 达拉斯联储制造业调查（10 月）、13:00 财政部拍卖 690 亿美元 2 年期国债；今日无重磅宏观数据。',
      source: 'WSJ / eOption',
      url: 'https://www.eoption.com/morning-preview-october-26-2026/',
    },
    {
      text: '今日财报：盘前 Verizon（已上调全年业绩指引）；盘后 Cadence Design Systems、Nucor、Whirlpool、Welltower；自选股微软的财报在周三盘后。',
      source: 'WSJ / Investopedia',
      url: 'https://www.investopedia.com/5-things-to-know-before-the-stock-market-opens-on-monday-october-25-2026-12193684',
    },
  ],
  sentiment: [
    {
      text: 'VIX 上一交易日收盘 19（口径：FRED VIXCLS，数据日期 2026-10-22）。',
      source: '站内 /api/macro',
    },
    {
      text: 'QQQ 上一交易日（2026-10-23）收 704.4 美元（-0.01%）；收盘价低于 50 日线（725.81 美元）约 3.0%，已连续 6 个交易日收在 50 日线之下（上次收在之上是 10-15）；仍站上 200 日线（677.3 美元）。',
      source: '站内 /api/rhythm',
    },
    {
      text: '10 年期美债收益率约 5.01%（盘前基本持平）。',
      source: 'Investopedia',
      url: 'https://www.investopedia.com/5-things-to-know-before-the-stock-market-opens-on-monday-october-25-2026-12193684',
    },
  ],
};

const BATCH_2026_10_27: MorningBriefing = {
  date: '2026-10-27',
  overnight: [
    {
      text: 'Anthropic 公开递交 IPO 申请（S-1），披露上半年收入 162.9 亿美元；受此带动，周一标普涨 0.7% 至 7676.77 点、纳指涨 0.8% 至 26169.38 点、道指涨 0.3% 至 52361.58 点。',
      source: 'Zacks / FinancialAdvsr',
      url: 'https://www.zacks.com/stock/news/3015467/stock-market-news-for-oct-27-2026',
    },
    {
      text: '英伟达拟向 Meta 增资 30 亿美元；Meta 将史上最大规模股权融资增至 975 亿美元，用于 AI 扩张。',
      source: 'Investopedia / Reuters',
      url: 'https://www.investopedia.com/5-things-to-know-before-the-stock-market-opens-on-tuesday-october-27-2026-12195919',
    },
    {
      text: '比特币跌破 8 万美元，现约 79500 美元。',
      source: 'TradingKey / Stockopedia',
      url: 'https://www.stockopedia.com/content/daily-stock-market-report-tue-27th-oct-2026-agenda-1059687/',
    },
  ],
  premarket: [
    {
      text: '股指期货盘前（约 08:00 ET）：道指期货 +0.2%、标普 +0.2%、纳指 +0.4%。',
      source: 'Investopedia / TradingKey',
      url: 'https://www.investopedia.com/5-things-to-know-before-the-stock-market-opens-on-tuesday-october-27-2026-12195919',
    },
    {
      text: 'QQQ 盘前 716.19 美元（+0.56%）；持仓股 NBIS 盘前 159.40 美元（+4.00%）、IREN 25.98 美元（+2.17%），特斯拉 395.85 美元（+1.08%）、英伟达 217.86 美元（+0.83%）；微软 529.51 美元（-0.58%）、苹果 342.74 美元（-0.34%）。',
      source: '站内 /api/rhythm（Nasdaq 管线，8:21–8:28 ET）',
    },
  ],
  calendar: [
    {
      text: '今日（美东）：8:30 9 月耐用品订单、10:00 10 月消费者信心指数与 9 月新屋销售；美联储为期两天议息会议今日开始，利率决定明日周三 14:00 ET 公布，普遍预期维持 3.75%–4.00% 不变。',
      source: 'TradingKey / FinancialAdvsr',
      url: 'https://www.tradingkey.com/analysis/stocks/us-stocks/262242150-us-ko-meta-spacex-nvda-intc-tradingkey',
    },
    {
      text: '今日财报：盘前可口可乐、波音、PayPal、UPS；盘后 Visa、Robinhood、Seagate、NXP；自选股微软与 Alphabet 的财报在周三盘后，亚马逊在周四。',
      source: 'TradingKey / Investopedia',
      url: 'https://www.tradingkey.com/analysis/stocks/us-stocks/262242150-us-ko-meta-spacex-nvda-intc-tradingkey',
    },
  ],
  sentiment: [
    {
      text: 'VIX 周一收盘 18.39，下跌 5.5%。',
      source: 'Zacks',
      url: 'https://www.zacks.com/stock/news/3015467/stock-market-news-for-oct-27-2026',
    },
    {
      text: 'QQQ 上一交易日（2026-10-26）收 712.2 美元（+1.11%）；收盘价低于 50 日线（725.43 美元）约 1.8%，已连续 7 个交易日收在 50 日线之下（上次收在之上是 10-15）；仍站上 200 日线（677.75 美元）。',
      source: '站内 /api/rhythm',
    },
    {
      text: '10 年期美债收益率周一收 5.00%，持平。',
      source: 'FinancialAdvsr（美国财政部数据）',
      url: 'https://www.financialadvsr.com/markets/2026-10-27',
    },
  ],
};

const BATCH_2026_10_28: MorningBriefing = {
  date: '2026-10-28',
  overnight: [
    {
      text: 'SK 海力士三季报超预期：营业利润增 632%、收入增 328%，美光盘前 +4%、SK 海力士美股盘前 +7.8%。',
      source: 'Reuters',
      url: 'https://hot96.com/2026/10/28/nasdaq-futures-rise-as-sk-hynix-boosts-chips-before-fed-decision-earnings/',
    },
    {
      text: '沙特一家炼油厂遇袭后油价走高：布伦特 +1.5% 至 115.57 美元、WTI +1.5% 至 101.37 美元。',
      source: 'TipRanks',
      url: 'https://www.tipranks.com/news/futures-trade-mixed-ahead-of-big-tech-earnings-and-the-feds-rate-decision',
    },
    {
      text: '周二标普 +0.6%、纳指 +1.2%、道指 +0.03%；芯片股连涨三天，Broadcom 宣布银行团提供 630 亿美元融资购芯片租给 Anthropic。',
      source: 'TipRanks',
      url: 'https://www.tipranks.com/news/futures-trade-mixed-ahead-of-big-tech-earnings-and-the-feds-rate-decision',
    },
  ],
  premarket: [
    {
      text: '股指期货盘前（约 05:00 ET）：道指 -0.2%、标普 +0.1%、纳指 +0.4%。',
      source: 'Reuters',
      url: 'https://hot96.com/2026/10/28/nasdaq-futures-rise-as-sk-hynix-boosts-chips-before-fed-decision-earnings/',
    },
    {
      text: 'QQQ 盘前 724 美元（+0.38%）；持仓股 IREN 28.30 美元（+3.13%）、NBIS 175.25 美元（+2.80%），英伟达 219.82 美元（+0.82%）、特斯拉 410.30 美元（+0.70%）；Coinbase 157.93 美元（-2.01%）、微软 530.38 美元（-0.12%）、苹果 346.11 美元（-0.29%）。',
      source: '站内 /api/rhythm（Nasdaq 管线，8:26–8:30 ET）',
    },
  ],
  calendar: [
    {
      text: '今日（美东）：美联储为期两天议息会议今日结束，利率决定 14:00 ET 公布，普遍预期维持 3.75%–4.00% 不变。',
      source: 'TipRanks',
      url: 'https://www.tipranks.com/news/futures-trade-mixed-ahead-of-big-tech-earnings-and-the-feds-rate-decision',
    },
    {
      text: '今日财报：盘后微软与 Alphabet，焦点是云增长与资本开支回报；亚马逊在周四。',
      source: 'Reuters',
      url: 'https://hot96.com/2026/10/28/nasdaq-futures-rise-as-sk-hynix-boosts-chips-before-fed-decision-earnings/',
    },
  ],
  sentiment: [
    {
      text: 'VIX 上一交易日（10-26）收盘 18.39。',
      source: '站内 /api/macro（FRED VIXCLS，数据日期 2026-10-26）',
    },
    {
      text: 'QQQ 上一交易日（2026-10-27）收 721.25 美元（+1.27%）；收盘价低于 50 日线（725.26 美元）约 0.6%，已连续 8 个交易日收在 50 日线之下；仍站上 200 日线（678.23 美元）。',
      source: '站内 /api/rhythm',
    },
  ],
};

const BATCH_2026_10_29: MorningBriefing = {
  date: '2026-10-29',
  overnight: [
    {
      text: '微软 FY27 Q1 营收 923 亿美元（+19%，超预期的 907 亿）、调整后 EPS 4.89 美元（超预期的 4.73 美元），Azure +48% 至 332 亿美元、资本开支 394 亿美元低于预期，盘后涨约 4%（常规收 531.01 美元 → 盘后约 551 美元）。',
      source: 'Seoul Economic Daily（路透-韩联社）',
      url: 'https://en.sedaily.com/international/2026/10/29/microsoft-beats-estimates-with-923-billion-revenue-as-azure',
    },
    {
      text: 'Alphabet 三季报营收 1276 亿美元（+25%，略低于预期的 1282 亿）、EPS 2.12 美元（低于预期的 3.02 美元，含 87 亿美元股权证券投资损失），Google Cloud +103% 至 307 亿美元（超预期）、自由现金流 -90.7 亿美元，Class A 盘后跌约 9.4% 至 294.49 美元（常规收 324.89 美元）。',
      source: 'SourceFirstNews',
      url: 'https://sourcefirstnews.com/alphabet-q3-2026-earnings-free-cash-flow-google-cloud',
    },
    {
      text: '美联储以 10:2 维持利率 3.75%–4.00% 不变（9 月刚加息 25bp）；Cook 理事与 Hammack 主席主张立即再加息 25bp，市场对 12 月加息的预期升至约 83%。',
      source: 'Zacks',
      url: 'https://www.zacks.com/stock/news/3017791/notes-on-fomc-decision-and-earnings-after-the-close',
    },
    {
      text: '周三标普涨 0.28% 至 7,743.98、纳指涨 0.27% 至 26,549.85、道指涨 0.19% 至 52,475.10，三大指数连续第三个交易日收涨；VIX 收 16.91。',
      source: 'TipRanks',
      url: 'https://www.tipranks.com/news/stock-market-today-oct-29-nasdaq-futures-fall-as-alphabet-earnings-spook-investors',
    },
    {
      text: '布伦特约 114.1–114.5 美元、WTI 约 101.4–101.7 美元早盘回落：媒体称美国副总统万斯致信伊朗方面试图重启和谈，胡塞武装仍在袭击沙特设施。',
      source: 'TipRanks（援引 WSJ）',
      url: 'https://www.tipranks.com/news/stock-market-today-oct-29-nasdaq-futures-fall-as-alphabet-earnings-spook-investors',
    },
  ],
  premarket: [
    {
      text: '股指期货盘前（约 05:34 ET）：纳指 100 期货跌约 1.0%、标普 500 期货跌约 0.24%、道指期货涨约 0.58%。',
      source: 'TipRanks',
      url: 'https://www.tipranks.com/news/stock-market-today-oct-29-nasdaq-futures-fall-as-alphabet-earnings-spook-investors',
    },
    {
      text: '谷歌盘前 285.69 美元（-11.25%），延续盘后跌势；微软盘前 535.45 美元（+0.84%）。',
      source: '站内 /api/rhythm（Nasdaq 管线，8:27–8:29 ET）',
    },
    {
      text: 'QQQ 盘前 717.07 美元（-1.18%）；持仓股 NBIS 170.34 美元（-6.58%）、IREN 27.39 美元（-5.03%），英伟达 214.50 美元（-0.41%）、苹果 348.29 美元（+1.30%）、Coinbase 157.95 美元（-2.69%）、MSTR 141.08 美元（-2.81%）、特斯拉 403.53 美元（-0.15%）。',
      source: '站内 /api/rhythm（Nasdaq 管线，8:27–8:29 ET）',
    },
  ],
  calendar: [
    {
      text: '今日美东 8:30（美中 7:30）公布美国三季度 GDP 初值（预期年化约 +3.1%，前值 +2.2%）、9 月 PCE（预期环比 +0.5%、同比 +3.7%）与核心 PCE、9 月个人收入/消费支出，以及上周初请失业金人数（预期约 19.8–20 万）。',
      source: 'my-passive-income.eu',
      url: 'https://my-passive-income.eu/markets-before-the-open-october-29-2026/',
    },
    {
      text: '今日美东 9:15（美中 8:15）欧洲央行议息决议，预期维持 2.50% 不变。',
      source: 'my-passive-income.eu',
      url: 'https://my-passive-income.eu/markets-before-the-open-october-29-2026/',
    },
    {
      text: '今日盘前财报：默克、万事达、卡特彼勒；盘后财报：亚马逊（EPS 预期约 1.96–2.00 美元、营收约 2020–2060 亿美元）、Coinbase、Strategy、英特尔（调整后 EPS 预期约 0.40 美元）、SanDisk；苹果不在今天（11 月 2 日）。',
      source: 'WEEX TradFi Daily',
      url: 'https://www.weex.com/news/detail/federal-reserve-holds-rates-amzn-mstr-intc-and-sndk-earnings-in-focus-weex-tradfi-daily-october-29-2026-v9x9w4v99zzh5m4ghyiqo220',
    },
  ],
  sentiment: [
    {
      text: 'VIX 上一交易日收盘 17.5。',
      source: '站内 /api/macro（FRED VIXCLS，数据日期 2026-10-27）',
    },
    {
      text: 'QQQ 上一交易日（2026-10-28）收 725.61 美元（+0.60%）；10-28 收盘重返 50 日线（725.42 美元）之上，结束此前连续 8 个交易日收于 50 日线之下的局面；仍站上 200 日线（678.72 美元）。',
      source: '站内 /api/rhythm',
    },
  ],
};

const BATCH_2026_10_30: MorningBriefing = {
  date: '2026-10-30',
  overnight: [
    {
      text: '亚马逊 Q3 营收 2019 亿美元（+12%，略低于预期的 2021 亿）、EPS 1.89 美元（低于预期的 2.01 美元），AWS +39.3% 至 460 亿美元（超预期、近五年最快）、经营利润率 13.9% 创历史最高，但单季资本开支 773 亿美元、过去十二个月自由现金流为 -424 亿美元，盘后跌约 7.3%。',
      source: 'Amazon 官方财报 / Zacks',
      url: 'https://www.aboutamazon.com/news/company-news/amazon-earnings-q3-2026-report?trk=organization_guest_main-feed-card-text',
    },
    {
      text: '英特尔 Q3 营收 165 亿美元（+21%，超预期）、调整后 EPS 0.52 美元（超预期的 0.40 美元），数据中心与 AI +78% 至 73 亿美元，但 Q4 指引营收 150–160 亿美元（低于预期的约 171 亿）、调整后 EPS 0.25 美元（低于预期的 0.43 美元），PC 需求疲软至少延续到 2027 年上半年，盘后跌约 23%。',
      source: 'ad-hoc-news.de（转述 Intel 财报）/ quantli.com',
      url: 'https://www.ad-hoc-news.de/boerse/news/corporate-news/intel-stock-faces-weak-q4-outlook-after-strong-third-quarter/70434056',
    },
    {
      text: 'Coinbase Q3 营收 12.2 亿美元符合预期、调整后 EBITDA 3.33 亿美元（超预期的 2.83 亿），交易量市占率同比翻倍；Strategy Q3 净利 195.3 亿美元（上年同期 27.9 亿，几乎全来自 209.1 亿美元比特币重估收益），软件营收 1.25 亿美元（低于预期的 1.28 亿）；SanDisk 上季营收 110.3 亿美元（超预期的 106.4 亿）、毛利率 85.1%，并宣布 11 月 19 日 1 拆 8。',
      source: 'CVJ.AI（综合财报）',
      url: 'https://cvj.ai/briefing/finance-news/intel-plunges-21-on-weak-q4-outlook-amazon-coinbase-starbucks-sandisk-report/',
    },
    {
      text: '周四美股连续第二个交易日收跌：纳指跌 1.38%、标普跌 0.30%、道指跌 0.25%；谷歌创 20 多年来最大单日跌幅，亚马逊与 Alphabet 的 AI 资本开支引发市场担忧。',
      source: 'FXStreet / Summa Money',
      url: 'https://www.fxstreet.com/news/dow-jones-futures-fall-as-tech-earnings-disappoint-fed-hike-bets-202610300807',
    },
    {
      text: '美国三季度 GDP 初值年化 +3.4%（预期约 +3.1%、前值 +2.2%），10 月 29 日公布。',
      source: 'EL7.AI（转述 BEA）',
      url: 'https://el7.ai/en/news/2026-10-30-us-futures-mixed-as-tech-giants-amazon-and-intel-slide-pre-market',
    },
  ],
  premarket: [
    {
      text: '股指期货盘前（约 08:07 ET）：纳指 100 期货跌约 2.0–2.3%、标普 500 期货跌约 0.9–1.1%、道指期货基本持平（-0.1% 至 +0.04%）。',
      source: 'FXStreet / Invezz / CAMS',
      url: 'https://www.fxstreet.com/news/dow-jones-futures-fall-as-tech-earnings-disappoint-fed-hike-bets-202610300807',
    },
    {
      text: '亚马逊盘前 226.09 美元（-7.26%）、英特尔 69.30 美元（-24.73%）、谷歌 279.00 美元（-1.18%，延续昨日跌势）。',
      source: '站内 /api/rhythm（Nasdaq 管线，8:32 ET）',
    },
    {
      text: 'QQQ 盘前 697.14 美元（-2.54%）；持仓股 NBIS 157.88 美元（-8.20%）、IREN 24.38 美元（-7.12%），英伟达 207.40 美元（-2.95%）、Coinbase 150.50 美元（-6.11%）、MSTR 131.86 美元（-6.87%）。',
      source: '站内 /api/rhythm（Nasdaq 管线，8:26–8:32 ET）',
    },
  ],
  calendar: [
    {
      text: '今日美东 8:30（美中 7:30）公布三季度雇佣成本指数（预期环比 +0.8%）。',
      source: 'Invezz',
      url: 'https://invezz.com/news/2026/10/30/5-things-to-know-before-wall-street-opens-on-october-30/',
    },
    {
      text: '今日盘前财报：埃克森美孚、雪佛龙、艾伯维、阿斯利康。',
      source: 'CAMS Morning Market Brief',
      url: 'https://www.curveaheadmarketstrategies.com/cams-morning-market-brief-october-30-2026/',
    },
  ],
  sentiment: [
    {
      text: 'VIX 上一交易日收盘 16.9（口径：FRED VIXCLS，数据日期 2026-10-28）；盘前约 18.5。',
      source: '站内 /api/macro（FRED VIXCLS）/ CAMS',
    },
    {
      text: 'QQQ 上一交易日（2026-10-29）收 715.34 美元（-1.42%）；重回 50 日线（725.41 美元）之下（10-28 刚收回其上），仍站上 200 日线（679.16 美元）。',
      source: '站内 /api/rhythm',
    },
  ],
};

/* 2026-11-02（周一）：Mas 按来源逐条核实后写入。
   数字交叉核对：上周五收盘（eOption/Reuters/TradingView 三源一致：标普 7,580.07/-1.82%、纳指 25,437/-2.86%、道指 51,770.31/-1.09%）、
   期货盘前（Reuters 5:15 ET：NQ +0.89%、ES +0.52%、YM +0.52%；eOption 早盘：NQ +0.84%、ES +0.54%、YM +0.61%）、
   油价（Reuters/AP：Brent -4.2% 至 108.68、WTI -4.2% 至 99.77，美伊外交进展）、QQQ/VIX（站内生产 API）。 */
const BATCH_2026_11_03: MorningBriefing = {
  date: '2026-11-03',
  overnight: [
    {
      text: '苹果发布 2026 财年四季度财报：营收 1145 亿美元（同比 +12%）、EPS 2.10 美元，均超预期；iPhone 收入 576 亿美元创同期纪录（+17%）；但 12 月季度毛利率指引仅 45-46%（低于本季 47.9%），存储芯片成本上升；盘后跌约 2.8%。',
      source: 'Apple 官网 / Motley Fool',
      url: 'https://www.apple.com/newsroom/2026/11/apple-reports-fourth-quarter-results/',
    },
    {
      text: 'Palantir 财报：季度营收同比 +96% 至约 23.1 亿美元，并上调全年营收指引至约 85.3 亿美元；但因合同增速放缓担忧，盘后跌约 3%、盘前一度跌约 8%。',
      source: 'investinglive / investopedia',
      url: 'https://investinglive.com/stocks/apple-and-palantir-beat-earnings-why-did-both-stocks-fall/',
    },
    {
      text: '美股周一收盘涨跌互现：标普 500 跌 0.51% 收 7,541.40 点，纳指跌 1.07% 收 25,164.32 点，道指涨 0.41% 收 51,983.98 点；纳斯达克 100 指数较历史高点跌超 10%，进入技术性回调区间。',
      source: 'Reuters / AP',
      url: 'https://kwsn.com/2026/11/03/us-stock-futures-mixed-as-apple-slides-midterms-loom/',
    },
  ],
  premarket: [
    {
      text: '股指期货周二盘前涨跌互现（约 7:36 ET）：标普 500 期货基本持平（约 -0.1%）、纳指 100 期货涨约 0.3%、道指期货跌约 0.5%；10 年期美债收益率约 4.93%。',
      source: 'swingfolio / Reuters 盘前',
      url: 'https://swingfolio.com/daily/us/2026-11-03/morning',
    },
    {
      text: '盘前个股：苹果跌约 4%（财报后）、Palantir 跌约 8%（财报后）、AMD 涨约 2.8%（盘后财报）；原油反弹，Brent 涨约 2% 至 106 美元/桶附近。',
      source: 'Reuters / investopedia',
      url: 'https://www.investopedia.com/5-things-to-know-stock-market-november-3-2026-12206961',
    },
  ],
  calendar: [
    {
      text: '今日为美国中期选举投票日：改选众议院全部 435 席、参议院约三分之一席位及多个州长；预测市场预计民主党约 75% 概率拿下参议院控制权。',
      source: 'TipRanks / kucoin',
      url: 'https://www.tipranks.com/news/stock-market-today-nov-3-futures-mixed-on-midterm-election-day-apple-and-palantir-shares-slide-after-earnings',
    },
    {
      text: '今日财报：盘后 AMD、SMCI；Pfizer、Block、Amgen 等今日发布。',
      source: 'TipRanks',
      url: 'https://www.tipranks.com/news/stock-market-today-nov-3-futures-mixed-on-midterm-election-day-apple-and-palantir-shares-slide-after-earnings',
    },
    {
      text: '今日美东 10:00（美中 9:00）有两项推迟的 9 月宏观数据公布；无美东 8:30 数据。',
      source: 'Yahoo 财经日历 / swingfolio',
      url: 'https://swingfolio.com/daily/us/2026-11-03/morning',
    },
  ],
  sentiment: [
    {
      text: 'VIX 上一交易日收盘 19.4（口径：FRED VIXCLS，数据日期 2026-10-30）。',
      source: '站内 /api/macro（FRED VIXCLS）',
    },
    {
      text: 'QQQ 上一交易日（2026-11-02）收 681.09 美元（-1.36%）；连续第 3 个交易日收于 50 日线（724.35 美元）之下，仍站上 200 日线（679.82 美元）。',
      source: '站内 /api/rhythm',
    },
  ],
};

/* 2026-11-06：核实要点——11-05 大跌后盘前分化反弹；VIX 用收盘值 28.18（FRED VIXCLS
   仍停在 11-03 的 20.8，已过期，弃用）；QQQ 首次跌破 200 日线；IREN 盘后财报超预期；
   非农今日 8:30 ET 公布，写预期值（实际值发稿时未见可信来源）。 */
const BATCH_2026_11_06: MorningBriefing = {
  date: '2026-11-06',
  overnight: [
    {
      text: '美股周四（11-05）大跌：标普 500 跌 4.36% 收 7,353.73 点，纳指跌 5.52% 收 24,315.00 点、进入修正区间，纳指 100 跌 6.36%，道指跌 3.44%（-1,833 点）收 51,523.06 点；为 4 月以来最差单日。',
      source: 'TipRanks / The Retest',
      url: 'https://www.tipranks.com/news/stock-market-today-nov-6-futures-mixed-as-nasdaq-futures-rebound-after-tech-selloff',
    },
    {
      text: '跌势推手是数据中心限建担忧：德州候任州长承诺上任后立即暂停数据中心建设，高盛警告最多 45% 的美国在建数据中心扩建可能受影响；高通手机芯片销售不及预期亦拖累芯片股。',
      source: 'Reuters / 高盛',
    },
    {
      text: 'IREN 盘后发布 2027 财年一季报：营收 2.28 亿美元（环比 +66%，超预期的 2.21 亿美元），AI 云收入 2 亿美元（环比 +182%），毛利率 86%，每股亏损 0.54 美元（好于预期的亏损 0.72 美元）；但 40 亿美元 ARR 目标推迟至 2027 年 1 月（可能延至 2 月）。',
      source: 'TipRanks',
      url: 'https://www.tipranks.com/news/iren-stock-rallies-after-earnings-as-ai-cloud-revenue-nearly-triples-despite-data-center-delays',
    },
    {
      text: 'Cloudflare、AppLovin、Moderna 财报超预期，盘前科技股随之反弹。',
      source: 'The Retest',
      url: 'https://theretest.com/brief/2026-11-06-morning',
    },
  ],
  premarket: [
    {
      text: '股指期货周五盘前分化（约 5:35 ET）：纳指 100 期货涨 1.35%、标普 500 期货涨 0.27%、道指期货跌 0.82%。',
      source: 'TipRanks',
      url: 'https://www.tipranks.com/news/stock-market-today-nov-6-futures-mixed-as-nasdaq-futures-rebound-after-tech-selloff',
    },
    {
      text: '盘前个股：IREN 涨 18.25%（财报后）、MU 涨 8.30%、NBIS 涨 7.67%、SPCX 涨 4.55%；NVDA 盘前 189.45 美元、涨约 4.3%（Finnhub，8:25 ET）。',
      source: 'KuCoin / Finnhub',
      url: 'https://www.kucoin.com/news/flash/pre-market-ai-and-tech-stocks-rally-mu-and-sandisk-surge-over-8',
    },
  ],
  calendar: [
    {
      text: '今日美东 8:30（美中 7:30）公布 10 月非农就业报告：路透调查预期新增 6.5 万人（9 月仅增 2.9 万人），失业率 4.2%，时薪环比 +0.3%；道琼斯调查预期为新增 5.9 万人。',
      source: 'The Retest / TipRanks',
      url: 'https://theretest.com/brief/2026-11-06-morning',
    },
    {
      text: '持仓股今日无财报：IREN 已于昨日盘后公布；NVDA 财报在 11 月 17 日，MU 下次财报在 12 月中旬（日期未确认）。',
      source: 'TipRanks / Vantage Markets',
      url: 'https://www.vantagemarkets.com/market-analysis/mu-stock-price-today-micron-monthly-outlook/',
    },
  ],
  sentiment: [
    {
      text: 'VIX 上一交易日（11-05）收 28.18，大涨约 69%。',
      source: 'Finnhub / Fool 收盘数据',
    },
    {
      text: 'QQQ 上一交易日（2026-11-05）收 647.05 美元（-6.49%）；连续第 6 个交易日收于 50 日线（722.27 美元）之下，首次收于 200 日线（680.71 美元）之下（此前连续 147 个交易日站上 200 日线）。',
      source: '站内 /api/rhythm',
    },
  ],
};

const BATCH_2026_11_05: MorningBriefing = {
  date: '2026-11-05',
  overnight: [
    {
      text: '美股周三（11-04）大涨：道指涨 1,569.40 点（约 3.0%）收 53,356.12 点，创 2025 年 4 月以来最佳单日表现；标普 500 涨 1.58% 收 7,688.62 点，纳指涨 1.44% 收 25,736.51 点；主要推手是油价大跌（WTI 跌超 8% 至 88.12 美元/桶）与中期选举后不确定性缓解；布伦特原油周四盘前反弹超 1%。',
      source: 'Reuters / Sharecast',
      url: 'https://www.reuters.com/business/sp-500-futures-steady-after-midterm-rally-nasdaq-lags-chip-weakness-2026-11-05/',
    },
    {
      text: '康菲石油发布三季报：EPS 3.34 美元（调整后 3.27 美元）、营收 194.4 亿美元，季度股息上调 11% 至每股 0.93 美元；今日美东 12:00 召开电话会。',
      source: 'ConocoPhillips 官网 / Business Wire',
      url: 'https://www.conocophillips.com/news-media/story/conocophillips-announces-third-quarter-2026-results-and-increases-quarterly-ordinary-dividend-by-11/',
    },
    {
      text: '高通四季度智能手机芯片销售额不及华尔街预期，盘前跌约 10%；Arm 财报后同样走低。',
      source: 'Reuters / Invezz',
      url: 'https://www.reuters.com/business/sp-500-futures-steady-after-midterm-rally-nasdaq-lags-chip-weakness-2026-11-05/',
    },
  ],
  premarket: [
    {
      text: '股指期货周四盘前分化（约 5:04 ET）：道指期货涨 258 点（约 0.48%）、标普 500 期货基本持平（涨 0.5 点，约 0.01%）、纳指 100 期货跌 181 点（约 0.63%）。',
      source: 'Reuters',
      url: 'https://www.reuters.com/business/sp-500-futures-steady-after-midterm-rally-nasdaq-lags-chip-weakness-2026-11-05/',
    },
    {
      text: '盘前个股：高通跌约 10%（财报后）；英伟达、英特尔、AMD、博通等芯片股走低；亚马逊、Meta、谷歌涨约 0.5%；SpaceX（SPCX）与特斯拉跌超 1%；QQQ 盘前跌约 0.79% 至 686.5 美元（8:26 ET）。',
      source: 'Reuters / Invezz / 站内 /api/rhythm',
      url: 'https://www.reuters.com/business/sp-500-futures-steady-after-midterm-rally-nasdaq-lags-chip-weakness-2026-11-05/',
    },
  ],
  calendar: [
    {
      text: '今日美东 8:30（美中 7:30）公布每周初请失业金（预期约 19.7 万人，前值 19.4 万人），同时公布三季度非农生产力初值。',
      source: 'Invezz / Sharecast',
      url: 'https://invezz.com/news/2026/11/05/dow-futures-up-nasdaq-futures-slide-five-things-to-know-before-wall-street-opens/',
    },
    {
      text: '今日财报：盘前康菲石油、丰田、索尼、Cummins、卡地纳健康等；盘后 Airbnb、Monster Beverage、Cloudflare、华纳兄弟探索等。',
      source: 'Themenon Lab / Skip and Grow',
      url: 'https://signals.themenonlab.com/blog/evening-intel-2026-11-05/',
    },
    {
      text: '英国央行今日公布利率决议（伦敦时间中午，美东 7:00），市场预期加息 25 个基点至 4%；里士满联储主席 Barkin 等至少三位美联储官员今日讲话；周五（11-06）公布 10 月非农就业报告。',
      source: 'The Retest / Reuters',
      url: 'https://theretest.com/brief/2026-11-05-morning',
    },
  ],
  sentiment: [
    {
      text: 'VIX 上一交易日收盘 20.8（口径：FRED VIXCLS，数据日期 2026-11-03）。',
      source: '站内 /api/macro（FRED VIXCLS）',
    },
    {
      text: 'QQQ 上一交易日（2026-11-04）收 691.95 美元（+0.97%）；连续第 5 个交易日收于 50 日线（723.56 美元）之下，仍站上 200 日线（680.56 美元），连续第 147 个交易日收于 200 日线之上。',
      source: '站内 /api/rhythm',
    },
  ],
};

const BATCH_2026_11_04: MorningBriefing = {
  date: '2026-11-04',
  overnight: [
    {
      text: '美联社已宣布民主党拿下参众两院控制权：参议院翻转 7 席至 54 席多数，众议院翻转 16 席、预计约 228 席；德州 Talarico 当选参议员（1988 年来首位民主党人）、Hinojosa 击败 Abbott 当选州长，Jeffries 将成为首位黑人众议长；密西西比与阿拉斯加参议院席位仍未定；新一届国会 2027 年 1 月 3 日就职。',
      source: 'AP / CNN / USA Today',
      url: 'https://www.cnn.com/2026/11/03/politics/midterm-election-night-takeaways?cid=external-feeds_iluminar_meta',
    },
    {
      text: 'AMD 盘后发布创纪录三季报：营收 133.8 亿美元（同比 +45%）、数据中心业务 85.5 亿美元（同比 +97%、占营收 64%）、non-GAAP EPS 2.09 美元（同比 +74%）；四季度指引约 170 亿美元（同比约 +66%）；预计 2027 年服务器收入翻倍、数据中心 AI 收入增速更快。',
      source: 'AMD 8-K / Reuters',
      url: 'https://evidinvest.com/blog/amd-anet-smci-q3-2026-read-back-2026-11-04',
    },
    {
      text: '美股周二收盘涨跌互现：标普 500 涨 0.29% 收 7,563.40 点，纳指涨 0.62% 收 25,319.75 点，道指跌 0.49% 收 51,727.46 点。',
      source: 'Reuters / KuCoin',
      url: 'https://www.kucoin.com/news/insight/NVDA/6aeb15d1bbcb52000745c93c',
    },
  ],
  premarket: [
    {
      text: '股指期货周三盘前由跌转涨（约 6:24 ET）：道指期货涨约 1.4%、标普 500 期货涨约 1.0%、纳指 100 期货涨约 0.9%；隔夜曾因大选结果下跌，纳指 100 期货最多跌约 2.4%。',
      source: 'Reuters / Kitco',
      url: 'https://www.kitco.com/news/off-the-wire/2026-11-04/wall-st-futures-jump-democrats-sweep-midterms',
    },
    {
      text: '盘前个股：AMD 涨超 6%（财报后）；IREN、Hut 8、Applied Digital 等数据中心概念股走低；SpaceX（SPCX）跌超 4%、特斯拉走低；亚马逊涨约 3%，英伟达、Meta、谷歌涨超 1%。',
      source: 'Reuters / Kitco',
      url: 'https://www.kitco.com/news/off-the-wire/2026-11-04/us-stock-futures-rise-investors-assess-democrats-midterm-sweep',
    },
  ],
  calendar: [
    {
      text: '今日宏观（美东）：8:15 ADP 就业（预期 +6.5–7 万人）、8:30 贸易逆差（预期 -1080 亿美元）与财政部季度再融资公告、10:00 ISM 服务业 PMI（预期 54.8）、10:30 EIA 原油库存。',
      source: 'TheStreet Pro / deepscope',
      url: 'https://pro.thestreet.com/stock-market-today/2026-11-04',
    },
    {
      text: '今日财报：盘前 Uber、麦当劳、CVS Health；盘后 DoorDash。',
      source: 'Reuters',
      url: 'https://www.kitco.com/news/off-the-wire/2026-11-04/us-stock-futures-rise-investors-assess-democrats-midterm-sweep',
    },
    {
      text: '本周后续：周四初请失业金，周五（11-06）10 月非农就业报告。',
      source: 'greeksoup.ai',
      url: 'https://greeksoup.ai/stocks/us/macro/',
    },
  ],
  sentiment: [
    {
      text: 'VIX 上一交易日收盘 21.2（口径：FRED VIXCLS，数据日期 2026-11-02）。',
      source: '站内 /api/macro（FRED VIXCLS）',
    },
    {
      text: 'QQQ 上一交易日（2026-11-03）收 685.28 美元（+0.62%）；收于 50 日线（723.93 美元）之下，仍站上 200 日线（680.14 美元）。',
      source: '站内 /api/rhythm',
    },
  ],
};

const BATCH_2026_11_02: MorningBriefing = {
  date: '2026-11-02',
  overnight: [
    {
      text: '美股上周五大跌：标普 500 跌 1.82% 收 7,580.07 点，道指跌 1.09% 收 51,770.31 点，纳指跌 2.86% 收 25,437 点（6 月 5 日以来最大单日跌幅）；纳指 10 月累计跌 5.3%，为 2025 年 3 月以来最差单月；三大指数连续第三周下跌（3 月以来最长连跌）。',
      source: 'eOption / Reuters / TradingView 盘前',
      url: 'https://www.eoption.com/morning-preview-november-02-2026/',
    },
    {
      text: '英特尔上周五暴跌约 28.6%（1980 年代以来最大单日跌幅），因四季度营收指引不及预期；纳斯达克 100 指数 10 月市值蒸发超 2.5 万亿美元，逼近回调区间。',
      source: 'Reuters / swingfolio',
      url: 'https://www.reuters.com/business/media-telecom/wall-street-futures-rise-ai-stocks-catch-their-breath-midterms-focus-2026-11-02/',
    },
    {
      text: '国际油价周一重挫：Brent 跌约 4.2% 至 108.68 美元/桶，WTI 跌约 4.2% 至 99.77 美元/桶；诱因是美伊外交出现进展信号（伊朗谈判代表在卡塔尔）。',
      source: 'Reuters / AP',
      url: 'https://www.reuters.com/business/media-telecom/wall-street-futures-rise-ai-stocks-catch-their-breath-midterms-focus-2026-11-02/',
    },
  ],
  premarket: [
    {
      text: '股指期货周一盘前反弹（约 5:15 ET）：纳指 100 期货涨约 0.89%、标普 500 期货涨约 0.52%、道指期货涨约 0.52%。',
      source: 'Reuters',
      url: 'https://www.reuters.com/business/media-telecom/wall-street-futures-rise-ai-stocks-catch-their-breath-midterms-focus-2026-11-02/',
    },
    {
      text: '盘前个股：英伟达涨超 1%、SpaceX（SPCX）涨约 2%、Palantir 涨超 1%（盘后财报）；苹果基本持平（盘后财报）；英特尔再跌约 0.6%（延续上周五跌势）；Okta 涨 3.6%（将被纳入标普 500，替换 Kenvue）。',
      source: 'Investopedia / Reuters',
      url: 'https://www.investopedia.com/5-things-to-know-stock-market-november-2-2026-12206140',
    },
  ],
  calendar: [
    {
      text: '今日美东 10:00（美中 9:00）公布 10 月 ISM 制造业 PMI（预期 54.5，持平前值）；9:45 公布 Markit 制造业 PMI 终值。',
      source: 'TradingView / dataforgestudio 经济日历',
      url: 'https://www.tradingview.com/news/tradingview:c7205a4de094b:0-ixic-nasdaq-futures-rebound-with-apple-earnings-us-midterm-elections-ahead/',
    },
    {
      text: '今日财报：盘后苹果（AAPL）、Palantir（PLTR）；盘前雅诗兰黛（EL）、万豪（MAR）、Clorox 等，全天约 464 家公司发布财报。',
      source: 'eOption / dataforgestudio',
      url: 'https://www.eoption.com/morning-preview-november-02-2026/',
    },
    {
      text: '本周其余关键事件：周二（11-03）美国中期选举；周三 ISM 服务业 PMI；周五（11-06）10 月非农就业报告。',
      source: 'Reuters / TradingView',
      url: 'https://www.reuters.com/business/media-telecom/wall-street-futures-rise-ai-stocks-catch-their-breath-midterms-focus-2026-11-02/',
    },
  ],
  sentiment: [
    {
      text: 'VIX 上一交易日收盘 17.2（口径：FRED VIXCLS，数据日期 2026-10-29）。',
      source: '站内 /api/macro（FRED VIXCLS）',
    },
    {
      text: 'QQQ 上一交易日（2026-10-30）收 690.49 美元（-3.47%）；连续第 2 个交易日收于 50 日线（725 美元）之下，仍站上 200 日线（679.52 美元）。',
      source: '站内 /api/rhythm',
    },
  ],
};

/* 2026-11-10：核实要点——周一（11-09）大反弹后 CPI 日；VIX 用周一收盘 19.92（Cboe，
   FRED VIXCLS 仍停在 11-06 的 25.6，已过期，弃用）；QQQ 均线 streak 按已发布各期
   站内日线续算（50 日线之下第 8 天、200 日线之下第 3 天）；站内 Nasdaq 管线盘前
   数据今晨部分滞后（多数持仓股仍显示周一收盘），个股盘前价改用外部来源并注明；
   NVDA 两条取自 11-09 晚已核实的简报草稿（众议院函件 / 董事会声明），公司指引
   与市场预期数字未对英伟达 IR 核实，本期不写。 */
/* 2026-11-13 核实记录：指数收盘（AP/FXNews 与 Reuters 一致：标普 7,592.40/-0.35%、纳指 25,366.09/-0.39%、道指 52,297.09/-0.36%、罗素 2,799.06/-1.66%）；黄仁勋辞职（AP/Barron's 一致：周四宣布、立即生效、未说明原因，Kress 临时 CEO、Jones 首任董事长，NVDA -4.34% 收 166.19 美元）；10 年期 5.10%（Main Street Independent）；PPI 预期（Dow Jones 共识：环比 +0.4%、同比 +6.6%、核心环比 +0.3%）；期货（Regards of Wall Street 07:39 ET）；均线天数由站内 /api/rhythm 1Y 日线（252 点）逐日算出：50 日线下连续第 11 天、200 日线上连续第 2 天。 */
const BATCH_2026_11_13: MorningBriefing = {
  date: '2026-11-13',
  overnight: [
    {
      text: '美股周四（11-12）收跌：标普 500 跌 0.35% 收 7,592.40 点，纳指跌 0.39% 收 25,366.09 点，道指跌 0.36% 收 52,297.09 点，罗素 2000 跌 1.66% 收 2,799.06 点。',
      source: 'AP / FXNews',
      url: 'https://fxnews.ai/news/russell2000-underperforms-sp500-november12-2026-us-close/',
    },
    {
      text: '英伟达宣布 CEO 黄仁勋周四辞职，立即生效，未说明原因；CFO Colette Kress 任临时 CEO，Harvey C. Jones 任公司首任董事长；NVDA 跌 4.34% 收 166.19 美元，创 3 月 30 日以来最低收盘。',
      source: 'AP / Barron’s',
      url: 'https://www.barrons.com/articles/nvidia-stock-price-huang-affair-ceo-ouster-26c99dad',
    },
    {
      text: '10 年期美债收益率升至 5.10%；市场已完全计入美联储 12 月加息 25 个基点，加息 50 个基点的概率约 12–15%。',
      source: 'Reuters / Main Street Independent',
      url: 'https://mainstreetindependent.com/articles/2026-11-12-financial-market-recap',
    },
  ],
  premarket: [
    {
      text: '股指期货盘前小幅走高（约 07:39 ET）：标普 500 期货约 +0.21%（7,631 点）、纳指 100 期货约 +0.03%（28,393 点）、道指期货约 +0.12%（52,452 点）。',
      source: 'Regards of Wall Street',
      url: 'https://www.regardsofwallstreet.com/premarket',
    },
    {
      text: 'NVDA 盘前涨约 1.8%（05:03 ET），此前一日跌 4.34%；MU 盘前跌约 0.7%（约 04:30 ET）。',
      source: 'Reuters / BBX',
      url: 'https://northlandnewsradio.com/2026/11/13/nasdaq-futures-dip-as-nvidia-tumult-keeps-investors-on-edge/',
    },
  ],
  calendar: [
    {
      text: '今日 8:30 ET 公布 10 月 PPI（BLS）：市场预期环比 +0.4%（前值 +1.3%）、同比 +6.6%（前值 +6.3%）；核心 PPI 预期环比 +0.3%（前值 +0.7%）、同比持平 5.0%。这是 12 月 8–9 日美联储会议前最后一份主要通胀数据。',
      source: 'BLS / Dow Jones 共识（Longbridge）',
      url: 'https://longbridge.com/en/news/305450583',
    },
    {
      text: 'NVDA 三季度财报定于 11 月 17 日（周二）盘后公布（约 13:20 PT 发布、14:00 PT 电话会），按原计划进行；今日无重要公司财报。',
      source: 'Barron’s / Sharecast',
      url: 'https://www.barrons.com/articles/nvidia-stock-price-huang-affair-ceo-ouster-26c99dad',
    },
  ],
  sentiment: [
    {
      text: 'VIX 上一交易日（11-12）收 18.70（口径：Cboe）。',
      source: 'Cboe（站内 /api/macro）',
    },
    {
      text: 'QQQ 上一交易日（2026-11-12）收 688.17 美元（-0.32%）；收盘价低于 50 日线（718.62 美元）约 4.2%，连续第 11 个交易日收于 50 日线之下；收于 200 日线（681.99 美元）之上约 0.9%，连续第 2 个交易日。',
      source: '站内 /api/rhythm（1Y 日线核对）',
    },
    {
      text: '纽交所下跌股与上涨股之比约 3.4:1，纳指约 3.18:1。',
      source: 'Reuters（经 MarketsOnDeck）',
      url: 'https://medium.com/@marketsondeck/nvidia-sinks-4-3-the-indexes-hide-a-rougher-day-9c0513bce08e',
    },
  ],
};

const BATCH_2026_11_12: MorningBriefing = {
  date: '2026-11-12',
  overnight: [
    {
      text: '美股周三（11-11）全线反弹：纳指涨 1.60% 收 25,466.19 点，标普 500 涨 1.31% 收 7,619.38 点，道指涨 0.49% 收 52,486.49 点。',
      source: 'Fool / Company Chronicle',
      url: 'https://www.fool.com/coverage/stock-market-today/2026/11/11/stock-market-today-nov-11-stock-market-today-nov-11-nasdaq-surges-as-coreweave-s-25-rally-reignites-the-ai-trade/?source=iedfolrf0000001',
    },
    {
      text: 'CoreWeave 涨 24.71% 至 60.77 美元，创 2025 年 4 月以来最佳单日表现；三季度营收 36.6 亿美元（同比 +168%），超预期的约 35.5 亿美元，并上调全年指引。',
      source: 'Fool / XTB',
      url: 'https://www.fool.com/coverage/stock-market-today/2026/11/11/stock-market-today-nov-11-stock-market-today-nov-11-nasdaq-surges-as-coreweave-s-25-rally-reignites-the-ai-trade/?source=iedfolrf0000001',
    },
    {
      text: 'Nebius（NBIS）盘前公布三季度财报：营收 9.808 亿美元（同比 +571%），超预期的 9.075 亿美元；但 2026 年全年营收指引落到 30–34 亿美元区间下限，2027 年资本支出指引高达 400–450 亿美元，盘前跌约 10%。',
      source: 'Reuters / Morningstar',
      url: 'https://www.reuters.com/technology/nebius-beats-quarterly-revenue-estimates-strong-ai-demand-2026-11-12/',
    },
    {
      text: 'NVDA 涨 2.87% 至 173.73 美元，终结两日连跌；费城半导体指数涨 5.66% 至 10,564.11 点。',
      source: 'Longbridge',
      url: 'https://longbridge.com/en/news/305213237',
    },
  ],
  premarket: [
    {
      text: '股指期货盘前分化（约 07:00 ET）：纳指 100 期货约 -0.9%（28,209 点）、标普 500 期货约 -0.4%（7,609 点）、道指期货约 +0.04%（52,597 点）。',
      source: 'Reuters / Regards of Wall Street',
      url: 'https://www.regardsofwallstreet.com/premarket',
    },
    {
      text: 'NVDA 盘前跌约 7%：路透报道称董事会正在权衡罢免 CEO 黄仁勋，相关报道涉及其两起婚外情；芯片股盘前跟跌（INTC、MRVL、MU 跌 2.6–3.4%），CRWV 跌 7.2%。',
      source: 'Reuters',
      url: 'https://wnflsports.com/2026/11/12/nasdaq-futures-fall-as-nvidia-turmoil-rattles-ai-stocks/',
    },
  ],
  calendar: [
    {
      text: '今日 8:30 ET 公布初请失业金（截至 11 月 7 日当周），市场预期约 19.5 万人，前值 18.9 万人（57 年低点附近）。',
      source: '美国劳工部 / TipRanks',
      url: 'https://www.TipRanks.com/currencies/fx:usd-cny/economic-calendar',
    },
    {
      text: '今日 10:00 ET 公布 10 月成屋销售年化（预期约 385 万套，前值 399 万套）；美联储官员讲话：Hammack 9:00、Barr 10:00、Goolsbee 11:30（均为 ET）。',
      source: 'TipRanks',
      url: 'https://www.TipRanks.com/currencies/fx:usd-cny/economic-calendar',
    },
    {
      text: '今日 13:00 ET 拍卖 250 亿美元 30 年期国债（上次中标收益率 5.618%）；债市昨日因退伍军人节休市，今日恢复交易。',
      source: 'TipRanks / Way of the Trader',
      url: 'https://wayofthetrader.com/news/nq-week-ahead-november-9-13-2026',
    },
    {
      text: '今日财报：Cisco、Applied Materials 盘后（美东 16:30 电话会）；NVDA 财报在 11 月 17 日（周二）盘后，电话会美东 17:00。',
      source: 'Way of the Trader / 站内 /api/earnings（Nasdaq 官方日历）',
      url: 'https://wayofthetrader.com/news/nq-week-ahead-november-9-13-2026',
    },
    {
      text: '明日 8:30 ET 公布 10 月 PPI（预期环比 +0.4%，前值 +1.3%）。',
      source: 'TipRanks',
      url: 'https://www.TipRanks.com/currencies/fx:usd-cny/economic-calendar',
    },
  ],
  sentiment: [
    {
      text: 'VIX 上一交易日（11-11）收 17.49，跌约 10.1%（前值 19.46）。',
      source: 'Cboe（站内 /api/macro）',
    },
    {
      text: 'QQQ 上一交易日（2026-11-11）收 690.38 美元（+2.31%）；收盘价低于 50 日线（719.04 美元）约 4.0%，连续第 10 个交易日收于 50 日线之下；收回 200 日线（681.71 美元）之上约 1.3%，此前连续 4 个交易日收于 200 日线之下。',
      source: '站内 /api/rhythm',
    },
    {
      text: '10 年期美债收益率 4.98%（周二收盘；债市周三因退伍军人节休市，无新价）。',
      source: '美国财政部 / World Money Roadmap',
      url: 'https://worldmoneyroadmap.com/en/reports/2026-11-11-evening/',
    },
  ],
};

const BATCH_2026_11_11: MorningBriefing = {
  date: '2026-11-11',
  overnight: [
    {
      text: '美国 10 月 CPI 环比 +0.4%，高于预期的 +0.3%，加息预期升温；高盛随即调整了此前预测。',
      source: 'Piggo’s Substack / Longbridge',
      url: 'https://piggostradingdesk.substack.com/p/tomorrows-market-picks-november-11',
    },
    {
      text: '美股周二（11-10）全线收跌：标普 500 跌 0.38% 收 7,520.93 点，纳指跌 0.73% 收 25,065.87 点，道指跌 0.30% 收 52,231.89 点。',
      source: 'DataForge / TradingView',
      url: 'https://dataforgestudio.xyz/2026/11/morning-market-brief-wednesday-november-11-2026/',
    },
    {
      text: 'CoreWeave 三季度营收超预期并上调全年指引，盘前涨约 13%。',
      source: 'Stocktwits / Upstox / TradingView',
      url: 'https://stocktwits.com/news-articles/markets/equity/s-and-p-500-nasdaq-futures-rise-premarket-crwv-gpro-spcx-nvda-nlst-stocks-in-focus/cNGug0DR97u',
    },
    {
      text: '布伦特原油从两个月低点反弹，盘前涨约 2% 至 93.25 美元/桶；霍尔木兹海峡附近航运遇袭，供应担忧未散。',
      source: 'TradingView / Stocktwits',
      url: 'https://www.tradingview.com/news/benzinga:0da05cc35094b:0-stock-market-today-dow-jones-s-p-500-futures-rise-as-bessent-urges-us-china-to-de-risk-crwv-rgti-fnv-in-focus/',
    },
  ],
  premarket: [
    {
      text: '股指期货盘前齐涨（约 06:35 ET）：纳指 100 期货 +1.8%（28,355 点）、标普 500 期货 +0.8%（7,607 点）、道指期货 +0.1%（52,371 点）。',
      source: 'Upstox / Longbridge',
      url: 'https://upstox.com/news/market-news/us-stocks/dow-jones-s-and-p-500-nasdaq-futures-hint-positive-opening-on-nov-11-core-weave-tech-stocks-in-focus/article-203309/',
    },
    {
      text: 'QQQ 盘前约 688.51 美元（+2.04%，08:26 ET）；个股盘前：CoreWeave 涨约 13%，NVDA 涨约 3%（前两个交易日累计跌 9.5%），INTC 涨约 5%。',
      source: 'Finnhub / TradingView / KuCoin',
      url: 'https://www.kucoin.com/news/flash/us-major-stock-index-futures-rise-nasdaq-futures-up-1-67',
    },
  ],
  calendar: [
    {
      text: '今日无重要宏观数据公布；退伍军人节，美国债市休市。',
      source: 'TradingView / Stocktwits',
      url: 'https://stocktwits.com/news-articles/markets/equity/s-and-p-500-nasdaq-futures-rise-premarket-crwv-gpro-spcx-nvda-nlst-stocks-in-focus/cNGug0DR97u',
    },
    {
      text: '今日是黄仁勋回复是否出席 11 月 18 日闭门简报的截止日（众议院三位委员会主席 11 月 4 日函件所定）。',
      source: '众议院中国特设委员会 11 月 4 日函件 / Reuters',
    },
    {
      text: '今日财报：Kenvue 盘前，Brighthouse Financial、Mosaic、Corteva 盘后；自选/持仓股今日无财报。',
      source: 'DataForge / Stocktwits',
      url: 'https://dataforgestudio.xyz/2026/11/morning-market-brief-wednesday-november-11-2026/',
    },
    {
      text: 'NVDA 财报在 11 月 17 日（周二）盘后，电话会美东 17:00；财报日已在站内财经日历（Nasdaq 官方日历接口）。',
      source: '站内 /api/earnings（Nasdaq 官方日历）',
    },
  ],
  sentiment: [
    {
      text: 'VIX 上一交易日（11-10）收 19.46，跌 2.31%（前值 19.92）。',
      source: 'Cboe / MarketWatch',
      url: 'https://www.ad-hoc-news.de/boerse/marktberichte/vix-closes-at-19-46-as-hot-us-inflation-keeps-rate-fears-elevated/70492013',
    },
    {
      text: 'QQQ 上一交易日（2026-11-10）收 674.76 美元（-0.68%）；收盘价低于 50 日线（719.39 美元）约 6.2%，连续第 9 个交易日收于 50 日线之下；低于 200 日线（681.42 美元）约 1.0%，连续第 4 个交易日收于 200 日线之下。',
      source: '站内 /api/rhythm',
    },
    {
      text: '10 年期美债收益率约 4.98%（盘前），逼近 5%。',
      source: 'DataForge',
      url: 'https://dataforgestudio.xyz/2026/11/morning-market-brief-wednesday-november-11-2026/',
    },
  ],
};

const BATCH_2026_11_10: MorningBriefing = {
  date: '2026-11-10',
  overnight: [
    {
      text: '美股周一（11-09）大涨：标普 500 涨 2.35% 收 7,549.94 点（4 月 8 日以来最佳单日），纳指涨 2.74% 收 25,253.14 点，道指涨 2.15%（+1,104 点）收 52,389.75 点，罗素 2000 涨约 3.2%；芯片股抄底与油价大跌推动反弹。',
      source: 'Reuters / TipRanks / Univest',
      url: 'https://www.tipranks.com/news/stock-market-today-nov-10-markets-await-the-consumer-inflation-report',
    },
    {
      text: '油价大跌：Brent 周一跌 5.85% 至 92.57 美元/桶，周二盘前跌破 90 美元（8 月以来首次）；诱因是特朗普称美伊战争有望"很快"结束，伊朗局势降温预期升温。',
      source: 'Reuters / Ocean Capital',
      url: 'https://www.reuters.com/business/sp-500-dow-futures-climb-oil-slide-lifts-sentiment-2026-11-10/',
    },
    {
      text: '黄仁勋须在 11 月 11 日（周三）前回复三位众议院委员会主席是否接受 11 月 18 日的闭门简报，谈英伟达防间谍安全制度及他与 Megaspeed 高管 Alice Huang 的往来；是邀请不是传票，无公开听证、无直播。',
      source: '众议院中国特设委员会 11 月 4 日函件 / Reuters',
    },
    {
      text: '英伟达董事会 11 月 8 日启动独立调查，黄仁勋同日在内部信中承认与 Alice Huang 的关系并道歉，留任 CEO；NVDA 周一逆市跌 4.3% 收 178.67 美元，盘中触及约七个月低点，周二盘前涨约 1.2–1.3%。',
      source: 'NYT 10-29 / 董事会 11-08 声明 / MarketSnap / Reuters',
      url: 'https://marketsnap.com/stock-market-summary-november-9-2026/',
    },
    {
      text: 'Anthropic 预计今日正式启动 IPO 路演，定价在下周；公司 10 月 27 日已公开递交 S-1，上半年收入 162.9 亿美元。',
      source: 'Reuters',
      url: 'https://www.reuters.com/business/sp-500-dow-futures-climb-oil-slide-lifts-sentiment-2026-11-10/',
    },
  ],
  premarket: [
    {
      text: '股指期货盘前分化（约 8:08 ET，延迟约 10 分钟）：标普 500 期货 +0.02%（7,576 点）、纳指 100 期货 -0.40%（27,901 点）、道指期货 +0.37%（52,693 点）。',
      source: 'Regards of Wall Street',
      url: 'https://www.regardsofwallstreet.com/premarket',
    },
    {
      text: 'QQQ 盘前约 677.73 美元（-0.24%）；个股盘前：NVDA 涨约 1.2–1.3%，CoreWeave 涨约 2.4%，MU 涨约 1%，AMD 跌约 1.7%（站内 8:30 ET 盘前价 499.99 美元，前收 508.58 美元），INTC 跌约 0.5–1.2%。',
      source: 'TradingView / Reuters / KuCoin / 站内 /api/rhythm',
      url: 'https://www.tradingview.com/news/benzinga:5e8176584094b:0-stock-market-today-dow-s-p-500-futures-rise-nasdaq-100-futures-fall-as-trump-signals-iran-war-to-end-fairly-soon-crwv-ttwo-bw-in-focus/',
    },
  ],
  calendar: [
    {
      text: '今日美东 8:30（美中 7:30）公布 10 月 CPI：市场预期环比 +0.3%（9 月 +0.6%）、同比 +3.9%（9 月 3.7%），核心 CPI 预期环比 +0.2%（9 月 +0.3%）。',
      source: 'TipRanks / Reuters / Trading Economics',
      url: 'https://www.tipranks.com/news/stock-market-today-nov-10-markets-await-the-consumer-inflation-report',
    },
    {
      text: '美联储理事 Waller 周二表态支持 12 月加息，若通胀加速不排除加 50 个基点；CME FedWatch 显示市场定价 12 月加息概率约 82%。',
      source: 'KuCoin（转述 Waller 表态）/ TradingView（FedWatch）',
      url: 'https://www.kucoin.com/news/flash/u-s-stock-futures-mixed-ahead-of-cpi-data-fed-official-signals-potential-50-basis-point-hike',
    },
    {
      text: '今日（美东）还将拍卖 10 年期国债，多位美联储官员讲话。',
      source: 'Simon Hertz 盘前笔记',
      url: 'https://simonhertz.com/2026/11/10/nasdaq-futures-dip-oil-slides-desk-notes-cpi-november-2026/',
    },
    {
      text: '今日财报：盘后 D-Wave Quantum、CoreWeave、Capricor、Firefly Aerospace 等；自选/持仓股今日无财报。',
      source: 'Stocktwits / 站内 /api/earnings',
      url: 'https://stocktwits.com/news-articles/markets/equity/us-stock-futures-mixed-as-investors-await-cpi-data-amd-crwv-rklb-stocks-in-focus/cNGug0DR97u',
    },
    {
      text: 'NVDA 财报在 11 月 17 日（周二）盘后，电话会美东 17:00；财报日已在站内财经日历（Nasdaq 官方日历接口）。',
      source: '站内 /api/earnings（Nasdaq 官方日历）',
    },
  ],
  sentiment: [
    {
      text: 'VIX 上一交易日（11-09）收 19.92，大跌 22.31%（前值 25.64）。',
      source: 'Cboe / ad-hoc-news',
      url: 'https://www.ad-hoc-news.de/boerse/news/marktberichte/vix-at-19-92-after-22-31-prozent-slide-cpi-ahead/70485950',
    },
    {
      text: 'QQQ 上一交易日（2026-11-09）收 679.35 美元（+3.54%）；收盘价低于 50 日线（720.23 美元）约 5.7%，连续第 8 个交易日收于 50 日线之下；低于 200 日线（681.17 美元）约 0.3%，连续第 3 个交易日收于 200 日线之下。',
      source: '站内 /api/rhythm',
    },
    {
      text: '10 年期美债收益率约 4.89%（盘前，7:24 ET）。',
      source: 'CNBC（Simon Hertz 转述）',
      url: 'https://simonhertz.com/2026/11/10/nasdaq-futures-dip-oil-slides-desk-notes-cpi-november-2026/',
    },
  ],
};

/* 2026-11-16 核实记录：QQQ 收盘与 50/200 日线由站内 /api/box 日线（Nasdaq 源）逐日复算，
   与草稿快照逐项一致（679.89 / 717.87 / 682.24）；VIX 为草稿当日站内 /api/macro 记录（Cboe 口径）；
   NVDA 财报日期引自本刊 2026-11-13 期日历栏。期货与盘前价无可展示授权来源，按草稿模板口径明示待核实。 */
const BATCH_2026_11_16: MorningBriefing = {
  date: '2026-11-16',
  overnight: [
    {
      text: '美股上周五（11-13）收跌：QQQ 跌 1.20% 收 679.89 美元，收盘跌至 200 日线下方。',
      source: '站内 /api/rhythm 行情',
    },
  ],
  premarket: [
    {
      text: '今晨股指期货与个股盘前价未取得可展示的授权来源，本栏待核实。',
      source: '站内编辑部',
    },
  ],
  calendar: [
    {
      text: 'NVDA 三季度财报定于 11 月 17 日（周二）盘后公布（约 13:20 PT 发布、14:00 PT 电话会）。',
      source: 'Barron’s（本刊 2026-11-13 期日历栏）',
    },
  ],
  sentiment: [
    {
      text: 'VIX 上一交易日（11-13）收 19.3（口径：Cboe）。',
      source: 'Cboe（站内 /api/macro 当日记录）',
    },
    {
      text: 'QQQ 上一交易日（2026-11-13）收 679.89 美元（-1.20%）；低于 50 日线（717.87 美元）约 5.3%，低于 200 日线（682.24 美元）约 0.3%。',
      source: '站内 /api/rhythm（日线复算核对）',
    },
  ],
};

/* 2026-11-17 核实记录：QQQ 收盘与均线由站内日线复算，与草稿一致（661.75 / 716.72 / 682.44）；
   VIX 为草稿当日站内 /api/macro 记录；NVDA 财报为当日盘后既定日程（公司安排，11-13 期已载）。
   周一跌因无一手证据，按纪律写「原因未确认」。 */
const BATCH_2026_11_17: MorningBriefing = {
  date: '2026-11-17',
  overnight: [
    {
      text: '美股周一（11-16）收跌：QQQ 跌 2.67% 收 661.75 美元，进一步跌离 200 日线（682.44 美元）；下跌原因未确认。',
      source: '站内 /api/rhythm 行情',
    },
  ],
  premarket: [
    {
      text: '今晨股指期货与个股盘前价未取得可展示的授权来源，本栏待核实。',
      source: '站内编辑部',
    },
  ],
  calendar: [
    {
      text: '今日盘后 NVDA 公布 FY2027 第三季度财报（约 13:20 PT 发布、14:00 PT 电话会）；这是黄仁勋辞任 CEO 后、临时 CEO Colette Kress 主持的首份财报。',
      source: '公司财报安排 / Barron’s',
    },
  ],
  sentiment: [
    {
      text: 'VIX 上一交易日（11-16）收 22.9（口径：Cboe）。',
      source: 'Cboe（站内 /api/macro 当日记录）',
    },
    {
      text: 'QQQ 上一交易日（2026-11-16）收 661.75 美元（-2.67%）；低于 50 日线（716.72 美元）约 7.7%，低于 200 日线（682.44 美元）约 3.0%。',
      source: '站内 /api/rhythm（日线复算核对）',
    },
  ],
};

/* 2026-11-18 核实记录：QQQ 收盘与均线由站内日线复算，与草稿一致（656.95 / 715.49 / 682.59）；
   VIX 为草稿当日站内 /api/macro 记录；NVDA 财报数字与电话会表态经多家媒体报道交叉核对
   （营收 1,158 亿 vs 指引约 1,080 亿、非 GAAP EPS 2.68 vs 预期约 2.47、Q4 指引 1,300 亿 ±3% /
   毛利率 71–72% / 假设中国数据中心计算收入为零；Jones 董事长称董事会不打算让黄仁勋复任）。 */
const BATCH_2026_11_18: MorningBriefing = {
  date: '2026-11-18',
  overnight: [
    {
      text: '英伟达昨夜盘后公布 FY2027 第三季度财报：营收 1,158 亿美元（公司指引约 1,080 亿、市场预期约 1,090 亿），非 GAAP 每股收益 2.68 美元（预期约 2.47 美元），数据中心收入 1,076 亿美元，毛利率 74.8%。',
      source: '英伟达财报（多家媒体核对）',
    },
    {
      text: '英伟达第四季度指引：营收 1,300 亿美元 ±3%（市场预期约 1,250 亿），毛利率 71–72%，低于本季 74.8%；指引假设中国数据中心计算收入为零。',
      source: '英伟达财报（多家媒体核对）',
    },
    {
      text: '财报电话会上，董事长 Harvey C. Jones 表示董事会不打算让黄仁勋复任 CEO、一致接受其辞呈；黄仁勋已同意 12 月 1 日接受众议院三委员会闭门笔录访谈。',
      source: 'Reuters 等多家媒体',
    },
  ],
  premarket: [
    {
      text: '今晨股指期货与个股盘前价未取得可展示的授权来源，本栏待核实。',
      source: '站内编辑部',
    },
  ],
  calendar: [
    {
      text: '临近日程：12 月 1 日黄仁勋接受众议院三委员会闭门笔录访谈，总法律顾问 Tim Teter 为 12 月 2 日，涉 Megaspeed 与出口管制。',
      source: 'Reuters 等多家媒体',
    },
  ],
  sentiment: [
    {
      text: 'VIX 上一交易日（11-17）收 25.5（口径：Cboe）。',
      source: 'Cboe（站内 /api/macro 当日记录）',
    },
    {
      text: 'QQQ 上一交易日（2026-11-17）收 656.95 美元（-0.73%）；低于 50 日线（715.49 美元）约 8.2%，低于 200 日线（682.59 美元）约 3.8%。',
      source: '站内 /api/rhythm（日线复算核对）',
    },
  ],
};

const BATCH_2026_11_19: MorningBriefing = {
  date: '2026-11-19',
  overnight: [
    {
      text: 'Anthropic 将 IPO 定价定在每股 83 美元，高于 70–78 美元的推介区间，募资约 813 亿美元、估值约 1.5 万亿美元，今日在纳斯达克以代码 ANT 上市交易。',
      source: 'Reuters / Barchart 等多家媒体',
    },
    {
      text: '英伟达财报后首个交易日收跌 2.89% 至 150.96 美元。',
      source: '站内 /api/rhythm（日线复算核对）',
    },
    {
      text: '阿里巴巴 CEO 吴泳铭在财报电话会上表示，2027、2028 年将是中国算力最紧缺的两年，阿里云芯片供给将以国产平头哥芯片为主。',
      source: '华尔街见闻快讯（阿里财报电话会）',
    },
    {
      text: '台积电斥资 5 亿美元认购 Anthropic 股票。',
      source: '华尔街见闻快讯（引彭博）',
    },
  ],
  premarket: [
    {
      text: '股指期货盘前走高：纳斯达克 100 期货涨约 2.15%，标普 500 期货涨约 1.25%，道指期货涨约 0.67%（Reuters，今晨 05:48 ET 快照）。',
      source: 'Reuters',
    },
    {
      text: '持仓股盘前（08:29 ET，站内盘前价）：GOOGL 约 294.15 美元（+4.15%）、MU 约 736.51 美元（+4.43%）、NBIS 约 113.17 美元（+5.81%）、PLTR 约 160.86 美元（+2.67%），均以 11 月 18 日收盘价为基准。',
      source: '站内 /api/rhythm（盘前价，Yahoo/Nasdaq 管线）',
    },
    {
      text: 'IREN 盘前约 15.90 美元（+4.33%，08:38 ET，站内盘前价，以 11 月 18 日收盘 15.24 美元为基准）。',
      source: '站内 /api/rhythm（盘前价，Yahoo/Nasdaq 管线）',
    },
  ],
  calendar: [
    {
      text: '今日 8:30 ET 公布上周初请失业金人数与 11 月费城联储制造业指数。',
      source: '华尔街见闻快讯（今日数据日程）',
    },
    {
      text: '今日 10:00 ET 公布 10 月领先指数；11:00 ET 公布堪萨斯城联储制造业指数。',
      source: '当日数据日程（ZeroHedge）',
    },
    {
      text: '临近日程：12 月 1 日黄仁勋接受众议院三委员会闭门笔录访谈，总法律顾问 Tim Teter 为 12 月 2 日，涉 Megaspeed 与出口管制。',
      source: 'Reuters 等多家媒体',
    },
  ],
  sentiment: [
    {
      text: 'VIX 上一交易日（11-18）收 24.56（口径：Cboe）。',
      source: 'Cboe（站内 /api/macro 当日记录）',
    },
    {
      text: 'QQQ 上一交易日（2026-11-18）收 659.51 美元（+0.39%）；低于 50 日线（714.36 美元）约 7.7%，低于 200 日线（682.81 美元）约 3.4%；已连续 15 个交易日低于 50 日线、连续 4 个交易日低于 200 日线。',
      source: '站内 /api/rhythm（日线复算核对）',
    },
  ],
};

const BATCH_2026_11_21: MorningBriefing = {
  date: '2026-11-21',
  overnight: [
    {
      text: '美股周五（11-20）大跌：标普 500 跌 3.70% 报 6,910.39 点，纳指跌 5.28% 报 22,617 点，道指跌 1.93% 报 48,147.33 点，纳指 100 跌约 5.6%；标普与道指双双进入回调区间（较近期高点跌超 10%），标普连跌第七日、为 2020 年 2 月以来最长连跌。',
      source: 'CNN / WSJ / TradingView / Motley Fool',
    },
    {
      text: '英伟达周五跌 14.01% 至 125.53 美元，本周累计跌约 23%；路透报道称美国证交会（SEC）正在调查其会计问题；费城半导体指数（SOX）周五跌 11%。',
      source: '路透 / Nasdaq 官方日线',
    },
    {
      text: 'Anthropic 上市次日跌 8.50% 至 88.91 美元，仍高于 83 美元发行价；持仓股周五收盘：MU 跌 13.89% 至 594.51 美元、IREN 跌 17.97% 至 11.82 美元、NBIS 跌 16.11% 至 81.31 美元、PLTR 跌 6.63% 至 143.49 美元、GOOGL 跌 2.70% 至 265.29 美元。',
      source: 'Nasdaq 官方日线',
    },
    {
      text: '密歇根大学 11 月消费者信心终值 51.5（初值 51.0，10 月 48.0），一年通胀预期降至 3.7%（10 月 4.7%）。',
      source: '密歇根大学 / WSJ / Kitco',
    },
  ],
  premarket: [
    {
      text: '今日周六美股休市，无盘前交易；股指期货于周日 18:00 ET 恢复交易。',
      source: 'CME 交易时间表',
    },
    {
      text: '10 年期美债收益率周五跌 12 个基点至 4.93%。',
      source: '路透',
    },
  ],
  calendar: [
    {
      text: '今日周六美股休市，下个交易日为周一 11-23；本周四 11-26 感恩节休市、周五 11-27 提前收市。',
      source: 'TradingView 日程',
    },
  ],
  sentiment: [
    {
      text: 'VIX 上一交易日（11-20）收 35.89（口径：Cboe），较 11-19 的 28.44 上涨约 26.2%，为 19 个月来最高水平。',
      source: 'Cboe 官网历史数据 / CNN',
    },
    {
      text: 'QQQ 上一交易日（2026-11-20）收 608.45 美元（-5.67%）；低于 50 日线（710.96 美元）约 14.4%，低于 200 日线（683.06 美元）约 10.9%；已连续 17 个交易日低于 50 日线、连续 6 个交易日低于 200 日线。',
      source: '站内 /api/rhythm（日线复算核对；50/200 日线经 Nasdaq 官方日线独立复算一致）',
    },
  ],
};

const BATCH_2026_11_20: MorningBriefing = {
  date: '2026-11-20',
  overnight: [
    {
      text: '美股周四（11-19）大跌：标普 500 跌 2.02% 报 7,176 点，纳指跌 2.25% 报 23,879 点，QQQ 跌 2.19% 报 645.04 美元。',
      source: 'Motley Fool / Nasdaq 官方日线',
    },
    {
      text: '英伟达周四收跌 3.30% 至 145.98 美元，连续第六个交易日下跌；加州总检察长同日向英伟达发出调查传票，涉先进芯片是否流入中国及是否误导投资者。',
      source: 'Nasdaq 官方日线 / Blockonomi 等多家媒体',
    },
    {
      text: 'Anthropic 上市首日（11-19）收 97.17 美元，较 83 美元发行价涨 17.1%，盘中首笔 111.50 美元。',
      source: 'Yahoo 行情（收盘价）',
    },
    {
      text: 'AMD 周四跌 7.72% 至 489.19 美元，博通跌 2.09% 至 346.65 美元，半导体股普遍承压。',
      source: 'Motley Fool',
    },
  ],
  premarket: [
    {
      text: '股指期货盘前走低：纳斯达克 100 期货跌约 1.80%，标普 500 期货跌约 0.98%，道指期货跌约 0.36%（Yahoo，今晨约 08:20 ET 快照）。',
      source: 'Yahoo 行情',
    },
    {
      text: '持仓股盘前（约 08:30 ET，Yahoo 盘前价，以 11 月 19 日收盘价为基准）：NBIS 约 90.22 美元（-6.92%）、MU 约 654.74 美元（-5.17%）、IREN 约 13.69 美元（-5.00%）、PLTR 约 147.46 美元（-4.05%）、NVDA 约 140.70 美元（-3.62%）、GOOGL 约 271.14 美元（-0.56%）。',
      source: 'Yahoo 行情（盘前价）',
    },
    {
      text: 'ANT 盘前约 85.80 美元（-11.70%，约 08:30 ET，Yahoo 盘前价，以 11 月 19 日收盘 97.17 美元为基准）。',
      source: 'Yahoo 行情（盘前价）',
    },
  ],
  calendar: [
    {
      text: '今日 10:00 ET 公布 11 月密歇根大学消费者信心终值（预期 51.5–52.1，前值 51.0）与一年通胀预期（前值 4.3%）。',
      source: '多家财经日历（TheStreet / Forex Factory / ActionForex）',
    },
    {
      text: '美联储理事沃勒今日 08:25 ET 发表讲话，理事库克 12:15 ET 发表讲话。',
      source: 'TradingView（引道琼斯）/ EcoNews 日程',
    },
    {
      text: '今日为月度期权到期日；无标普 500 成分股安排财报，BJ\'s Wholesale Club（BJ）盘前公布财报；自选/持仓股今日无财报。',
      source: 'TheStreet',
    },
    {
      text: '今日 10:00 ET 另公布 10 月各州就业与失业数据。',
      source: 'BLS 官网日程',
    },
  ],
  sentiment: [
    {
      text: 'VIX 上一交易日（11-19）收 28.44（口径：Cboe）。',
      source: 'Cboe 官网历史数据',
    },
    {
      text: 'QQQ 上一交易日（2026-11-19）收 645.04 美元（-2.19%）；低于 50 日线（713.09 美元）约 9.5%，低于 200 日线（683 美元）约 5.6%；已连续 16 个交易日低于 50 日线、连续 5 个交易日低于 200 日线。',
      source: '站内 /api/rhythm（日线复算核对；50 日线经 Nasdaq 官方日线独立复算一致）',
    },
  ],
};

const BATCH_2026_11_23: MorningBriefing = {
  date: '2026-11-23',
  overnight: [
    {
      text: '美股股指期货周一盘前反弹：纳斯达克 100 期货约涨 3.1%，标普 500 期货约涨 2.4%，道指期货约涨 1.65%，上周五标普与道指双双进入回调区间后市场出现逢低买入。',
      source: 'WSJ / 路透（周一盘前快照）',
      url: 'https://www.wsj.com/finance/stocks/stock-futures-rally-as-dust-settles-after-ai-driven-selloff-705ff2c4',
    },
    {
      text: '英伟达盘前涨约 8.5%，特朗普周日在 Truth Social 表示希望公司董事会让黄仁勋复任 CEO；英伟达上周五跌 14.01% 至 125.53 美元。',
      source: 'WSJ / Investopedia',
      url: 'https://www.investopedia.com/5-things-to-know-stock-market-november-23-2026-12274106',
    },
    {
      text: 'CrowdStrike 宣布以约 439 亿美元全股票收购 Zscaler；Zscaler 盘前涨约 17.8%，CrowdStrike 跌逾 8%。',
      source: 'Investopedia / Barron’s',
      url: 'https://www.investopedia.com/5-things-to-know-stock-market-november-23-2026-12274106',
    },
  ],
  premarket: [
    {
      text: 'QQQ 盘前报 630.89 美元，较上周五收盘 608.45 美元涨 3.69%（08:14 ET 快照，盘前报价有延迟）。',
      source: 'Finnhub 盘前报价',
    },
    {
      text: 'AI 股盘前普遍反弹：英伟达涨约 8.5%、美光涨约 7%、Anthropic 涨近 4%，半导体 ETF（SOXX）涨逾 5%。',
      source: 'WSJ / Investopedia（周一盘前快照）',
    },
  ],
  calendar: [
    {
      text: '今日宏观数据（ET）：08:30 芝加哥联储 10 月全国活动指数；09:45 S&P Global 11 月 PMI 初值（制造业/服务业/综合）；16:00 纽约联储主席 Williams 讲话。',
      source: 'WSJ / 经济日历',
      url: 'https://www.wsj.com/livecoverage/stock-market-today-dow-sp-500-nasdaq-11-23-2026/card/inflation-data-market-turbulence-what-to-watch-this-week-DEKUguQS9nSfULtKC8JD',
    },
    {
      text: '今日盘后财报：Hewlett Packard Enterprise、Agilent、Zoom；持仓股今日无财报。本周四感恩节休市、周五提前收市。',
      source: 'WSJ',
    },
  ],
  sentiment: [
    {
      text: 'VIX 上一交易日（11-20）收 35.89（口径：Cboe），较 11-19 的 28.44 上涨约 26.2%，为 2025 年 4 月以来最高收盘。',
      source: 'Cboe 官网历史数据',
      url: 'https://ycharts.com/indicators/vix_volatility_index',
    },
    {
      text: 'QQQ 上一交易日（2026-11-20）收 608.45 美元（-5.67%）；低于 50 日线（710.96 美元）约 14.4%，低于 200 日线（683.06 美元）约 10.9%；已连续 17 个交易日低于 50 日线、连续 6 个交易日低于 200 日线。',
      source: '站内 /api/rhythm（日线复算核对；50/200 日线经 Nasdaq 官方日线独立复算一致）',
    },
  ],
};

const BATCH_2026_12_01: MorningBriefing = {
  date: '2026-12-01',
  overnight: [
    {
      text: '美股周一（11-30）收高：道指涨 0.10% 报 50,823.73 点，标普 500 涨 0.65% 报 7,344.73 点，纳指涨 1.45% 报 24,479.21 点；上周道指涨 5.7%（2022 年 10 月以来最佳一周）、标普涨 5.7%、纳指涨 6.7%，但 11 月全月标普跌 3.1%（连续第三个月下跌）、纳指跌 3.8%。',
      source: 'Kalkine / HeyGoTrade',
      url: 'https://kalkine.com/news/premium/week-ahead-november-30-to-december-4-november-jobs-report-jensen-huangs-senate-testimony-marvell-and-salesforce-earnings-test-the-rebound',
    },
    {
      text: '英伟达盘前涨超 4%：据 Semafor 报道，特朗普总统提出政府入股这家芯片巨头的可能性；黄仁勋今日出席众议院闭门听证，周四在参议院银行委员会公开作证，主题为保护美国 AI 优势与出口管制监督。',
      source: 'Barchart（转引 Semafor）',
      url: 'https://www.barchart.com/story/news/9072911/u-s-futures-climb-as-ai-rebound-continues-jolts-report-and-marvell-earnings-on-tap',
    },
    {
      text: 'Marvell 盘后公布 2027 财年第三季度财报（指引收入约 31.5 亿美元、非 GAAP 每股收益约 1.10 美元），盘前涨超 3%；Okta 同日盘后公布财报。',
      source: 'Barchart / HeyGoTrade',
      url: 'https://www.heygotrade.com/en/news/jensen-huang-testimony-and-marvell-earnings-tonight/',
    },
    {
      text: 'Rubrik 盘前跌近 19%：尽管第三季度业绩超预期（调整后每股收益 0.27 美元、高于预期的 0.08 美元，收入 4.615 亿美元）。',
      source: 'TradingView（转引 Stocktwits）',
      url: 'https://www.tradingview.com/news/stocktwits:ad48c64a0094b:0-stock-futures-tick-higher-after-november-s-choppy-ai-trade-nvda-mrvl-rbrk-nlst-in-focus/',
    },
  ],
  premarket: [
    {
      text: '期货盘前走高（美东约 08:30 快照）：道指期货涨 0.2%、标普 500 期货涨 0.61%、纳指 100 期货涨 0.92%。',
      source: 'IBD / Barchart（盘前快照）',
    },
    {
      text: '持仓股盘前多数上涨（Nasdaq 盘前快照，美东约 08:31；涨跌幅较 11-30 收盘）：BTDR 涨 5.92% 至 3.76 美元，IREN 涨 4.24% 至 15.52 美元，NBIS 涨 3.19% 至 98.37 美元，MU 涨 2.11% 至 705.00 美元，SNDK 涨 0.68% 至 90.44 美元，QQQ 涨 0.63% 至 662.29 美元，GOOGL 跌 0.06% 至 294.99 美元，ANT 跌 2.16% 至 104.15 美元。',
      source: 'Nasdaq 盘前快照',
    },
  ],
  calendar: [
    {
      text: '今日 10:00 ET：10 月 JOLTS 职位空缺与 11 月 ISM 制造业 PMI（预期 55.2，前值 55.5）公布；盘后 Marvell、Okta 公布财报；持仓股今日无财报；本周看点：周五 11 月非农就业报告，下周 12 月 8-9 日 FOMC 会议。',
      source: 'Schwab / BLS 经济日历；站内 /api/earnings',
    },
  ],
  sentiment: [
    {
      text: 'VIX 上一交易日（11-30）收 21.96（口径：Cboe），较 11-27 的 23.81 下跌 7.77%。',
      source: 'Cboe / YCharts / Portfolio Terminal',
      url: 'https://ycharts.com/indicators/vix_volatility_index',
    },
    {
      text: 'QQQ 上一交易日（2026-11-30）收 658.15 美元（+1.10%）；仍低于 50 日线（704.47 美元）与 200 日线（683.98 美元），已连续 22 个交易日低于 50 日线、连续 11 个交易日低于 200 日线。',
      source: 'Nasdaq 日线逐日复算',
    },
    {
      text: '恐惧贪婪指数 29，恐惧（11 月 30 日，CNN 口径；较一周前上升 14 点）。',
      source: 'CNN / WhenDoMarketsOpen',
      url: 'https://www.whendomarketsopen.com/fear-and-greed-index/',
    },
  ],
};

const BATCH_2026_11_30: MorningBriefing = {
  date: '2026-11-30',
  overnight: [
    {
      text: '美股上周五收高：纳指涨 2.31%、标普 500 涨 1.60%、道指涨 1.18%，标普全周涨 5.6%（4 月以来最佳一周）；进入 11 月最后一个交易日，纳指本月跌 5%、标普跌近 4%、道指跌约 2%。',
      source: 'Investopedia / TradingView',
      url: 'https://www.investopedia.com/stock-market-today-dow-jones-s-and-p-500-nasdaq-11302026-12288712',
    },
    {
      text: '存储股领涨：美光盘前涨约 5%，SK 海力士把每日回购翻倍至 70 万股、首尔股价涨 11.4%、美股盘前涨 6%，SanDisk 盘前涨约 7%（KB 证券预计明年 AI 相关存储需求约占全球 DRAM 产能三分之一）。',
      source: 'Investopedia / TradingView',
      url: 'https://www.tradingview.com/news/stocktwits:9b90988ad094b:0-nasdaq-futures-rise-as-tech-stocks-extend-gains-nvda-skhy-mrvl-sndk-in-focus/',
    },
    {
      text: '据《华尔街日报》周日报道，特斯拉与 SpaceX 正商谈全股票合并、可能在年底前宣布；特斯拉盘前涨近 3%，SpaceX 盘前跌约 2%。',
      source: 'Investopedia（转引《华尔街日报》）',
      url: 'https://www.investopedia.com/5-things-to-know-stock-market-november-30-2026-12279377',
    },
    {
      text: '英伟达 GTC 大会今明两天在华盛顿举行；黄仁勋本周将就对华芯片出口管制出席国会听证。',
      source: 'TradingView / Investopedia',
      url: 'https://www.tradingview.com/news/tradingview:cb459cbf4094b:0-es-s-p-500-futures-rise-after-5-6-weekly-rally-as-ai-stocks-regain-ground/',
    },
  ],
  premarket: [
    {
      text: '期货盘前走高（美东约 08:47 快照）：标普 500 期货涨 0.33%、纳指 100 期货涨 0.71%、道指期货涨 0.11%。',
      source: 'Yahoo Finance（期货盘前快照）',
    },
    {
      text: '持仓股盘前全线上涨（站内 Nasdaq 管线，美东约 08:43 快照；涨跌幅较 11-25 收盘，因周五日线尚未发布）：ANT 涨 16.92% 至 96.80 美元，MU 涨 11.84% 至 672.42 美元，IREN 涨 5.91% 至 13.61 美元，NBIS 涨 5.25% 至 89.45 美元，QQQ 涨 3.15% 至 653.88 美元，SPCX 涨 2.31% 至 130.38 美元，GOOGL 涨 2.06% 至 278.72 美元，BTDR 涨 1.97% 至 3.11 美元。',
      source: '站内 /api/rhythm（盘前快照）',
    },
  ],
  calendar: [
    {
      text: '今日美国无重磅宏观数据：芝加哥 PMI 11 月（09:45 ET，前值 55.3）与达拉斯联储制造业指数 11 月（10:30 ET，前值 13.4）将公布；持仓股今日无财报；本周看点：周二 ISM 制造业 PMI 与 JOLTS 职位空缺，周五 11 月非农就业报告，下一次 FOMC 会议 12 月 9 日。',
      source: 'Morningstar / Dow Jones 经济日历；站内 /api/earnings',
    },
  ],
  sentiment: [
    {
      text: 'VIX 上一交易日（11-25）收 28.29（口径：Cboe），较 11-24 的 26.36 上涨 7.32%；站内口径仍为 11-25（周五 VIX 日线尚未发布）；Cboe VIX 期货盘前跌约 9.5%。',
      source: 'Cboe / Barron’s 盘前板',
      url: 'https://www.barrons.com/articles/s-p-500-futures-rise-in-premarket-trading-dolby-laboratories-applied-indl-techs-lead-000144e8',
    },
    {
      text: 'QQQ 上一交易日（2026-11-25）收 633.93 美元（-0.65%）；仍低于 50 日线（707.05 美元）与 200 日线（683.50 美元），已连续 20 个交易日低于 50 日线、连续 9 个交易日低于 200 日线；周五日线尚未发布，11-25 为最近已发布日线。',
      source: 'Nasdaq 日线逐日复算 / 站内 /api/rhythm',
    },
    {
      text: '恐惧贪婪指数 30，恐惧（11 月 30 日，站内口径）。',
      source: '站内 /api/macro',
    },
  ],
};

const BATCH_2026_11_27: MorningBriefing = {
  date: '2026-11-27',
  overnight: [
    {
      text: '美股期货周五盘前大涨：纳指 100 期货涨约 2.9%、标普 500 期货涨约 2.0%、道指期货涨约 1.3%，英伟达盘前涨 4.7%、AMD 涨 7%，AI 股反弹。',
      source: '路透社（盘前快照）',
      url: 'https://www.reuters.com/business/wall-st-futures-surge-investors-return-holiday-2026-11-27/',
    },
    {
      text: '中国股市大涨：蓝筹股涨 4.2%，国务院重申支持资本市场；科创 50 涨 13.8%、恒生科技涨 6.3%，日经 225 涨 2.1%。',
      source: '路透社',
      url: 'https://www.lapost.com/content/shares-find-footing-after-bruising-month-dollar-set-for-third-monthly-gain',
    },
    {
      text: '英伟达通知制造伙伴暂停向马来西亚、新加坡、泰国和印尼发运含其芯片的服务器，出口管制压力再起。',
      source: 'TradingView',
      url: 'https://www.tradingview.com/news/tradingview:19ef9749f094b:0-nq-nasdaq-futures-jump-1-as-wall-street-returns-from-thanksgiving/',
    },
  ],
  premarket: [
    {
      text: '盘前期货走高（美东 06:42 快照）：道指期货涨 1.29%、标普 500 期货涨 1.64%、纳指 100 期货涨 2.23%。',
      source: '路透 / Kitco（盘前快照）',
      url: 'https://www.kitco.com/news/off-the-wire/2026-11-27/nasdaq-futures-surge-investors-pile-back-battered-ai-stocks',
    },
    {
      text: 'QQQ 盘前约 647.92 美元（+2.21%，美东 08:31）；持仓股盘前全线上涨（站内 Nasdaq 管线，美东约 08:35 快照）：IREN 涨约 6.9% 至 13.74 美元，NBIS 涨约 6.8% 至 90.79 美元，BTDR 涨约 5.9% 至 3.23 美元，MU 涨约 5.8% 至 636.29 美元，ANT 涨约 3.2% 至 85.42 美元，PLTR 涨约 3.1% 至 168.70 美元，GOOGL 涨约 2.6% 至 280.17 美元。',
      source: '站内 /api/rhythm（盘前快照）',
    },
  ],
  calendar: [
    {
      text: '今日无重要宏观数据公布，持仓股今日无财报；美股提前收市，13:00 ET；下一次 FOMC 会议 12 月 9 日。',
      source: 'Squawkflow 盘前板 / 站内 /api/earnings',
    },
  ],
  sentiment: [
    {
      text: 'VIX 上一交易日（11-25）收 28.29（口径：Cboe），较 11-24 的 26.36 上涨 7.32%；周五盘前指示值约 25。',
      source: 'Cboe / 多家行情源',
      url: 'https://ycharts.com/indicators/vix_volatility_index',
    },
    {
      text: 'QQQ 上一交易日（2026-11-25）收 633.93 美元（-0.65%）；仍低于 50 日线（707.05 美元）与 200 日线（683.50 美元），已连续 20 个交易日低于 50 日线、连续 9 个交易日低于 200 日线。',
      source: '站内 /api/rhythm（Finnhub 复核一致）',
    },
    {
      text: '恐惧贪婪指数 20.4，极度恐惧（11 月 27 日，站内口径）。',
      source: '站内 /api/macro',
    },
  ],
};

const BATCH_2026_11_26: MorningBriefing = {
  date: '2026-11-26',
  overnight: [
    {
      text: '道指 11 月 25 日盘中一度跌超 1100 点，收盘反涨 0.33% 至 50,182.95 点（Barron\'s：2022 年以来最大盘中低点反转）；标普 500 跌 0.25% 至 7,182.78 点，纳指跌 0.62% 至 23,585.80 点。',
      source: "Barron's / 美联社",
      url: 'https://thetickertribune.com/',
    },
    {
      text: '10 月核心 PCE 偏热，美联储褐皮书提示通胀压力持续。',
      source: '美联社',
      url: 'https://stocktwits.com/news-articles/markets/equity/s-and-p-500-nasdaq-end-lower-but-dow-rebounds-as-traders-rotate-out-of-ai-nvda-spcx-panw-in-focus/cNbx21AR9mC',
    },
    {
      text: 'AI 芯片股领跌：英伟达跌 3.91%（盘中一度跌近 9%），美光跌 4.53%。',
      source: '美联社',
      url: 'https://thetickertribune.com/',
    },
  ],
  premarket: [
    {
      text: '今日感恩节休市，无盘前交易；周五 11 月 27 日 13:00 ET 提前收市。',
      source: '纽交所节假日安排',
    },
  ],
  calendar: [
    {
      text: '今日无重要宏观数据公布（感恩节休市）；持仓股今日无财报。',
      source: '经济日历',
    },
  ],
  sentiment: [
    {
      text: 'VIX 上一交易日（11-25）收 28.29（口径：Cboe），较 11-24 的 26.36 上涨 7.32%。',
      source: 'Cboe / YCharts',
      url: 'https://ycharts.com/indicators/vix_volatility_index',
    },
    {
      text: 'QQQ 上一交易日（2026-11-25）收 633.93 美元（-0.65%）；仍低于 50 日线（707.05 美元）与 200 日线（683.50 美元），已连续 20 个交易日低于 50 日线、连续 9 个交易日低于 200 日线。',
      source: '站内 /api/rhythm（Finnhub 复核一致）',
    },
    {
      text: '恐惧贪婪指数 15，极度恐惧（11 月 26 日，站内口径）。',
      source: '站内 /api/macro',
    },
  ],
};

const BATCH_2026_11_25: MorningBriefing = {
  date: '2026-11-25',
  overnight: [
    {
      text: '道指周二首次收上 50,000 点（+0.85% 至 50,018.70 点），纳指跌 1.48% 至 23,733.54 点，标普 500 跌 0.50% 至 7,201.09 点。',
      source: 'JournalArta / Zacks',
      url: 'https://journalarta.com/en/2026/11/25/stock-market-today-dow-tops-50000-while-chip-selloff-drags-nasdaq-down-1-48/',
    },
    {
      text: '英伟达周二跌 5.9%，盘前再跌约 5%；美光周二跌 11%（法巴下调评级至中性、目标价由 1,700 美元砍至 775 美元），盘前再跌约 6%。',
      source: 'Zacks / 路透 / TradingView',
      url: 'https://www.tradingview.com/news/stocktwits:93140fcda094b:0-mu-skhy-sndk-stocks-in-focus-after-trendforce-lowers-dram-pricing-forecast/',
    },
    {
      text: '美国拟对中国、欧盟及另外 14 个经济体加征新关税的消息打压盘前情绪，亚洲芯片股隔夜大跌（韩国综合指数跌 6.2%、SK 海力士跌 11.1%）。',
      source: '路透',
      url: 'https://www.reuters.com/business/nasdaq-futures-slide-over-2-fresh-us-tariff-concerns-inflation-data-focus-2026-11-25/',
    },
  ],
  premarket: [
    {
      text: '盘前期货走低（美东约 08:30 快照）：道指期货跌约 1.4%（约 675 点），标普 500 期货跌约 1.9%，纳指 100 期货跌约 2.9%；QQQ 盘前跌约 3%。',
      source: 'IBD（盘前快照）',
      url: 'https://www.investors.com/market-trend/stock-market-today/dow-jones-sp500-nasdaq-fed-inflation-data-nvidia-anthropic/',
    },
    {
      text: '持仓股盘前全线下跌（站内 Nasdaq 管线，美东 08:34 快照）：MU 跌约 7.3% 至 584 美元，IREN 跌约 7.0% 至 12.05 美元，NBIS 跌约 6.9% 至 81.27 美元，PLTR 跌约 4.7% 至 153.54 美元，GOOGL 跌约 4.5% 至 266.50 美元，ANT 跌约 4.3% 至 78.43 美元。',
      source: '站内 /api/rhythm（盘前快照）',
    },
  ],
  calendar: [
    {
      text: '今日宏观数据（ET）：08:30 10 月 PCE（预期同比 +3.8%，前值 +3.6%；核心 PCE 预期同比 +3.2%）、Q3 GDP 二次估值（预期 3.4%–3.5%）、初请失业金与耐用品订单同分钟公布；本周四感恩节休市、周五 13:00 ET 提前收市。',
      source: 'BEA / Econoday / WSJ',
      url: 'https://www.wsj.com/livecoverage/stock-market-today-dow-sp-500-nasdaq-11-25-2026/card/inflation-data-holiday-hours-what-to-watch-the-rest-of-the-week-OCog4wRqEWxm9EZX3X35',
    },
    {
      text: '今日财报：Deere 与理想汽车盘前公布；Dell 与 Workday 昨盘后公布财报后盘前走低；持仓股今日无财报。',
      source: '经济日历',
    },
  ],
  sentiment: [
    {
      text: 'VIX 上一交易日（11-24）收 26.36（口径：Cboe），较 11-23 的 26.62 下跌 0.98%，仍高于 25。',
      source: 'Cboe / YCharts',
      url: 'https://ycharts.com/indicators/vix_volatility_index',
    },
    {
      text: 'QQQ 上一交易日（2026-11-24）收 638.10 美元（-1.99%）；仍低于 50 日线（708.47 美元）与 200 日线（683.39 美元），已连续 19 个交易日低于 50 日线、连续 8 个交易日低于 200 日线。',
      source: '站内 /api/rhythm（盘前报价反推复核一致）',
    },
  ],
};

const BATCH_2026_11_24: MorningBriefing = {
  date: '2026-11-24',
  overnight: [
    {
      text: '英伟达董事会 11 月 23 日宣布黄仁勋复任 CEO、即日生效，NVDA 当日收 165.05 美元（+31.48%），创 2003 年以来最佳单日。',
      source: '路透 / CNN / Le Monde',
      url: 'https://www.reuters.com/business/view-nvidia-reinstates-jensen-huang-ceo-igniting-tech-surge-2026-11-23/',
    },
    {
      text: '美股周一全线大涨：标普 500 涨 4.73% 至 7,237.17 点，纳指涨 6.51% 至 24,089.56 点，道指涨 3.01% 至 49,595.31 点，结束七连跌。',
      source: 'Investopedia / TradingView',
      url: 'https://www.tradingview.com/news/benzinga:dd91dcc50094b:0-stock-market-today-dow-s-p-500-futures-fall-after-scott-bessent-unveils-fresh-iran-sanctions-hormuz-warnings-hpe-smtc-dell-in-focus/',
    },
    {
      text: '特朗普在 Truth Social 欢迎董事会复任黄仁勋的决定，称这是正确恰当的决定。',
      source: 'CNN / 路透',
      url: 'https://www.cnn.com/2026/11/23/tech/nvidia-reinstates-jensen-huang-ceo?cid=external-feeds_iluminar_meta',
    },
  ],
  premarket: [
    {
      text: '盘前期货回落（美东 05:26 快照）：道指期货跌 71 点（-0.14%），标普 500 期货跌 33.5 点（-0.46%），纳指 100 期货跌 298 点（-1.11%）。',
      source: '路透（盘前快照）',
      url: 'https://www.reuters.com/business/wall-st-futures-dip-chip-stocks-cool-after-nvidia-fueled-rally-2026-11-24/',
    },
    {
      text: '英伟达盘前跌约 3.8%，回吐周一部分涨幅；QQQ 盘前跌约 0.97% 至 644.69 美元。',
      source: 'Morningstar / TradingView（盘前快照）',
      url: 'https://www.morningstar.com/news/dow-jones/202611241684/nasdaq-futures-fall-as-questions-linger-over-ai-trade',
    },
  ],
  calendar: [
    {
      text: '今日宏观数据（ET）：09:00 9 月 Case-Shiller 房价指数与 FHFA 房价指数；10:00 11 月咨商会消费者信心指数（预期约 92.1，前值 91.7）与里士满联储制造业指数；13:00 700 亿美元 5 年期国债拍卖。',
      source: 'TheStreet / TreasuryDirect',
      url: 'https://pro.thestreet.com/stock-market-today/2026-11-24',
    },
    {
      text: '今日财报：Analog Devices 盘前，Dell 与 Workday 盘后；持仓股今日无财报；本周四感恩节休市、周五 13:00 ET 提前收市。',
      source: '经济日历',
    },
  ],
  sentiment: [
    {
      text: 'VIX 上一交易日（11-23）收 26.62（口径：Cboe），较 11-20 的 35.89 下跌 25.83%，仍高于 25。',
      source: 'Cboe / YCharts',
      url: 'https://ycharts.com/indicators/vix_volatility_index',
    },
    {
      text: 'QQQ 上一交易日（2026-11-23）收 651.03 美元（+7.00%）；仍低于 50 日线（709.79 美元）与 200 日线（683.27 美元），已连续 18 个交易日低于 50 日线、连续 7 个交易日低于 200 日线。',
      source: '站内 /api/rhythm（收盘价经 stockanalysis 独立复算一致）',
    },
  ],
};

const BATCH_2026_12_02: MorningBriefing = {
  date: '2026-12-02',
  overnight: [
    {
      text: '美股周二（12-01）收高：道指涨 0.22% 报 50,935.33 点，标普 500 涨 0.81% 报 7,404.20 点，纳指涨 1.31% 报 24,800.05 点，芯片股领涨。',
      source: 'eOption / StockMarketWatch 收盘复盘',
      url: 'https://www.eoption.com/market-review-december-01-2026/',
    },
    {
      text: '沃伦·巴菲特周二逝世，享年 96 岁；伯克希尔哈撒韦盘前跌约 1%。',
      source: 'Investopedia / Morningstar（Dow Jones）',
      url: 'https://www.investopedia.com/5-things-to-know-stock-market-december-02-2026-12291484',
    },
    {
      text: 'Marvell 周二盘后公布财报，收入符合预期、利润超预期并上调 2028 财年收入指引，盘前跌约 7%，市场关注其待完成的 Lumentum 收购。',
      source: 'Reuters / Investopedia',
      url: 'https://947thebeast.com/2026/12/02/nasdaq-futures-slip-as-ai-rebound-loses-momentum/',
    },
    {
      text: '英伟达盘前跌约 1.7%（此前三个交易日累计涨约 5%）：黄仁勋周二出席众议院闭门听证，总法律顾问今日继续作证，黄仁勋周四在参议院银行委员会公开作证。',
      source: 'Reuters / Investopedia',
    },
    {
      text: '油价继续走高：霍尔木兹海峡航运遇袭推升供应担忧，Brent 盘前涨约 1.3% 至约 96 美元，WTI 涨约 1.5% 至约 87.7 美元。',
      source: 'Investopedia / Morningstar（Dow Jones）',
    },
  ],
  premarket: [
    {
      text: '期货盘前涨跌不一（美东 07:13 快照）：道指期货涨 0.42%，标普 500 期货跌 0.04%，纳指 100 期货跌 0.71%。',
      source: 'Reuters（盘前快照）',
    },
    {
      text: 'AI 与芯片股盘前普遍走弱：新云厂商 CoreWeave、Nebius、IREN 跌 3.5%–4.4%，MU、AMD、SNDK 亦走低，半导体 ETF 跌 2.9%，ANT 盘前下跌。',
      source: 'Reuters / Investopedia',
    },
  ],
  calendar: [
    {
      text: '今日盘前公布 ADP 私人就业数据，EIA 公布每周石油库存；盘后 Salesforce、Snowflake 公布财报；持仓股今日无财报；本周看点：周五 11 月非农就业报告，下周 12 月 8-9 日 FOMC 会议，市场已完全计入加息 25 个基点，50 个基点概率升至 10%。',
      source: 'Morningstar（Dow Jones）/ Reuters',
    },
  ],
  sentiment: [
    {
      text: 'VIX 上一交易日（12-01）收 19.26（口径：Cboe），较 11-30 的 21.96 下跌 12.30%，回到 20 以下。',
      source: 'Cboe 日线历史',
      url: 'https://wallstreetconservative.com/article/vix-explained',
    },
    {
      text: 'QQQ 上一交易日（2026-12-01）收 670.01 美元（+1.80%）；仍低于 50 日线（703.04 美元）与 200 日线（684.32 美元），已连续 23 个交易日低于 50 日线、连续 12 个交易日低于 200 日线。',
      source: '站内生产 API / Nasdaq 日线逐日复算',
    },
  ],
};

const BATCH_2026_12_03: MorningBriefing = {
  date: '2026-12-03',
  overnight: [
    {
      text: '美股周三（12-02）涨跌不一：道指涨 0.63% 报 51,257.32 点，标普 500 跌 0.04% 报 7,401.26 点，纳指跌 0.45% 报 24,689.01 点，罗素 2000 涨 0.55%。',
      source: 'StockMarketWatch 收盘复盘',
      url: 'https://stockmarketwatch.com/digest/2026-12-02',
    },
    {
      text: 'ADP 私人就业新增 7.6 万，略低于预期；盘后 Snowflake 涨 7.3%，Salesforce 跌 10.9%。',
      source: 'Longbridge Dolphin Daily',
      url: 'https://longbridge.com/en/dolphin/post/45513010',
    },
    {
      text: '美国 10 年期国债收益率在 5.07% 附近，Brent 原油涨约 1% 至约 95.75 美元，波斯湾油轮再遇袭推升供应担忧。',
      source: 'ChainCatcher / Bloomberg',
      url: 'https://www.chaincatcher.com/article/2309751',
    },
  ],
  premarket: [
    {
      text: '期货盘前走低：标普 500 期货跌 0.63%，纳指 100 期货跌 0.49%。',
      source: 'Barchart 盘前快照',
      url: 'https://www.barchart.com/story/news/9116063/u-s-stock-futures-slip-as-bitcoin-plunge-sours-sentiment-huang-testimony-in-focus',
    },
    {
      text: '英伟达盘前跌超 2%，芯片与 AI 基础设施股普遍走弱，ADI、WDC 昨日跌超 4%。',
      source: 'Barchart / ChainCatcher',
    },
  ],
  calendar: [
    {
      text: '黄仁勋今日美东 10:00 在参议院银行委员会公开作证（芯片出口管制）；今日公布初请失业金与 ISM 服务业 PMI；周五公布 11 月非农就业报告。',
      source: 'USA Today / Barchart',
      url: 'https://www.usatoday.com/story/news/politics/2026/12/03/jensen-huang-nvidia-senate-hearing-appearance-updates--live/93015935007/',
    },
  ],
  sentiment: [
    {
      text: 'VIX 上一交易日（12-02）收 18.38（口径：Cboe），较 12-01 的 19.26 下跌 4.57%。',
      source: 'Cboe 日线历史',
      url: 'https://portfolio-terminal.com/markets/vix',
    },
    {
      text: 'QQQ 上一交易日（2026-12-02）收 666.26 美元（-0.56%）；仍低于 50 日线（701.41 美元）与 200 日线（684.64 美元），已连续 24 个交易日低于 50 日线、连续 13 个交易日低于 200 日线。',
      source: '站内生产 API / Nasdaq 日线',
    },
  ],
};

const BATCH_2026_12_04: MorningBriefing = {
  date: '2026-12-04',
  overnight: [
    {
      text: '美股周四（12-03）涨跌不一：道指跌 0.20% 报 51,156.87 点，结束七连涨；标普 500 涨 0.06% 报 7,405.98 点，纳指涨 0.34% 报 24,773.02 点，罗素 2000 跌 0.09%。',
      source: 'StockMarketWatch 收盘复盘',
      url: 'https://stockmarketwatch.com/digest/2026-12-03',
    },
    {
      text: '网络安全股大涨（NSA 等机构警告 AI 发现可能威胁现行加密），软件股走弱；英伟达在国会就 AI 芯片对华出口接受质询。',
      source: 'Motley Fool 收盘复盘',
      url: 'http://www.fool.com/coverage/stock-market-today/2026/12/03/stock-market-today-dec-3-cybersecurity-stocks-soar-as-nvidia-faces-congress-and-the-dow-slips/',
    },
    {
      text: '周四初请失业金 18.1 万，ISM 服务业 PMI 55.8，均强于预期。',
      source: 'StockMarketWatch 收盘复盘',
      url: 'https://stockmarketwatch.com/digest/2026-12-03',
    },
  ],
  premarket: [
    {
      text: '期货盘前走低：道指期货跌约 0.51%，纳指 100 期货跌约 2.34%，《华尔街日报》报道 OpenAI 内部营收未达目标。',
      source: 'FinanceFeeds / Yahoo Finance',
      url: 'https://financefeeds.com/dow-jones-51157-friday-futures-slip-openai-report-before-jobs-report-bull-51770-bear-50183/',
    },
  ],
  calendar: [
    {
      text: '今日美东 8:30 公布 11 月非农就业报告，市场预期新增约 8.6 万–9.0 万（10 月为 16.5 万），失业率预期维持 4.1%；下周 FOMC 会议。',
      source: 'Reuters / WSJ',
      url: 'https://985theriver.com/2026/12/04/slower-pace-of-us-job-growth-anticipated-in-november-after-octobers-surge/',
    },
  ],
  sentiment: [
    {
      text: 'VIX 上一交易日（12-03）收 18.46，涨 0.44%。',
      source: 'StockMarketWatch 收盘复盘',
      url: 'https://stockmarketwatch.com/digest/2026-12-03',
    },
    {
      text: 'QQQ 上一交易日（2026-12-03）收 672.16 美元（+0.89%）；仍低于 50 日线（700.03 美元）与 200 日线（684.97 美元）。',
      source: '站内生产 API / Nasdaq 日线',
    },
  ],
};

const BATCH_2026_12_05: MorningBriefing = {
  date: '2026-12-05',
  overnight: [
    {
      text: '美股周五（12-04）大跌：道指跌 0.77% 报 50,760.79 点，标普 500 跌 1.47% 报 7,297.07 点，纳指跌 2.37% 报 24,186.78 点，罗素 2000 跌 0.21%。',
      source: 'StockMarketWatch 收盘复盘',
      url: 'https://stockmarketwatch.com/digest/2026-12-04',
    },
    {
      text: '11 月非农就业意外减少 6,000 人（预期新增约 8.6 万–9.0 万），9–10 月合计下修 7.8 万；失业率降至 4.0%。',
      source: 'BLS / Reuters',
      url: 'https://www.dimsumdaily.hk/dow-drops-nearly-400-points-and-nasdaq-loses-over-2-as-nvidia-leads-artificial-intelligence-sell-off/',
    },
    {
      text: 'AI 股再遭抛售，英伟达跌约 8%；《华尔街日报》报道 OpenAI 营收低于内部目标约 20%。',
      source: 'TradingView / Sina Finance',
      url: 'https://www.tradingview.com/news/binance_news:98287bc74094b:0-us-market-close-dow-falls-nearly-400-points-nasdaq-tumbles-over-2-nvidia-drops-more-than-7-as-anthropic-bucks-trend-higher/',
    },
  ],
  premarket: [
    {
      text: '周六休市，无盘前期货。',
      source: '市场日历',
    },
  ],
  calendar: [
    {
      text: '下周三（12-09）FOMC 利率决议，周四（12-10）11 月 CPI；周三盘后博通、Adobe 财报。',
      source: 'Calculated Degens 周五复盘',
      url: 'https://calculateddegens.com/journal/2026-12-04-final-hour/',
    },
  ],
  sentiment: [
    {
      text: 'VIX 周五（12-04）收 21.67，涨 17.39%。',
      source: 'StockMarketWatch 收盘复盘',
      url: 'https://stockmarketwatch.com/digest/2026-12-04',
    },
    {
      text: 'QQQ 周五（2026-12-04）收 654.41 美元（-2.64%）；低于 50 日线（698.30 美元）与 200 日线（685.23 美元）。',
      source: '站内生产 API / Nasdaq 日线',
    },
  ],
};

const BATCH_2026_12_06: MorningBriefing = {
  date: '2026-12-06',
  overnight: [
    {
      text: '周日休市；上周五（12-04）美股大跌：道指跌 0.77% 报 50,760.79 点，标普 500 跌 1.47% 报 7,297.07 点，纳指跌 2.37% 报 24,186.78 点。',
      source: 'StockMarketWatch 收盘复盘',
      url: 'https://stockmarketwatch.com/digest/2026-12-04',
    },
    {
      text: '11 月非农就业意外减少 6,000 人（预期新增约 8.6 万–9.0 万），失业率降至 4.0%；AI 股同日再遭抛售，英伟达跌约 8%。',
      source: 'BLS / Reuters / TradingView',
      url: 'https://www.dimsumdaily.hk/dow-drops-nearly-400-points-and-nasdaq-loses-over-2-as-nvidia-leads-artificial-intelligence-sell-off/',
    },
  ],
  premarket: [
    {
      text: '周日休市，无盘前期货；周一（12-07）正常开市。',
      source: '市场日历',
    },
  ],
  calendar: [
    {
      text: '本周三（12-09）美东 14:00（美中 13:00）FOMC 利率决议并发布经济预测，14:30 主席记者会；现行目标区间 3.75%–4.00%。',
      source: '美联储会议日历',
      url: 'https://wealthypot.com/fed-meeting/',
    },
    {
      text: '本周四（12-10）美东 8:30（美中 7:30）公布 11 月 CPI。',
      source: 'BLS 发布日历',
      url: 'https://www.financecalendar.com/us-cpi-report/',
    },
    {
      text: '本周财报：周三盘后博通、Adobe，周四 Costco。',
      source: 'Seeking Alpha 周前瞻',
      url: 'https://seekingalpha.com/article/4975198-wall-street-week-ahead',
    },
  ],
  sentiment: [
    {
      text: 'VIX 周五（12-04）收 21.67，涨 17.39%。',
      source: 'StockMarketWatch 收盘复盘',
      url: 'https://stockmarketwatch.com/digest/2026-12-04',
    },
    {
      text: 'QQQ 周五（2026-12-04）收 654.41 美元（-2.64%）；低于 50 日线（698.30 美元）与 200 日线（685.23 美元）。',
      source: '站内生产 API / Nasdaq 日线',
    },
  ],
};

const BATCH_2026_12_07: MorningBriefing = {
  date: '2026-12-07',
  overnight: [
    {
      text: '上周五（12-04）美股大跌：道指跌 0.77% 报 50,760.79 点，标普 500 跌 1.47% 报 7,297.07 点，纳指跌 2.37% 报 24,186.78 点；11 月非农就业减少 6,000 人，失业率 4.0%。',
      source: 'StockMarketWatch 收盘复盘 / BLS',
      url: 'https://stockmarketwatch.com/digest/2026-12-04',
    },
    {
      text: '纳斯达克与 NYSE Arca 自周日（12-06）美东 21:00 起实行每周五天、每天 23 小时交易。',
      source: 'Upstox / 交易所公告',
      url: 'https://upstox.com/news/market-news/us-stocks/dow-jones-s-and-p-500-nasdaq-futures-signal-mixed-open-amid-tech-selloff-pressure-tesla-space-x-nvidia-shares-in-focus/article-204607/',
    },
  ],
  premarket: [
    {
      text: '期货盘前（美东 05:25）：道指期货涨 0.24%，标普 500 期货涨 0.02%，纳指 100 期货跌 0.33%。',
      source: 'Reuters',
      url: 'https://srnnews.com/sp-dow-futures-drift-as-investors-reassess-ai-trade-before-fed-meet/',
    },
    {
      text: '英伟达盘前跌超 3%；报道称韩国国家数据中心运营方报告涉及英伟达 AI 处理器驱动漏洞的网络攻击。',
      source: 'Stocktwits / CoinCodex',
      url: 'https://stocktwits.com/news-articles/markets/equity/stock-futures-mixed-as-investors-brace-for-fed-decision-msft-nvda-orcl-sofi-in-focus/cN5WWWKR9MP',
    },
  ],
  calendar: [
    {
      text: '今日美东 15:00（美中 14:00）公布 10 月消费者信贷；本周三（12-09）FOMC 利率决议，周四（12-10）11 月 CPI。',
      source: 'Calculated Degens 周一晨报',
      url: 'https://calculateddegens.com/journal/2026-12-07-morning/',
    },
    {
      text: '今日盘后财报：Toll Brothers 等。',
      source: 'Nexqual 财报日历',
      url: 'https://nexqual.com/earnings/2026-12-07',
    },
  ],
  sentiment: [
    {
      text: 'VIX 上周五（12-04）收 21.67，涨 17.39%（草稿 18.5 为 12-03 旧值，已更正）。',
      source: 'StockMarketWatch 收盘复盘',
      url: 'https://stockmarketwatch.com/digest/2026-12-04',
    },
    {
      text: 'QQQ 上周五（2026-12-04）收 654.41 美元（-2.64%）；低于 50 日线（698.30 美元）与 200 日线（685.23 美元）。',
      source: '站内生产 API / Nasdaq 日线',
    },
  ],
};

const BATCH_2026_12_08: MorningBriefing = {
  date: '2026-12-08',
  overnight: [
    {
      text: '周一（12-07）美股收跌：道指跌 0.67% 报 50,420.61 点，标普 500 跌 1.02% 报 7,222.54 点，纳指跌 1.49% 报 23,826.04 点。',
      source: 'AP / Barchart 收盘报道',
      url: 'https://www.barchart.com/story/news/9164259/nvidia-and-other-ai-stocks-drag-wall-street-lower-as-tesla-tumbles-10',
    },
    {
      text: '特斯拉周一跌 10.36% 至 368.12 美元；公司披露与 SpaceX 的合并谈判已终止，双方未就估值等条款达成一致。',
      source: 'AP / Barchart',
      url: 'https://www.barchart.com/story/news/9164259/nvidia-and-other-ai-stocks-drag-wall-street-lower-as-tesla-tumbles-10',
    },
    {
      text: '英伟达周一跌 5.72% 至 130.87 美元；公司此前披露季度报告将延期提交，并称财务报告内部控制存在重大缺陷。',
      source: 'AP / Barchart',
      url: 'https://www.barchart.com/story/news/9164259/nvidia-and-other-ai-stocks-drag-wall-street-lower-as-tesla-tumbles-10',
    },
  ],
  premarket: [
    {
      text: '期货盘前（美东 05:06）：道指期货涨 0.12%，标普 500 期货涨 0.30%，纳指 100 期货涨 0.44%。',
      source: 'Reuters',
      url: 'https://srnnews.com/wall-st-futures-edge-up-as-ai-firms-recover-fed-in-focus/',
    },
    {
      text: '盘前异动（美东 05:06 前后）：英伟达涨 1.4%，特斯拉跌 1.8%，Toll Brothers 跌 9%。',
      source: 'Reuters',
      url: 'https://srnnews.com/wall-st-futures-edge-up-as-ai-firms-recover-fed-in-focus/',
    },
  ],
  calendar: [
    {
      text: '今日美东 08:30（美中 07:30）公布 10 月贸易帐与三季度非农生产率修正值；美东 13:00（美中 12:00）10 年期国债拍卖。',
      source: 'Schwab Network 日历',
      url: 'https://schwabnetwork.com/articles/us-stock-futures-attempt-to-snap-losing-streak',
    },
    {
      text: 'FOMC 两日会议今日开始，周三（12-09）美东 14:00（美中 13:00）公布利率决议；周四（12-10）公布 11 月 CPI。',
      source: 'Schwab Network',
      url: 'https://schwabnetwork.com/articles/us-stock-futures-attempt-to-snap-losing-streak',
    },
    {
      text: '今日财报：盘前 AutoZone，盘后 Synopsys、Lululemon 等。',
      source: 'Barchart 财报日历',
      url: 'https://www.barchart.com/story/news/9183165/u-s-futures-gain-as-ai-stocks-rebound-fomc-meeting-on-tap',
    },
  ],
  sentiment: [
    {
      text: 'VIX 周一（12-07）收 23.26，涨 7.34%（草稿 18.5 为 12-03 旧值，已更正）。',
      source: 'StockMarketWatch 收盘复盘',
      url: 'https://stockmarketwatch.com/digest/2026-12-07',
    },
    {
      text: 'QQQ 周一（2026-12-07）收 644.16 美元（-1.57%）；低于 50 日线（696.29 美元）与 200 日线（685.40 美元）。',
      source: '站内生产 API / Nasdaq 日线',
    },
  ],
};

const BATCH_2026_12_09: MorningBriefing = {
  date: '2026-12-09',
  overnight: [
    {
      text: '周二（12-08）美股收涨：道指涨 0.63% 报 50,738.80 点，标普 500 涨 0.48% 报 7,257.08 点，纳指涨 0.84% 报 24,026.11 点。',
      source: 'Xinhua / 收盘复盘多源一致',
      url: 'http://chinaview.cn/20261209/644ae0dfbd1b4bfca9d64672ea42c93d/c.html',
    },
    {
      text: '微软周二涨约 4%，英伟达跌 0.77% 为连续第五个交易日下跌；英伟达延期提交的季度报告今日到期。',
      source: 'Motley Fool / Morningstar',
      url: 'https://www.morningstar.com/news/dow-jones/202612092160/stock-futures-slide-with-nvidia-filing-fed-in-focus',
    },
  ],
  premarket: [
    {
      text: '期货盘前（美东 05:17）：道指期货跌 0.45%，标普 500 期货跌 0.61%，纳指 100 期货跌 1.11%。',
      source: 'Reuters',
      url: 'https://wdsm710.com/2026/12/09/us-stock-futures-edge-down-after-recovery-fed-in-focus/',
    },
    {
      text: '盘前异动：英伟达跌约 1%，AMD 跌 2.1%，美光跌 2.6%，博通跌 2%。',
      source: 'Reuters',
      url: 'https://wdsm710.com/2026/12/09/us-stock-futures-edge-down-after-recovery-fed-in-focus/',
    },
  ],
  calendar: [
    {
      text: '今日美东 14:00（美中 13:00）公布 FOMC 利率决议与经济预测，美东 14:30（美中 13:30）主席记者会；CME FedWatch 显示加息 25 个基点的定价概率约 95%。',
      source: 'Schwab Network / CME FedWatch',
      url: 'https://schwabnetwork.com/articles/us-futures-lower-wednesday-before-fomc-rate-decision',
    },
    {
      text: '今日财报：盘前 Chewy、Campbell，盘后博通、Adobe；明日（12-10）美东 08:30 公布 11 月 CPI。',
      source: 'Schwab Network 财报日历',
      url: 'https://schwabnetwork.com/articles/us-futures-lower-wednesday-before-fomc-rate-decision',
    },
  ],
  sentiment: [
    {
      text: 'VIX 周二（12-08）收 21.83，跌 6.15%（草稿 21.7 为 12-04 旧值，已更正）。',
      source: 'StockMarketWatch 收盘复盘',
      url: 'https://stockmarketwatch.com/digest/2026-12-08',
    },
    {
      text: 'QQQ 周二（2026-12-08）收 649.73 美元（+0.86%）；低于 50 日线（694.55 美元）与 200 日线（685.65 美元）。',
      source: '站内生产 API / Nasdaq 日线',
    },
  ],
};

const BATCH_2026_12_10: MorningBriefing = {
  date: '2026-12-10',
  overnight: [
    {
      text: '周三（12-09）FOMC 以 12-0 全票加息 25 个基点，联邦基金利率目标区间升至 4.00%–4.25%，为 2026 年第二次加息；点阵图显示 2027 年再加息两次。',
      source: 'Federal Reserve / Chase',
      url: 'https://www.federalreserve.gov/newsevents/pressreleases/monetary20261209a.htm',
    },
    {
      text: '周三美股基本收平：道指跌 0.01% 报 50,735.17 点，标普 500 涨 0.01% 报 7,258.07 点，纳指涨 0.16% 报 24,063.38 点。',
      source: 'StockMarketWatch 收盘复盘',
      url: 'https://stockmarketwatch.com/digest/2026-12-09',
    },
  ],
  premarket: [
    {
      text: '期货盘前（美东 07:33）：道指期货跌约 0.8%，标普 500 期货跌约 0.6%，纳指 100 期货跌约 0.9%。',
      source: 'Premarket Brief Dec 10',
      url: 'https://www.metatradingclub.com/premarket-brief-dec-10-2026-stocks-slip-november-cpi/',
    },
    {
      text: '盘前异动：博通财报后涨约 1.6%，Adobe 指引低于预期跌约 5.5%。',
      source: 'Premarket Brief Dec 10',
      url: 'https://www.metatradingclub.com/premarket-brief-dec-10-2026-stocks-slip-november-cpi/',
    },
  ],
  calendar: [
    {
      text: '今日美东 08:30（美中 07:30）公布 11 月 CPI，市场预期同比涨 3.7%、核心 CPI 同比涨 2.9%。',
      source: 'FactSet 预期 / Premarket Brief',
      url: 'https://www.metatradingclub.com/premarket-brief-dec-10-2026-stocks-slip-november-cpi/',
    },
    {
      text: '今日财报：盘前 Ciena、Birkenstock，盘后 Costco、RH、Planet Labs。',
      source: 'Freedom Broker 晨报',
      url: 'http://en.oninvest.com/article/morning-in-new-york-inflation-will-put-the-fed-s-hawkish-stance-to-the-test',
    },
  ],
  sentiment: [
    {
      text: 'VIX 周三（12-09）收 20.73，跌 5.04%（草稿 23.3 为 12-07 旧值，已更正）。',
      source: 'StockMarketWatch 收盘复盘',
      url: 'https://stockmarketwatch.com/digest/2026-12-09',
    },
    {
      text: 'QQQ 周三（2026-12-09）收 653.69 美元（+0.61%）；低于 50 日线（692.87 美元）与 200 日线（685.88 美元）。',
      source: '站内生产 API / Nasdaq 日线',
    },
  ],
};

const BATCH_2026_12_11: MorningBriefing = {
  date: '2026-12-11',
  overnight: [
    {
      text: '周四（12-10）美股大跌：道指跌 3.13% 报 49,148.59 点，标普 500 跌 2.91% 报 7,046.57 点，纳指跌 3.03% 报 23,334.34 点。',
      source: '收盘复盘（多源一致）',
      url: 'https://portfolio-terminal.com/markets/stock-market-close/december-10-2026',
    },
    {
      text: '11 月 CPI 环比跌 0.1%、同比涨 3.7%，核心 CPI 同比涨 2.9%，均与市场预期一致。',
      source: 'BLS / WSJ',
      url: 'https://www.wsj.com/economy/cpi-inflation-report-november-2026-6e5b4cf9',
    },
  ],
  premarket: [
    {
      text: '期货盘前（美东 07:34）：道指期货涨约 0.1%，标普 500 期货涨约 0.1%，纳指 100 期货涨约 0.3%。',
      source: 'Premarket Brief Dec 11',
      url: 'https://www.metatradingclub.com/premarket-brief-dec-11-2026-futures-steady-oil-sinks/',
    },
    {
      text: '盘前异动（美东约 07:45）：GameStop 跌约 15%，Planet Labs 跌约 13.6%，RH 跌约 9.7%，美光涨约 2.4%。',
      source: 'Premarket Brief Dec 11',
      url: 'https://www.metatradingclub.com/premarket-brief-dec-11-2026-futures-steady-oil-sinks/',
    },
  ],
  calendar: [
    {
      text: '今日无重要美国宏观数据公布。',
      source: 'Premarket Brief Dec 11',
      url: 'https://www.metatradingclub.com/premarket-brief-dec-11-2026-futures-steady-oil-sinks/',
    },
    {
      text: '今日四位美联储官员讲话：美东 09:40（美中 08:40）Goolsbee 与 Barkin，美东 14:00（美中 13:00）Waller 与 Cook。',
      source: 'Premarket Brief Dec 11',
      url: 'https://www.metatradingclub.com/premarket-brief-dec-11-2026-futures-steady-oil-sinks/',
    },
  ],
  sentiment: [
    {
      text: 'VIX 周四（12-10）收 26.23，涨 26.53%。',
      source: '收盘复盘（多源一致）',
      url: 'https://portfolio-terminal.com/markets/stock-market-close/december-10-2026',
    },
    {
      text: 'QQQ 周四（2026-12-10）收 632.60 美元（-3.23%）；低于 50 日线（690.73 美元）与 200 日线（685.95 美元）。',
      source: '站内生产 API / Nasdaq 日线',
    },
  ],
};


const BATCH_2026_12_14: MorningBriefing = {
  date: '2026-12-14',
  overnight: [
    {
      text: '亚洲股市周一上涨，日经 225 涨 1.94% 收 58,683.56 点。',
      source: 'CNBC / Saxo Morning Brew',
      url: 'https://www.home.saxo/en-ch/content/articles/morning-brew/morning-brew-december-14-2026-14122026',
    },
    {
      text: '美联储上周三加息 25 个基点至 4.00%–4.25%，点阵图指向 2027 年再加息两次。',
      source: 'Dow Jones / Barchart',
      url: 'https://www.barchart.com/story/news/9270472/u-s-stock-futures-gain-at-start-of-event-packed-week',
    },
    {
      text: '本周英国央行、欧洲央行（周四）与日本央行（周五）均有利率决议。',
      source: 'Dow Jones Newswires',
      url: 'https://www.morningstar.com/news/dow-jones/202612141226/us-futures-rise-ahead-of-busy-week-for-central-bank-rate-decisions',
    },
  ],
  premarket: [
    {
      text: '盘前期货小涨：标普 500 期货约 +0.2% 至 +0.6%、纳指 100 期货约 +0.1% 至 +0.5%（各源时点不同）。',
      source: 'Reuters / CNBC / Barchart 盘前',
      url: 'https://www.barchart.com/story/news/9270472/u-s-stock-futures-gain-at-start-of-event-packed-week',
    },
    {
      text: 'Oracle 盘前涨约 2.7%，今日盘后公布财报。',
      source: 'Dow Jones Newswires',
      url: 'https://www.morningstar.com/news/dow-jones/202612141226/us-futures-rise-ahead-of-busy-week-for-central-bank-rate-decisions',
    },
  ],
  calendar: [
    {
      text: '今日无重要美国宏观数据公布；11 月 PPI 明日（周二）美东 08:30 公布。',
      source: 'Barchart / Dow Jones',
      url: 'https://www.barchart.com/story/news/9270472/u-s-stock-futures-gain-at-start-of-event-packed-week',
    },
    {
      text: '今日财报：Oracle 盘后公布。',
      source: 'Barchart Earnings Spotlight',
      url: 'https://www.barchart.com/story/news/9270472/u-s-stock-futures-gain-at-start-of-event-packed-week',
    },
  ],
  sentiment: [
    {
      text: 'QQQ 上一交易日（2026-12-11）收 640.57 美元（+1.26%）；低于 50 日线（688.7 美元）与 200 日线（686.11 美元）。',
      source: '站内生产 API / Nasdaq 日线',
    },
    {
      text: 'VIX 最近可得收盘 26.2（Cboe，数据日期 2026-12-10）。',
      source: '站内生产 API / Cboe',
    },
  ],
};


const BATCH_2026_12_15: MorningBriefing = {
  date: '2026-12-15',
  overnight: [
    { text: '周一美股收跌：标普 500 跌约 1.2% 收 6,984.58 点，纳指跌约 1.2%，道指跌约 1.0%。', source: 'AP 收盘复盘（多源一致）', url: 'https://ptmtrading.io/fundamentals/2026-12-15-oracle-lifts-futures-05-after-mondays-1-slide' },
    { text: 'Oracle 盘后公布财报：营收 221 亿美元同比增 38%，云营收增 80% 至 143 亿美元，调整后 EPS 2.04 美元，高于预期 1.89 美元。', source: 'TipRanks / Oracle 财报', url: 'https://www.tipranks.com/news/oracle-earnings-lift-u-s-stock-futures-ahead-of-november-ppi-report' },
  ],
  premarket: [
    { text: '盘前期货反弹：标普 500 期货约 +0.5% 至 +0.8%、纳指 100 期货约 +0.6% 至 +1.0%（各源时点不同）。', source: 'Reuters / Yahoo 盘前', url: 'https://www.metatradingclub.com/premarket-brief-dec-15-2026-oracle-earnings-lift-futures-ppi/' },
    { text: 'Oracle 盘前涨约 1.4% 至 4.3%（各源时点不同）。', source: 'Yahoo / Nasdaq 盘前报价', url: 'https://www.metatradingclub.com/premarket-brief-dec-15-2026-oracle-earnings-lift-futures-ppi/' },
  ],
  calendar: [
    { text: '今日美东 08:30 公布 11 月 PPI，市场预期环比 -0.2%、核心环比 +0.2%。', source: 'TD Economics / Bloomberg 预期', url: 'https://www.metatradingclub.com/premarket-brief-dec-15-2026-oracle-earnings-lift-futures-ppi/' },
  ],
  sentiment: [
    { text: 'QQQ 周一（2026-12-14）收 631.80 美元（-1.37%）。', source: '站内生产 API / Nasdaq 日线' },
    { text: 'VIX 最近可得收盘 26.2（Cboe，数据日期 2026-12-10）；盘前期货源报 VIX 约 23.6–24.0。', source: '站内生产 API / 盘前源', url: 'https://premarketdaily.com/2026/12/15/oracle-cloud-surge-lifts-futures-as-ppi-test-looms-at-830/' },
  ],
};


const BATCH_2026_12_16: MorningBriefing = {
  date: '2026-12-16',
  overnight: [
    { text: '周二美股收跌：标普 500 跌 1.30% 收 6,893.46 点，道指跌约 786 点（-1.62%）。', source: '收盘复盘（多源一致）', url: 'https://askmelon.com/premarket-research/20261216' },
    { text: '11 月 PPI 环比 -0.1%，核心 PPI 环比 +0.4%，高于预期 +0.2%。', source: 'Barron\'s / FactSet', url: 'https://www.barrons.com/livecoverage/stock-market-news-today-121526/card/stock-futures-are-effectively-unfazed-by-ppi-data-RuV3EOFwOvdUzP89e2Tq' },
  ],
  premarket: [
    { text: '盘前期货反弹：标普 500 期货约 +0.5%，纳指 100 期货约 +0.8% 至 +1.0%，芯片股领涨。', source: 'MetaCap / Yahoo 盘前', url: 'https://capitalistlabs.com/2026/12/16/market-movers-december-16-2026/' },
    { text: 'Micron 盘前涨约 3%，AMD 涨约 2.3%。', source: '盘前报价（多源）', url: 'https://orderflowfutures.com/en/sessions/es/2026-12-16' },
  ],
  calendar: [
    { text: '今日美东 08:30 公布 11 月零售销售，市场预期环比持平（0.0%）。', source: 'Bloomberg 调查', url: 'https://capitalistlabs.com/2026/12/16/market-movers-december-16-2026/' },
    { text: 'Micron 周四盘后公布财报。', source: '财报日历', url: 'https://capitalistlabs.com/2026/12/16/market-movers-december-16-2026/' },
  ],
  sentiment: [
    { text: 'QQQ 周二（2026-12-15）收 626.53 美元，低于 50 日线与 200 日线。', source: '站内生产 API / Nasdaq 日线' },
    { text: 'VIX 周二收约 25.4，盘前约 24.5。', source: '盘前源', url: 'https://askmelon.com/premarket-research/20261216' },
  ],
};

const BATCH_2026_12_17: MorningBriefing = {
  date: '2026-12-17',
  overnight: [
    { text: '周三美股反弹：标普 500 涨 1.17% 收 6,974.08 点，纳指涨 1.48% 收 23,448.50 点，道指涨 0.43% 收 47,916.42 点，芯片股领涨。', source: 'AP 收盘复盘（多源一致）', url: 'https://my-passive-income.eu/markets-before-the-open-december-17-2026/' },
    { text: '11 月零售销售环比持平，同比增 6.2%，总额 7,487 亿美元；11 月工业生产环比跌 0.1%。', source: '美国人口普查局 / 美联储', url: 'https://muse.xhalo.co/pages/datas/2026-12-17-industry-report?lang=en' },
  ],
  premarket: [
    { text: '盘前期货走高：美东 05:30 纳指 100 期货约 +1.79%、标普 500 期货约 +1.18%、道指期货约 +0.51%。', source: 'TipRanks 盘前', url: 'https://www.tipranks.com/news/stock-market-today-dec-17-tech-stocks-lead-rebound-as-investors-await-micron-earnings' },
    { text: '芯片股盘前走高：Nvidia 盘前涨约 5%，Micron 涨约 2.3% 至 3.1%（各源时点不同）。', source: '盘前报价（多源）', url: 'https://orderflowfutures.com/en/sessions/es/2026-12-17' },
  ],
  calendar: [
    { text: '今日美东 08:30 公布初请失业金人数与进出口物价。', source: 'TipRanks / 经济日历', url: 'https://www.tipranks.com/news/stock-market-today-dec-17-tech-stocks-lead-rebound-as-investors-await-micron-earnings' },
    { text: 'Micron 今日盘后公布财报，公司指引营收约 615 亿美元（±15 亿美元）。', source: 'Micron 指引 / 财报日历', url: 'https://www.tipranks.com/news/stock-market-today-dec-17-tech-stocks-lead-rebound-as-investors-await-micron-earnings' },
  ],
  sentiment: [
    { text: 'QQQ 周三（2026-12-16）收 638.94 美元（+1.98%），仍低于 50 日线（681.33 美元）与 200 日线（686.51 美元）。', source: '站内生产 API / Nasdaq 日线' },
    { text: 'VIX 周三收 23.77，跌 6.42%。', source: '市场日结汇总', url: 'https://digest.quantmarketsresearch.com/markets-daily-digest-2026-12-16/' },
  ],
};

const BATCH_2026_12_18: MorningBriefing = {
  date: '2026-12-18',
  overnight: [
    { text: '周四美股大涨：标普 500 涨 3.19% 收 7,196.60 点，纳指涨 4.14% 收 24,420.18 点，道指涨 2.21% 收 48,973.79 点，费城半导体指数涨约 8.7%。', source: '收盘复盘（多源一致）', url: 'https://portfolio-terminal.com/markets/stock-market-close/december-17-2026' },
    { text: 'Micron 盘后公布财报：营收 636 亿美元、调整后 EPS 39.93 美元，均高于预期；下季营收指引约 680 亿美元，仅略高于预期，盘前股价跌约 5% 至 6%。', source: 'TipRanks / Reuters', url: 'https://www.tipranks.com/news/stock-market-today-dec-18-micron-mu-slides-despite-q1-earnings-beat-weighing-on-futures-after-tech-rally' },
    { text: 'Nike 盘后公布财报：营收同比降 11% 至约 110 亿美元，EPS 0.37 美元，低于预期 0.39 美元，盘前股价下跌。', source: 'Dow Jones / 盘前源', url: 'https://www.morningstar.com/news/dow-jones/202612182783/dow-jones-top-company-headlines-at-7-am-et-novo-gains-on-us-approval-of-next-generation-weight-loss-drug-nvidias' },
  ],
  premarket: [
    { text: '盘前期货小跌：美东 05:30 纳指 100 期货约 -0.52%、标普 500 期货约 -0.28%、道指期货约 -0.04%。', source: 'TipRanks 盘前', url: 'https://www.tipranks.com/news/stock-market-today-dec-18-micron-mu-slides-despite-q1-earnings-beat-weighing-on-futures-after-tech-rally' },
    { text: 'Micron 盘前跌约 5% 至 6%，Nike 盘前跌约 3%。', source: 'Reuters / 盘前报价', url: 'https://ktwb.com/2026/12/18/us-stock-futures-dip-as-chip-rally-pauses-micron-nike-slide-after-results/' },
  ],
  calendar: [
    { text: '今日美东 08:30 公布三季度经常账户，美东 10:00 公布密歇根大学消费者信心终值与 11 月领先经济指数。', source: '经济日历', url: 'https://firstfeednews.com/2026/12/17/day-ahead-market-preview-dec-18-2026/' },
    { text: '今日为季度三巫日，约 7.6 万亿美元名义价值的期权到期，为单日纪录。', source: 'Citigroup 数据（Bloomberg 转述）', url: 'https://leprivatebanker.com/2026/12/18/micron-slides-more-than-5-premarket-as-record-results-fail-to-hold-the-chip-rally-leaving-nasdaq-100-futures-down-0-5/' },
    { text: 'Carnival 与 Darden Restaurants 今日盘前公布财报。', source: '财报日历', url: 'https://www.barchart.com/story/news/9346269/nasdaq-futures-slip-as-ai-rally-falters-on-microns-disappointing-guidance' },
  ],
  sentiment: [
    { text: 'QQQ 周四（2026-12-17）收 667.39 美元（+4.45%），仍低于 50 日线（679.53 美元）与 200 日线（686.80 美元）。', source: '站内生产 API / Nasdaq 日线' },
    { text: 'VIX 周四收 20.38，跌 14.26%。', source: '市场日结汇总', url: 'https://digest.quantmarketsresearch.com/markets-daily-digest-2026-12-17/' },
  ],
};

const BATCH_2026_12_31: MorningBriefing = {
  date: '2026-12-31',
  overnight: [
    { text: '周三美股连续第三天收跌：标普 500 跌 0.84% 收 7,331.44 点，纳指跌 0.83% 收 24,729.82 点，道指跌 0.98% 收 49,962.51 点，为 12 月 22 日以来首次收于 50,000 点下方。', source: '收盘复盘（多源一致）', url: 'https://terraworldnews.com/en/news/2026/12/31/wallstreet' },
    { text: '美联储周三公布 12 月 8–9 日会议纪要：该次会议加息 25 个基点至 4.00%–4.25%，几乎所有与会者认为后续进一步加息可能适宜。', source: 'FOMC 会议纪要（多源一致）', url: 'https://www.investingtrading.com/news/stocks-fall-third-day-fed-minutes-rate-hikes-dow-below-50000-december-30-2026' },
    { text: '进入 2026 年最后一个交易日，标普 500 年内涨约 7.1%，纳指涨约 6.4%，道指涨约 4.0%（截至周三收盘）。', source: 'AP 年内汇总', url: 'https://terraworldnews.com/en/news/2026/12/31/wallstreet' },
  ],
  premarket: [
    { text: '盘前期货走低：美东 04:52 道指期货约 -0.5%、标普 500 期货约 -0.4%、纳指期货约 -0.4%。', source: 'Dow Jones Newswires 盘前', url: 'https://www.morningstar.com/news/dow-jones/202612311162/stock-futures-and-treasurys-weaken-as-oil-prices-climb-on-last-day-of-2026' },
    { text: '油价盘前走高，报道称与伊朗相关局势有关；具体原因以官方消息为准。', source: 'Dow Jones Newswires 盘前', url: 'https://www.morningstar.com/news/dow-jones/202612311162/stock-futures-and-treasurys-weaken-as-oil-prices-climb-on-last-day-of-2026' },
  ],
  calendar: [
    { text: '今日美东 08:30（中部 07:30）公布上周初请失业金人数，市场预期约 19.0 万，前值 18.1 万。', source: '经济日历（多源一致）', url: 'https://seekingalpha.com/news/4687419-thursdays-economic-calendar' },
    { text: '今日为 2026 年最后一个交易日：股票全天交易（美东 09:30–16:00），债市按 SIFMA 建议美东 14:00（中部 13:00）提前收市。', source: 'NYSE / SIFMA 日历', url: 'https://www.morningstar.com/news/marketwatch/202612312/is-the-stock-market-open-on-new-years-eve-and-new-years-day' },
    { text: '明日周五（2027-01-01）元旦，股票与债市均休市。', source: 'NYSE / SIFMA 日历', url: 'https://www.morningstar.com/news/marketwatch/202612312/is-the-stock-market-open-on-new-years-eve-and-new-years-day' },
  ],
  sentiment: [
    { text: 'QQQ 上一交易日（2026-12-30）收 669.63 美元（-0.75%），低于 50 日线（670.18 美元）与 200 日线（689.71 美元）。', source: '站内生产 API / Nasdaq 日线' },
    { text: 'VIX 上一交易日（2026-12-30）收 16.82，涨 8.17%。', source: 'Cboe（多源一致）', url: 'https://www.cboe.com/tradable-products/vix/' },
  ],
};

const BATCH_2026_12_30: MorningBriefing = {
  date: '2026-12-30',
  overnight: [
    { text: '周二美股连续第二天收跌：标普 500 跌 0.34% 收 7,393.40 点，纳指跌 0.61% 收 24,936.33 点，道指跌 0.05% 收 50,455.94 点。', source: '收盘复盘（多源一致）', url: 'https://portfolio-terminal.com/markets/stock-market-close/december-29-2026' },
    { text: 'Alphabet 旗下 Google 周二表示，一名黑客窃取了其两个 Gemini AI 模型的代码；专家称这是硅谷大型科技公司首次披露 AI 技术被窃。', source: 'Reuters', url: 'https://ktwb.com/2026/12/30/wall-st-futures-subdued-as-ai-jitters-persist-fed-minutes-on-tap/' },
    { text: '10 年期美债收益率周二收于约 5.06%，仍在 5% 上方。', source: '市场日结汇总（多源一致）', url: 'https://digest.quantmarketsresearch.com/markets-daily-digest-2026-12-29/' },
  ],
  premarket: [
    { text: '盘前期货小幅走高：美东 07:19 道指期货约 +0.08%、标普 500 期货约 +0.13%、纳指 100 期货约 +0.49%。', source: 'Reuters 盘前', url: 'https://ktwb.com/2026/12/30/wall-st-futures-subdued-as-ai-jitters-persist-fed-minutes-on-tap/' },
    { text: '芯片股盘前回升：Broadcom 涨约 1.2%，AMD 与 Intel 各涨约 1%，Nvidia 涨约 0.4%；网络安全股 CrowdStrike、Palo Alto Networks 与 Fortinet 各涨超 3%。', source: 'Reuters 盘前报价', url: 'https://ktwb.com/2026/12/30/wall-st-futures-subdued-as-ai-jitters-persist-fed-minutes-on-tap/' },
  ],
  calendar: [
    { text: '今日美东 09:45（中部 08:45）公布 12 月芝加哥 PMI，美东 10:30（中部 09:30）公布 EIA 周度原油库存。', source: '经济日历（多源一致）', url: 'https://beta.alertsify.com/blog/daily-briefing-2026-12-30' },
    { text: '今日美东 14:00（中部 13:00）公布 12 月 FOMC 会议纪要，该次会议将联邦基金利率目标区间上调 25 个基点至 4.00%–4.25%。', source: '美联储日程 / Reuters', url: 'https://ktwb.com/2026/12/30/wall-st-futures-subdued-as-ai-jitters-persist-fed-minutes-on-tap/' },
    { text: '今日无标普 500 成分股安排发布财报；明日美东 08:30 公布上周初请失业金人数，周五（2027-01-01）元旦美股休市。', source: '财报日历 / 交易所日历', url: 'https://quant500.com/earnings-this-week' },
  ],
  sentiment: [
    { text: 'QQQ 上一交易日（2026-12-29）收 674.72 美元（-0.58%），站上 50 日线（671.15 美元），低于 200 日线（689.36 美元）。', source: '站内生产 API / Nasdaq 日线' },
    { text: 'VIX 上一交易日（2026-12-29）收 15.55，涨 0.78%。', source: 'Cboe（多源一致）', url: 'https://deanfi.com/insights/marketpulse/2026-12-29/' },
  ],
};

const BATCH_2026_12_29: MorningBriefing = {
  date: '2026-12-29',
  overnight: [
    { text: '周一美股小幅收跌：标普 500 跌 0.16% 收 7,418.97 点，纳指跌 0.38% 收 25,090.63 点，道指跌 0.11% 收 50,481.92 点。', source: '收盘复盘（多源一致）', url: 'https://premarketdaily.com/2026/12/29/treasuries-fall-while-nasdaq-futures-edge-higher-after-u-s-strike-on-cuba/' },
    { text: '古巴周一宣布与美国断绝外交关系，此前美军袭击哈瓦那军事目标；欧洲股市周二早盘小涨。', source: 'Reuters', url: 'https://www.reuters.com/markets/europe/european-shares-climb-cuba-does-not-retaliate-us-strikes-2026-12-29/' },
    { text: '10 年期美债收益率周二升破 5%，为 12 月 4 日以来首次。', source: 'Reuters', url: 'https://www.reuters.com/business/us-stock-futures-slip-ai-trade-cuba-jitters-persist-yields-jump-2026-12-29/' },
  ],
  premarket: [
    { text: '盘前期货走低：美东 05:45 道指期货约 -0.21%、标普 500 期货约 -0.12%、纳指 100 期货约 -0.23%。', source: 'Reuters 盘前', url: 'https://www.reuters.com/business/us-stock-futures-slip-ai-trade-cuba-jitters-persist-yields-jump-2026-12-29/' },
    { text: '芯片股盘前走低：Intel 跌约 1.1%，AMD 与 Broadcom 各跌约 0.6%，Nvidia 基本持平。', source: 'Reuters 盘前报价', url: 'https://www.reuters.com/business/us-stock-futures-slip-ai-trade-cuba-jitters-persist-yields-jump-2026-12-29/' },
  ],
  calendar: [
    { text: '今日美东 09:00（中部 08:00）公布 10 月 S&P Case-Shiller 与 FHFA 房价指数，美东 10:30（中部 09:30）公布达拉斯联储服务业指数。', source: 'TipRanks 经济日历', url: 'https://www.tipranks.com/news/sp-case-shiller-home-prices-treasury-auction-and-api-oil-data-lead-tuesdays-u-s-economic-calendar' },
    { text: '今日美东 13:00（中部 12:00）财政部拍卖 440 亿美元 7 年期国债；今日无重要财报安排。', source: 'TipRanks 经济日历 / 财报日历', url: 'https://www.tipranks.com/news/sp-case-shiller-home-prices-treasury-auction-and-api-oil-data-lead-tuesdays-u-s-economic-calendar' },
    { text: '明日美东 14:00（中部 13:00）公布 12 月 FOMC 会议纪要。', source: '美联储日程（多源一致）', url: 'https://www.marketwatch.com/livecoverage/stock-market-today-dow-sp500-nasdaq-mixed-cautious-tech-rally-bond-yiields-jump/card/housing-data-on-tap-as-fed-minutes-loom-dotYutIQYdM4BVYMlkYf' },
  ],
  sentiment: [
    { text: 'QQQ 上一交易日（2026-12-28）收 678.67 美元（-0.32%），站上 50 日线（671.86 美元），低于 200 日线（688.96 美元）。', source: '站内生产 API / Nasdaq 日线' },
    { text: 'VIX 上一交易日（2026-12-28）收 15.43，涨 4.12%。', source: 'Cboe（多源一致）', url: 'https://premarketdaily.com/2026/12/29/treasuries-fall-while-nasdaq-futures-edge-higher-after-u-s-strike-on-cuba/' },
  ],
};

const BATCH_2026_12_28: MorningBriefing = {
  date: '2026-12-28',
  overnight: [
    { text: '特朗普称美军袭击了古巴首都哈瓦那的军事目标，并称古巴领导人「知道它要来」、已准备好谈判。', source: 'Reuters', url: 'https://www.reuters.com/business/us-stock-futures-fall-cuba-strikes-looming-chip-curbs-sap-risk-appetite-2026-12-28/' },
    { text: '特朗普周日表示将让限制中国获取先进 AI 芯片的法案在无其签字下成为法律；该法案上周获国会无反对通过。', source: 'Reuters', url: 'https://www.reuters.com/business/us-stock-futures-fall-cuba-strikes-looming-chip-curbs-sap-risk-appetite-2026-12-28/' },
    { text: '上周四（平安夜提前收盘）美股三大指数收高，圣诞周录得上涨。', source: 'Reuters', url: 'https://www.reuters.com/business/us-stock-futures-fall-cuba-strikes-looming-chip-curbs-sap-risk-appetite-2026-12-28/' },
  ],
  premarket: [
    { text: '盘前期货走低：美东 05:22 道指期货约 -0.28%、标普 500 期货约 -0.45%、纳指 100 期货约 -0.91%。', source: 'Reuters 盘前', url: 'https://www.reuters.com/business/us-stock-futures-fall-cuba-strikes-looming-chip-curbs-sap-risk-appetite-2026-12-28/' },
    { text: '半导体股盘前普跌：Micron 跌约 3.4%，Intel 跌约 2.8%，Nvidia 跌约 2.7%；Alphabet 跌约 1.6%，Meta 跌约 1.2%。', source: 'Reuters 盘前报价', url: 'https://www.reuters.com/business/us-stock-futures-fall-cuba-strikes-looming-chip-curbs-sap-risk-appetite-2026-12-28/' },
  ],
  calendar: [
    { text: '今日美东 08:30（中部 07:30）公布 11 月商品贸易与批发、零售库存初值；美东 10:30（中部 09:30）公布达拉斯联储 12 月制造业指数。', source: 'Census Bureau / 达拉斯联储日历', url: 'https://fred.stlouisfed.org/releases/calendar' },
    { text: '今日财政部拍卖：美东 11:30 拍卖 690 亿美元 2 年期国债，美东 13:00 拍卖 700 亿美元 5 年期国债。', source: 'TreasuryDirect 日程', url: 'https://houndcreekresearch.com/desk/read/week-ahead-2026-12-28' },
    { text: '本周无标普 500 成分股安排发布财报；周三美东 14:00 公布 12 月 FOMC 会议纪要。', source: '财报日历 / 美联储日程', url: 'https://houndcreekresearch.com/desk/read/week-ahead-2026-12-28' },
  ],
  sentiment: [
    { text: 'QQQ 上一交易日（2026-12-24）收 680.84 美元（+0.53%），站上 50 日线（672.84 美元），低于 200 日线（688.55 美元）。', source: '站内生产 API / Nasdaq 日线' },
    { text: 'VIX 上一交易日（2026-12-24）收 14.82，跌 5.48%。', source: 'Cboe', url: 'https://www.cboe.com/tradable-products/vix/' },
  ],
};

const BATCH_2026_12_24: MorningBriefing = {
  date: '2026-12-24',
  overnight: [
    { text: '周三美股上涨：标普 500 涨 0.82% 收 7,378.44 点，纳指涨 1.14% 收 25,028.96 点，道指涨 0.65% 收 50,106.46 点、重回 50,000 点上方。', source: '收盘复盘（多源一致）', url: 'https://portfolio-terminal.com/markets/stock-market-close/december-23-2026' },
    { text: '中美贸易休战延长六个月至 2027 年 7 月 10 日，美方周三宣布，中国商务部周四确认。', source: 'AP / CNN', url: 'https://www.wvlt.tv:443/2026/12/23/us-china-agree-extend-trade-truce-6-months/' },
    { text: 'BEA 周三公布 11 月核心 PCE 物价指数同比涨 3.4%、高于预期 3.3%，三季度 GDP 第三次估值为增长 4.3%、与上次估值相同。', source: 'BEA（多源转述）', url: 'https://admiralmarkets.com/analytics/traders-blog/us-pce-inflation-november-2026-result' },
  ],
  premarket: [
    { text: '盘前期货走高：美东 05:11 道指期货约 +0.30%、标普 500 期货约 +0.22%、纳指 100 期货约 +0.30%。', source: 'Reuters 盘前', url: 'https://ndaq.com/morning-brief-thursday-december-24-2026/' },
    { text: 'Nvidia 盘前跌约 0.3% 至 140.43 美元附近（美东 05:47），周三该股涨约 4.4%。', source: '盘前报价汇总', url: 'https://ndaq.com/morning-brief-thursday-december-24-2026/' },
  ],
  calendar: [
    { text: '今日平安夜美股提前收盘：美东 13:00（中部 12:00）收市，债市美东 14:00 收市；明日（12-25）圣诞节休市，周一（12-28）恢复交易。', source: 'NYSE / Nasdaq 交易所日历', url: 'https://www.tradingview.com/news/cnbctv:03f36ccf8094b:0/' },
    { text: '今日无重要美国宏观数据公布（上周初请失业金已提前至周三公布），无美联储官员讲话安排。', source: '经济日历汇总', url: 'https://marketsplainly.com/stock-market-today-christmas-eve-china-confirms-truce-santa-rally-window-2026-12-24/' },
    { text: '今日无标普 500 成分股确认发布财报。', source: '财报日历', url: 'https://quant500.com/earnings-this-week' },
  ],
  sentiment: [
    { text: 'QQQ 周三（2026-12-23）收 677.26 美元（+1.21%），站上 50 日线（673.80 美元），低于 200 日线（688.19 美元）。', source: '站内生产 API / Nasdaq 日线（多源复核一致）' },
    { text: 'VIX 周三收 15.68，跌 9.63%。', source: '收盘复盘（多源一致）', url: 'https://ryzm.app/articles/us-close-december-23-2026' },
  ],
};

const BATCH_2026_12_23: MorningBriefing = {
  date: '2026-12-23',
  overnight: [
    { text: '周二美股四连涨终结：标普 500 跌 0.42% 收 7,318.07 点，纳指跌 1.08% 收 24,745.98 点，道指跌 0.04% 收 49,781.23 点，费城半导体指数跌 4.57%。', source: '收盘复盘（多源一致）', url: 'https://www.barchart.com/story/news/9401730/how-major-us-stock-indexes-fared-tuesday-12-22-2026' },
    { text: '特朗普周二未明确支持国会已通过的对华先进 AI 芯片出口管制法案，称该法案可能损害美国芯片业。', source: 'Reuters', url: 'https://www.reuters.com/world/china/global-markets-global-markets-2026-12-23/' },
    { text: '特朗普称无对伊朗采取新军事行动的计划，油价周三盘前回落，此前周二因中东能源设施与油轮遇袭消息涨超 3%。', source: 'Reuters', url: 'https://www.reuters.com/business/energy/oil-prices-fall-slightly-after-trump-says-no-iran-attack-plan-2026-12-23/' },
  ],
  premarket: [
    { text: '盘前期货小幅走高：美东 05:27 道指期货约 +0.32%、标普 500 期货约 +0.12%、纳指 100 期货约 +0.04%。', source: 'Reuters 盘前（多源一致）', url: 'https://ndaq.com/morning-brief-wednesday-december-23-2026/' },
    { text: 'WTI 原油盘前跌约 3% 至 82 美元附近，Brent 原油跌约 3.5% 至 91 美元附近。', source: 'AP / Reuters 盘前', url: 'https://theretest.com/brief/2026-12-23-morning' },
  ],
  calendar: [
    { text: '今日美东 08:30（中部 07:30）公布 11 月 PCE 物价指数、个人收入与支出、三季度 GDP 第三次估值、11 月耐用品订单与上周初请失业金人数（因假期提前一天）。', source: 'BEA / 经济日历（多源一致）', url: 'https://www.xtb.com/int/market-analysis/news-and-research/economic-calendar-us-pce-inflation-and-gdp-in-focus' },
    { text: '今日美东 10:00（中部 09:00）公布 11 月新屋销售，美东 10:30（中部 09:30）公布 EIA 周度原油库存。', source: '经济日历（多源一致）', url: 'https://marketsplainly.com/dow-futures-rise-oil-falls-trump-iran-pce-inflation-gdp-today-2026-12-23/' },
    { text: '今日无标普 500 或纳指 100 成分股确认发布财报。', source: '财报日历', url: 'https://alertsify.com/blog/daily-briefing-2026-12-23' },
    { text: '明日（12-24）美股提前收盘：美东 13:00（中部 12:00）收市；周五（12-25）圣诞节休市。', source: 'NYSE / 交易所日历', url: 'https://theretest.com/brief/2026-12-23-morning' },
  ],
  sentiment: [
    { text: 'QQQ 周二（2026-12-22）收 669.19 美元（-1.30%），低于 50 日线（675.13 美元）与 200 日线（687.84 美元）。', source: '站内生产 API / Nasdaq 日线（多源复核一致）' },
    { text: 'VIX 周二收 17.35，涨 2.06%，为五连跌后首次上涨。', source: '收盘复盘（多源一致）', url: 'https://deanfi.com/insights/marketpulse/2026-12-22/' },
  ],
};

const BATCH_2026_12_22: MorningBriefing = {
  date: '2026-12-22',
  overnight: [
    { text: '周一美股连涨第四天：标普 500 涨 0.66% 收 7,349.16 点，纳指涨 0.52% 收 25,017.28 点，道指涨 0.45% 收 49,799.83 点。', source: '收盘复盘（多源一致）', url: 'https://stockmarketwatch.com/digest/2026-12-21' },
    { text: '美国众议院通过芯片出口管制法案，限制中国获取先进美国 AI 芯片，法案送交白宫。', source: 'Reuters', url: 'https://wtbx.com/2026/12/22/sp-500-nasdaq-futures-slip-as-chip-export-control-bill-rekindles-ai-jitters/' },
  ],
  premarket: [
    { text: '盘前期货分化：美东 06:43 道指期货约 +0.11%、标普 500 期货约 -0.35%、纳指 100 期货约 -1.19%。', source: 'Reuters 盘前', url: 'https://wtbx.com/2026/12/22/sp-500-nasdaq-futures-slip-as-chip-export-control-bill-rekindles-ai-jitters/' },
    { text: '半导体股盘前走低：Nvidia 跌约 5.2%，Broadcom 跌约 4.3%，Intel 跌约 3.5%。', source: 'Reuters 盘前报价', url: 'https://wtbx.com/2026/12/22/sp-500-nasdaq-futures-slip-as-chip-export-control-bill-rekindles-ai-jitters/' },
  ],
  calendar: [
    { text: '今日美东 10:00（中部 09:00）公布 12 月消费者信心指数，另有里士满联储制造业指数。', source: '经济日历（多源一致）', url: 'https://tcmwealthadvisors.com/blog/week-in-perspective-or-best-three-day-run-since-april-2025-heads-into-a-holiday-shortened-week-21-december-26' },
    { text: '今日财报：Paychex 盘前公布，KB Home 盘后公布。', source: '财报日历（多源一致）', url: 'https://tcmwealthadvisors.com/blog/week-in-perspective-or-best-three-day-run-since-april-2025-heads-into-a-holiday-shortened-week-21-december-26' },
    { text: '明日美东 08:30（中部 07:30）公布 11 月 PCE 物价指数与三季度 GDP 第三次估值。', source: '经济日历（多源一致）', url: 'https://www.money365.market/articles/week-ahead-gdp-pce-christmas-trading-hours' },
  ],
  sentiment: [
    { text: 'QQQ 周一（2026-12-21）收 677.99 美元（+0.01%），站上 50 日线（676.67 美元），低于 200 日线（687.53 美元）。', source: '站内生产 API / Nasdaq 日线' },
    { text: 'VIX 周一收 17.00，跌 2.24%，为 11 月 4 日以来最低收盘。', source: '收盘复盘（多源一致）', url: 'https://stockmarketwatch.com/digest/2026-12-21' },
  ],
};

const BATCH_2026_12_21: MorningBriefing = {
  date: '2026-12-21',
  overnight: [
    { text: '周五美股连涨第三天：标普 500 涨 1.46% 收 7,301.33 点，纳指涨 1.92% 收 24,888.18 点，道指涨 1.23% 收 49,574.63 点。', source: '收盘复盘（多源一致）', url: 'https://theapexwire.com/stock-market/dow-gains-601-nasdaq-rises-friday/' },
    { text: '美国参议院周日通过出口管制法案，若众议院批准，国会将有权提出新的芯片追踪要求。', source: 'Reuters', url: 'https://ktwb.com/2026/12/21/wall-st-futures-edge-up-as-chips-megacaps-fuel-year-end-rally-hopes/' },
    { text: '中国人民银行维持贷款市场报价利率不变，1 年期为 3.0%，5 年期为 3.5%。', source: 'XTB 经济日历', url: 'https://www.xtb.com/int/market-analysis/news-and-research/economic-calendar-a-quiet-start-to-the-christmas-week-21-12-2026' },
  ],
  premarket: [
    { text: '盘前期货走高：美东 07:23 道指期货约 +0.40%、标普 500 期货约 +0.49%、纳指 100 期货约 +0.40%。', source: 'Reuters 盘前', url: 'https://ktwb.com/2026/12/21/wall-st-futures-edge-up-as-chips-megacaps-fuel-year-end-rally-hopes/' },
    { text: '大型科技股盘前走高：Alphabet 涨约 3.8%，Meta 涨约 2.8%，Tesla 涨约 1.8%，Nvidia 涨约 1.3%。', source: 'Reuters 盘前报价', url: 'https://ktwb.com/2026/12/21/wall-st-futures-edge-up-as-chips-megacaps-fuel-year-end-rally-hopes/' },
  ],
  calendar: [
    { text: '今日美东 08:30（中部 07:30）公布 11 月芝加哥联储全国活动指数；今日无其他重要美国宏观数据公布。', source: '芝加哥联储日历 / 经济日历', url: 'https://news.ifyouspent.com/en/news/week-ahead-december-21-2026-pce-gdp-new-home-sales-christmas-week' },
    { text: '纳指 100 年度成分调整今日开盘前生效：Anthropic、通用汽车、希尔顿、金佰利与 Medline 加入，CoreWeave 等 5 家移出。', source: 'Nasdaq 公告（多源转述）', url: 'https://admiralmarkets.com/analytics/traders-blog/nasdaq-100-reconstitution-2026' },
    { text: '本周为圣诞节缩短交易周：周四提前收盘，周五休市。', source: 'Reuters / 交易所日历', url: 'https://www.tradingview.com/news/seekingalpha:05d550dda094b:0-stock-futures-inch-higher-as-holiday-shortened-week-begins/' },
  ],
  sentiment: [
    { text: 'QQQ 周五（2026-12-18）收 677.90 美元（+1.57%），低于 50 日线（678.13 美元）与 200 日线（687.14 美元）。', source: '站内生产 API / Nasdaq 日线' },
    { text: 'VIX 周五收 17.39，为 11 月 4 日以来最低收盘。', source: '市场周度汇总', url: 'https://marketsplainly.com/stock-market-week-in-review-sp500-up-3-percent-central-banks-micron-2026-12-19/' },
  ],
};

/** 最新一期在前；往期只读回看。 */
export const MORNING_BRIEFING_HISTORY: MorningBriefing[] = [
  BATCH_2026_12_31,
  BATCH_2026_12_30,
  BATCH_2026_12_29,
  BATCH_2026_12_28,
  BATCH_2026_12_24,
  BATCH_2026_12_23,
  BATCH_2026_12_22,
  BATCH_2026_12_21,
  BATCH_2026_12_18,
  BATCH_2026_12_17,
  BATCH_2026_12_16,
  BATCH_2026_12_15,
  BATCH_2026_12_14,
  BATCH_2026_12_11,
  BATCH_2026_12_10,
  BATCH_2026_12_09,
  BATCH_2026_12_08,
  BATCH_2026_12_07,
  BATCH_2026_12_06,
  BATCH_2026_12_05,
  BATCH_2026_12_04,
  BATCH_2026_12_03,
  BATCH_2026_12_02,
  BATCH_2026_12_01,
  BATCH_2026_11_30,
  BATCH_2026_11_27,
  BATCH_2026_11_26,
  BATCH_2026_11_25,
  BATCH_2026_11_24,
  BATCH_2026_11_23,
  BATCH_2026_11_21,
  BATCH_2026_11_20,
  BATCH_2026_11_19,
  BATCH_2026_11_18,
  BATCH_2026_11_17,
  BATCH_2026_11_16,
  BATCH_2026_11_13,
  BATCH_2026_11_12,
  BATCH_2026_11_11,
  BATCH_2026_11_10,
  BATCH_2026_11_06,
  BATCH_2026_11_05,
  BATCH_2026_11_04,
  BATCH_2026_11_03,
  BATCH_2026_11_02,
  BATCH_2026_10_30,
  BATCH_2026_10_29,
  BATCH_2026_10_28,
  BATCH_2026_10_27,
  BATCH_2026_10_26,
  BATCH_2026_10_22,
  BATCH_2026_10_21,
];

export const latestBriefing = (): MorningBriefing => MORNING_BRIEFING_HISTORY[0];

export const briefingSections = (
  b: MorningBriefing,
): { id: BriefingSectionId; items: BriefingItem[] }[] => [
  { id: 'overnight', items: b.overnight },
  { id: 'premarket', items: b.premarket },
  { id: 'calendar', items: b.calendar },
  { id: 'sentiment', items: b.sentiment },
];
