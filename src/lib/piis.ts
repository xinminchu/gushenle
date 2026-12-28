// PIIS 每周解读 · single source of truth.
// 2026-10-23 起改自动（Sam 拍板）：每周一 Mas 按早报流水线生成——先核实每个数字的来源，
// 再浓缩成 5–8 条"一句话"写入本文件最前面（PIIS_WEEKS[0] 即线上显示），旧期保留在数组里。
// Auto since 2026-10-23: Mas drafts each Monday, verifies every figure, prepends the new week.

export interface PiisPoint {
  /** 小标签，如 宏观 / 利率 / 资金流 */
  tag: string;
  tagEn: string;
  zh: string;
  en: string;
}

export interface PiisWeek {
  id: string; // 2026-10-05
  rangeZh: string; // 9/28–10/5
  rangeEn: string;
  formulaZh: string; // 本周一句话公式
  formulaEn: string;
  points: PiisPoint[];
}

export const PIIS_WEEKS: PiisWeek[] = [
  {
    id: '2026-12-28',
    rangeZh: '12/21–12/28',
    rangeEn: '12/21–12/28',
    formulaZh: '非芯片板块的广度与贸易休战延长的确定性 ＞ 资本成本 + 融资风险 + 估值要求',
    formulaEn: 'Breadth outside the chip trade, plus a longer trade truce > cost of capital + financing risk + valuation demands',
    points: [
      {
        tag: '宏观',
        tagEn: 'Macro',
        zh: '圣诞周只有四个交易日（周四提前收盘、周五休市）：标普 500 +1.78% 收 7,430.93 点，纳指 +1.20% 收 25,187.15 点，道指 +1.95% 收 50,539.15 点，罗素 2000 +0.53% 收 2,701.40 点，连续第二周上涨；标普周二跌 0.42% 是全周唯一跌日，周四 11 个板块与道指 30 只成分股全涨，收盘为 11 月 13 日以来最高、距 10 月 6 日纪录高点 4.96%，但成交量只有约 104 亿股，远低于此前 20 日约 186 亿股的均量。',
        en: 'In a four-session Christmas week (early close Thursday, markets shut Friday), the S&P 500 rose 1.78% to 7,430.93, the Nasdaq 1.20% to 25,187.15, the Dow 1.95% to 50,539.15 and the Russell 2000 0.53% to 2,701.40 — a second straight weekly gain — with Tuesday’s 0.42% dip the S&P’s only down day, all 11 sectors and all 30 Dow stocks higher on Thursday, and the close the highest since November 13 and 4.96% below the October 6 record, on volume of about 10.4 billion shares against a 20-day average near 18.6 billion.',
      },
      {
        tag: '利率',
        tagEn: 'Rates',
        zh: '10 年期美债收益率（财政部票面曲线）由 4.98% 升至 5.04%（+6bp），四个交易日全在 5% 上方，周四收盘为周内高点；12 月 23 日公布的 11 月 PCE 环比 +0.1%、同比 +3.8%，核心 PCE 环比 +0.2%、同比 +3.4%（三年新高），同日三季度 GDP 三估维持年化 +4.3%，初请失业金维持 18.1 万；CME FedWatch 显示 1 月再加 25bp 的概率约 85%（上周约 83%），到 3 月累计加息 50bp 的概率约 62%（上周约 59%）。',
        en: 'The 10-year Treasury yield (Treasury par curve) rose from 4.98% to 5.04% (+6bp), closing above 5% in all four sessions with Thursday’s close the week’s high; November PCE, released December 23, rose 0.1% on the month and 3.8% from a year earlier, with core PCE up 0.2% and 3.4% — a three-year high — while the third estimate of third-quarter GDP held at a 4.3% annual rate and jobless claims held at 181,000; CME FedWatch put the odds of another 25bp hike in January near 85%, up from about 83% a week earlier, and of 50bp cumulatively by March near 62%, up from about 59%.',
      },
      {
        tag: '大盘',
        tagEn: 'Market',
        zh: 'VIX 由 17.39 跌至 14.82（全周 −14.8%），周四单日 −5.5%，为 9 月 22 日以来最低收盘。',
        en: 'The VIX fell from 17.39 to 14.82 on the week (−14.8%), down 5.5% on Thursday alone to its lowest close since September 22.',
      },
      {
        tag: '轮动',
        tagEn: 'Rotation',
        zh: 'LSEG Lipper 口径（截至 12 月 23 日当周）：全球股票基金净流入 $543.9 亿（11 月 18 日以来最多），美股基金 +$344.5 亿、大盘股基金 +$561.9 亿（6 月 24 日以来最多），小盘股基金却流出 $71.5 亿，行业基金流出 $93.6 亿（科技基金 −$52.2 亿），全球债券基金流出 $73.4 亿（连续第七周），货币基金流出 $465.3 亿；板块上通信服务 +3.54%、能源 +3.38% 领涨，11 个板块 9 个上涨，只有科技 −0.42% 与必需消费 −0.15% 下跌。',
        en: 'LSEG Lipper counted $54.39B into global equity funds in the week to December 23 — the most since November 18 — with $34.45B into U.S. equity funds and $56.19B into large-cap funds, the most since June 24, while small-cap funds lost $7.15B, sector funds shed $9.36B (technology alone $5.22B), global bond funds lost $7.34B for a seventh straight week and money market funds shed $46.53B; communication services led the sectors at +3.54% and energy added 3.38%, with nine of eleven sectors higher and only technology (−0.42%) and staples (−0.15%) down.',
      },
      {
        tag: 'AI 硬件',
        tagEn: 'AI HW',
        zh: '费半 −4.43% 收 9,743.25 点（Nasdaq 官方序列），与大盘反向：众议院周一以 331 比 0 通过收紧对华先进芯片出口的法案（参议院此前一致同意，最高一档芯片对华许可被禁、下一档须提前 15 天通知国会），周二费半单日 −4.57%；英伟达全周 +0.43% 收 $141.83（周二 −4.60% 收 $134.93，同日标普全球将其信用评级由 AA 下调至 AA−、展望负面；周三 +4.36% 收回大半）；周三美中贸易休战延长六个月至 2027 年 7 月 10 日。',
        en: 'The SOX fell 4.43% to 9,743.25 (Nasdaq official series), moving against the broad market after the House passed a bill tightening advanced-chip exports to China by 331–0 on Monday — the Senate had already approved it by unanimous consent, with licenses for the top tier of chips to China barred and the next tier requiring 15 days’ notice to Congress — and the index dropped 4.57% on Tuesday alone; Nvidia still ended the week up 0.43% at $141.83, after falling 4.60% Tuesday to $134.93, the day S&P Global cut its credit rating from AA to AA− with a negative outlook, then rebounding 4.36% on Wednesday; that same Wednesday, the U.S.–China trade truce was extended six months, to July 10, 2027.',
      },
      {
        tag: 'AI 金融',
        tagEn: 'AI Finance',
        zh: 'AI 的钱在板块之间换了位置：Alphabet 全周 +3.69% 收 $292.91，市场对其低成本 Gemini Helium 模型的反响推高通信服务板块至全周第一，而科技行业基金同周流出 $52.2 亿，芯片权重最高的科技板块成为唯二收跌的板块之一。',
        en: 'AI money changed seats within the market: Alphabet rose 3.69% on the week to $292.91 as the reception for its lower-cost Gemini Helium model lifted communication services to the top of the sector table, while technology sector funds lost $5.22B and the chip-heavy technology sector finished as one of only two sectors down on the week.',
      },
      {
        tag: '消费',
        tagEn: 'Consumer',
        zh: '11 月个人收入 +0.3%、支出 +0.4%（实际支出 +0.3%，储蓄率 4.2%），但 12 月消费者信心指数跌 10.2 点至 92.2、预期指数 73.8，11 月新屋销售 −11.1% 至年化 56.2 万套（同比 −25.8%），耐用品订单 −1.6%；财报清淡的一周里，Paychex 营收 +4.4% 至 $16.26 亿、调整后每股收益 $1.30 并上调全年指引下限，KB Home 营收 −9% 至 $15.4 亿、每股收益 $1.07（去年同期 $1.55）、住房毛利率由 17.0% 降至 14.1%。',
        en: 'November personal income rose 0.3% and spending 0.4% (real spending +0.3%, saving rate 4.2%), yet December consumer confidence fell 10.2 points to 92.2 with the expectations index at 73.8, November new-home sales dropped 11.1% to a 562,000 annual rate — 25.8% below a year earlier — and durable-goods orders fell 1.6%; in a thin earnings week, Paychex grew revenue 4.4% to $1.626B with adjusted EPS of $1.30 and raised the low end of its full-year outlook, while KB Home’s revenue fell 9% to $1.54B with EPS of $1.07 against $1.55 a year earlier and housing gross margin down to 14.1% from 17.0%.',
      },
      {
        tag: '能源',
        tagEn: 'Energy',
        zh: '布伦特 2 月合约全周 +0.9% 收 $90.80（周二收 $93.90 为 12 月 2 日以来最高，周三在特朗普称无立即对伊朗动武计划后单日 −3.5%），WTI 2 月合约 −0.4% 收 $80.93；美国原油库存一周增加 83 万桶至 4.233 亿桶。',
        en: 'February Brent rose 0.9% on the week to settle at $90.80 — after closing Tuesday at $93.90, its highest since December 2, then falling 3.5% Wednesday when President Trump said there was no immediate plan for U.S. action against Iran — while February WTI slipped 0.4% to $80.93, and U.S. crude stocks rose 830,000 barrels to 423.3 million in the week to December 18.',
      },
    ],
  },
  {
    id: '2026-12-21',
    rangeZh: '12/14–12/21',
    rangeEn: '12/14–12/21',
    formulaZh: 'AI 需求与芯片出口空间的确定性 ＞ 资本成本 + 融资风险 + 估值要求',
    formulaEn: 'Certainty about AI demand and room to export chips > cost of capital + financing risk + valuation demands',
    points: [
      {
        tag: '宏观',
        tagEn: 'Macro',
        zh: '标普 500 全周 +3.33% 收 7,301.33 点，纳指 +5.51% 收 24,888.18 点，道指 +1.19% 收 49,574.63 点，罗素 2000 +1.55% 收 2,687.17 点，为三周来首个上涨周；周一、周二先跌 1.15% 与 1.30%，周二收 6,893.46 点、较 10 月 6 日纪录高点低 11.8% 进入回调区，随后三天连涨 5.9%（2025 年 4 月以来最佳三日），周五 11 个板块全涨，标普距纪录高点收窄到 6.6%。',
        en: 'The S&P 500 rose 3.33% on the week to 7,301.33, the Nasdaq 5.51% to 24,888.18, the Dow 1.19% to 49,574.63 and the Russell 2000 1.55% to 2,687.17 — the first weekly gain in three weeks — after falls of 1.15% Monday and 1.30% Tuesday took the S&P to 6,893.46, 11.8% below its October 6 record and into correction territory, before a 5.9% three-day rebound, the best since April 2025, with all 11 sectors higher Friday and the index ending 6.6% below the record.',
      },
      {
        tag: '利率',
        tagEn: 'Rates',
        zh: '10 年期美债收益率（财政部票面曲线）由 4.88% 升至 4.98%（+10bp），周四收 4.99% 为周内高点（当周初请失业金降至 18.1 万、油价跳涨、股市大涨）；12 月 15 日公布的 11 月 PPI 环比 −0.1%、同比 +5.7%，剔除食品能源与贸易服务的核心 PPI 环比 +0.4%（连续第二个月）、同比 +4.9%；CME FedWatch 显示 1 月再加 25bp 的概率约 83%（上周约 80%），到 3 月累计加息 50bp 的概率约 59%；欧洲央行 12 月 17 日加息 25bp 至存款利率 2.75%，日本央行 12 月 18 日加息 25bp 至约 1.50%（31 年新高），英国央行同周以 5 比 4 按兵不动于 4.00%。',
        en: 'The 10-year Treasury yield (Treasury par curve) rose from 4.88% to 4.98% (+10bp), peaking at Thursday’s 4.99% close on a day when jobless claims fell to 181,000, oil jumped and stocks surged; November PPI, released December 15, fell 0.1% on the month and rose 5.7% from a year earlier, while core PPI excluding food, energy and trade services rose 0.4% for a second straight month and 4.9% on the year; CME FedWatch put the odds of another 25bp hike in January near 83%, up from about 80% a week earlier, and of 50bp cumulatively by March near 59%; the ECB raised its deposit rate 25bp to 2.75% on December 17 and the Bank of Japan raised 25bp to about 1.50% on December 18, a 31-year high, while the Bank of England held at 4.00% in a 5–4 vote.',
      },
      {
        tag: '大盘',
        tagEn: 'Market',
        zh: 'VIX 由 23.25 跌至 17.39（全周 −25.2%），周二曾收 25.40，周五单日 −14.7%，为 11 月 4 日以来最低收盘。',
        en: 'The VIX fell from 23.25 to 17.39 on the week (−25.2%), after closing at 25.40 on Tuesday, with a 14.7% drop on Friday alone to its lowest close since November 4.',
      },
      {
        tag: '轮动',
        tagEn: 'Rotation',
        zh: 'BofA/EPFR 口径（截至 12 月 16 日当周）：全球股票基金净流入 $725 亿（美股 $508 亿，为五周最多；科技 $128 亿，为八周最多），货币基金净流出 $974 亿，投资级债券基金流出 $37 亿（五周累计 $228 亿，2022 年 11 月以来最大），美债基金流入 $72 亿；板块上科技 +7.82% 领涨，只有原材料 −1.81%、医疗 −0.79%、必需消费 −0.16% 下跌。',
        en: 'BofA/EPFR counted $72.5B into global equity funds in the week to December 16 — $50.8B into U.S. stocks, the most in five weeks, and $12.8B into technology, the most in eight — alongside $97.4B out of money market funds, $3.7B out of investment-grade bond funds ($22.8B over five weeks, the most since November 2022) and $7.2B into Treasury funds; technology led the sectors at +7.82%, and only materials (−1.81%), health care (−0.79%) and staples (−0.16%) fell.',
      },
      {
        tag: 'AI 硬件',
        tagEn: 'AI HW',
        zh: '费半 +11.20% 收 10,194.41 点（Nasdaq 官方序列），周三 +5.99%、周四 +8.65%，两日合计 +15.2% 为 2002 年 11 月以来最佳；英伟达全周 +10.73% 收 $141.22（周二收 $119.22 为 2025 年 5 月以来最低，周四商务部长卢特尼克参议院作证未出新限制后单日 +11.75%）；美光营收 +366% 至 $636.1 亿、调整后每股收益 $39.93、调整后毛利率 87.0%，下季营收指引 $680 亿，但周五股价 −6.2%。',
        en: 'The SOX rose 11.20% to 10,194.41 (Nasdaq official series), gaining 5.99% Wednesday and 8.65% Thursday for a 15.2% two-day jump, its best since November 2002; Nvidia rose 10.73% on the week to $141.22, after closing Tuesday at $119.22, its lowest since May 2025, then jumping 11.75% Thursday when Commerce Secretary Lutnick’s Senate testimony brought no new curbs; Micron grew revenue 366% to $63.61B with adjusted EPS of $39.93 and an 87.0% adjusted gross margin and guided next-quarter revenue to $68.0B, yet its shares fell 6.2% on Friday.',
      },
      {
        tag: 'AI 金融',
        tagEn: 'AI Finance',
        zh: '甲骨文营收 +38% 至 $221 亿、调整后每股收益 $2.04，云基础设施营收 +146% 至 $100 亿，剩余履约义务 $6,380 亿（同比 +$1,150 亿、环比 −$260 亿），当季资本开支 $308 亿、自由现金流 −$244 亿。',
        en: 'Oracle grew revenue 38% to $22.1B with adjusted EPS of $2.04, cloud infrastructure revenue up 146% to $10.0B and remaining performance obligations of $638B — up $115B from a year earlier but down $26B from the prior quarter — while capital spending reached $30.8B and free cash flow was −$24.4B.',
      },
      {
        tag: '消费',
        tagEn: 'Consumer',
        zh: '11 月零售销售（12 月 16 日公布）环比持平于 $7,487 亿、同比 +6.2%，加油站销售 −5.3% 拖累总量，计入 GDP 的对照组 +0.7%；密歇根大学 12 月消费者信心终值 56.4（11 月 51.5）；Nike 营收 −11% 至 $110.2 亿、每股收益 $0.37，大中华区营收 −29%，维持全年指引不变，周五股价约 −6.5%。',
        en: 'November retail sales, released December 16, were flat on the month at $748.7B and up 6.2% from a year earlier, with a 5.3% drop at gasoline stations holding back the total while the control group that feeds into GDP rose 0.7%; final December University of Michigan consumer sentiment was 56.4, up from 51.5 in November; Nike’s revenue fell 11% to $11.02B with EPS of $0.37 and Greater China revenue down 29%, the company reaffirmed its full-year outlook, and the shares fell about 6.5% on Friday.',
      },
      {
        tag: '能源',
        tagEn: 'Energy',
        zh: 'WTI 1 月合约全周 +5.25% 收 $81.25，布伦特 2 月合约 +6.19% 收 $90.02，12 月 17 日至少 8 艘油轮在海湾遇袭，供应担忧重新盖过需求面。',
        en: 'WTI’s January contract rose 5.25% on the week to settle at $81.25 and February Brent rose 6.19% to $90.02, after at least eight tankers were attacked in the Gulf on December 17 and supply worries again outweighed the demand side.',
      },
    ],
  },
  {
    id: '2026-12-14',
    rangeZh: '12/7–12/14',
    rangeEn: '12/7–12/14',
    formulaZh: 'AI 项目融资落地的确定性 ＞ 资本成本 + 融资风险 + 估值要求',
    formulaEn: 'Certainty that AI project financing actually closes > cost of capital + financing risk + valuation demands',
    points: [
      {
        tag: '宏观',
        tagEn: 'Macro',
        zh: '标普 500 全周 −3.16% 收 7,066.17 点，纳指 −2.48% 收 23,587.96 点，道指 −3.48% 收 48,993.88 点，罗素 2000 −4.57% 收 2,646.16 点，为连续第二周下跌；周四标普单日 −2.91%、约 95% 的成分股下跌，周五小幅反弹后标普仍较 10 月 6 日纪录高点低 9.6%。',
        en: 'The S&P 500 fell 3.16% on the week to 7,066.17, the Nasdaq 2.48% to 23,587.96, the Dow 3.48% to 48,993.88 and the Russell 2000 4.57% to 2,646.16 — a second straight weekly loss — with Thursday alone down 2.91% and about 95% of S&P 500 stocks lower, leaving the index 9.6% below its October 6 record even after Friday’s small bounce.',
      },
      {
        tag: '利率',
        tagEn: 'Rates',
        zh: '美联储 12 月 9 日一致投票加息 25bp 至 4.00%–4.25%，点阵图中位把 2027 年底利率上调至 4.6%（9 月为 4.1%）、2027 年核心 PCE 上调至 2.7%（9 月为 2.5%）；12 月 10 日公布的 11 月 CPI 环比 −0.1%、同比 +3.7%，核心环比 +0.2%、同比 +2.9%；10 年期美债收益率（财政部票面曲线）却由 5.01% 降至 4.88%（−13bp，周一、周二收 5.01% 为周内高点，加息当天反而跌 9bp）；CME FedWatch 显示 1 月再加 25bp 的概率约 80%，到 3 月累计加息 50bp 的概率约 51%。',
        en: 'The Fed voted unanimously on December 9 to raise rates 25bp to 4.00%–4.25%, and the median dot lifted the end-2027 rate to 4.6% from 4.1% in September, with 2027 core PCE raised to 2.7% from 2.5%; November CPI, released December 10, fell 0.1% on the month and rose 3.7% from a year earlier, with core up 0.2% and 2.9%; yet the 10-year Treasury yield (Treasury par curve) fell from 5.01% to 4.88% (−13bp; Monday and Tuesday’s 5.01% closes were the week’s high, and it dropped 9bp on the hike day itself), while CME FedWatch put the odds of another 25bp in January near 80% and of 50bp cumulatively by March near 51%.',
      },
      {
        tag: '大盘',
        tagEn: 'Market',
        zh: 'VIX 由 21.67 升至 23.25（全周 +7.3%），周四冲到 26.23，周五单日 −11.4% 回落。',
        en: 'The VIX rose from 21.67 to 23.25 on the week (+7.3%), spiking to 26.23 on Thursday before falling 11.4% on Friday.',
      },
      {
        tag: '轮动',
        tagEn: 'Rotation',
        zh: 'BofA/EPFR 口径（截至 12 月 9 日当周）：全球股票基金净流入 $99 亿，但内部是 ETF 流入 $480 亿、主动基金流出 $380 亿（2025 年 12 月以来最大），货币基金流入 $193 亿，投资级债券基金流出 $61 亿（四周累计 $190 亿，2025 年 4 月以来最大）；板块上只有通信服务上涨（+2.73%），能源 −6.50%、公用事业 −5.85% 垫底。',
        en: 'BofA/EPFR counted $9.9B into global equity funds in the week to December 9, but inside that figure ETFs took in $48B while active funds lost $38B — the largest active outflow since December 2025 — alongside $19.3B into money market funds and $6.1B out of investment-grade bond funds, $19B over four weeks, the most since April 2025; communication services was the only sector to rise (+2.73%), while energy fell 6.50% and utilities 5.85%.',
      },
      {
        tag: 'AI 硬件',
        tagEn: 'AI HW',
        zh: '费半 −2.08% 收 9,167.84 点（周四 −4.69%、周五 +4.24%，单日摆幅都在 3%–5%）；博通营收 +97% 至 $354.4 亿、调整后每股收益 $3.91、AI 半导体营收 +245% 至 $223 亿，一季度营收指引 $387 亿，2027 财年 AI 营收指引由 $1,150 亿上调至 $1,250 亿，周五股价 +8.7%；英伟达全周约 −8%，周五收 $127.53。',
        en: 'The SOX fell 2.08% to 9,167.84, swinging 3% to 5% a day (−4.69% Thursday, +4.24% Friday); Broadcom grew revenue 97% to $35.44B with adjusted EPS of $3.91 and AI semiconductor revenue up 245% to $22.3B, guided first-quarter revenue to $38.7B and raised its fiscal 2027 AI revenue outlook from $115B to $125B, and the shares rose 8.7% on Friday; Nvidia lost about 8% on the week, closing Friday at $127.53.',
      },
      {
        tag: 'AI 金融',
        tagEn: 'AI Finance',
        zh: '英伟达 12 月 9 日补交的 10-Q 显示未来承诺合计 $5,180 亿（其中供应与产能 $3,900 亿），信用担保最大敞口 $1,180 亿（其中 $1,050 亿支持俄亥俄州一处服务 OpenAI 关联方的园区），另有约 $320 亿新云服务承诺以运营商拿到融资为前提；同晚，英伟达支持的 Nscale 因项目融资未落地暂停西弗吉尼亚园区施工，该园区对应 Anthropic 最高 $446 亿的算力协议；Adobe 营收 +11% 至 $68.7 亿、调整后每股收益 $6.38，但 2027 财年营收指引 $279 亿–$281 亿低于市场约 $290 亿的预期。',
        en: 'Nvidia’s delayed 10-Q, filed December 9, put future commitments at $518B — $390B of it supply and capacity — with maximum credit-guarantee exposure of $118B, including $105B backing an Ohio campus serving an OpenAI affiliate, plus about $32B of neocloud commitments contingent on operators securing financing; the same evening Nvidia-backed Nscale paused construction at its West Virginia campus because project financing had not closed, a site tied to an Anthropic compute agreement worth up to $44.6B; Adobe grew revenue 11% to $6.87B with adjusted EPS of $6.38, but guided fiscal 2027 revenue to $27.90B–$28.10B, below the roughly $29B analysts expected.',
      },
      {
        tag: '消费',
        tagEn: 'Consumer',
        zh: 'Costco 总营收 +12.6% 至 $757.7 亿，每股收益 $5.66（其中 $0.73 来自税收与关税退还收益），同店销售 +11.0%，剔除汽油与汇率 +7.7%。',
        en: 'Costco grew total revenue 12.6% to $75.77B and earned $5.66 a share, including $0.73 from tax and tariff-refund benefits, with comparable sales up 11.0%, or 7.7% excluding gasoline and currency.',
      },
      {
        tag: '能源',
        tagEn: 'Energy',
        zh: 'WTI 1 月合约全周 −7.16% 收 $77.20（周五单日 −5.75%），布伦特 2 月合约 −7.49% 收 $84.77（周五 −6.0%，为 8 月以来最低结算价），伊朗局势缓和的预期压过了供应担忧。',
        en: 'WTI’s January contract fell 7.16% on the week to settle at $77.20 (−5.75% on Friday) and February Brent fell 7.49% to $84.77 (−6.0% Friday, its lowest settlement since August), as hopes of de-escalation with Iran outweighed supply worries.',
      },
    ],
  },
  {
    id: '2026-12-07',
    rangeZh: '11/30–12/7',
    rangeEn: '11/30–12/7',
    formulaZh: '非 AI 板块的承接力 ＞ 资本成本 + 融资风险 + 估值要求',
    formulaEn: 'The rest of the market’s ability to carry the load > cost of capital + financing risk + valuation demands',
    points: [
      {
        tag: '宏观',
        tagEn: 'Macro',
        zh: '标普 500 全周 −0.01% 收 7,297.07 点（只比上周五低 0.42 点），纳指 +0.24% 收 24,186.78 点，道指 −0.03% 收 50,760.79 点，罗素 2000 +0.82% 收 2,772.90 点；周一至周四标普涨约 1.5%，周五单日 −1.47% 全部抹平，且周五上涨的成分股仍多于下跌的——卖压集中在 AI 大权重股。',
        en: 'The S&P 500 ended the week at 7,297.07, down 0.01% — just 0.42 points below the prior Friday — with the Nasdaq up 0.24% to 24,186.78, the Dow down 0.03% to 50,760.79 and the Russell 2000 up 0.82% to 2,772.90; a roughly 1.5% gain from Monday through Thursday was erased by Friday’s 1.47% drop, on a day when more S&P stocks still rose than fell, so the selling sat in the big AI names.',
      },
      {
        tag: '利率',
        tagEn: 'Rates',
        zh: '10 年期美债收益率（财政部票面曲线）4.94%→5.01%（+7bp），周四收 5.08% 为周内高点——周二 ISM 制造业 55.4 与职位空缺 773.9 万（2024 年 5 月以来最高）把收益率单日推高 13bp、站上 5%，周五 11 月非农 −0.6 万（预期约 +9 万）、失业率 4.0%、9–10 月合计下修 7.8 万后回落 7bp；12 月 8–9 日加息 25bp 的概率约 95%（50bp 约 5%），到 1 月底累计加息 50bp 的概率约 68%。',
        en: 'The 10-year Treasury yield (Treasury par curve) rose from 4.94% to 5.01% (+7bp), peaking at Thursday’s 5.08% close after Tuesday’s ISM manufacturing reading of 55.4 and 7.739 million job openings — the most since May 2024 — pushed it up 13bp in a day and back above 5%, then fell 7bp Friday when November payrolls dropped by 6,000 against about 90,000 expected, unemployment held at 4.0% and September–October were revised down by a combined 78,000; odds of a 25bp hike on December 8–9 stand near 95% (about 5% for 50bp), and of 50bp cumulatively by the end of January near 68%.',
      },
      {
        tag: '大盘',
        tagEn: 'Market',
        zh: 'VIX 由 23.81 跌至 21.67（全周 −9.0%），但周五单日 +17.4%（由周四 18.46 跳升），重新站上 20。',
        en: 'The VIX fell from 23.81 to 21.67 on the week (−9.0%), but jumped 17.4% on Friday alone, from Thursday’s 18.46, back above 20.',
      },
      {
        tag: '轮动',
        tagEn: 'Rotation',
        zh: 'BofA/EPFR 口径（截至 12 月 2 日当周）：全球股票基金净流入 $220 亿、债券基金净流出 $120 亿（连续第三周）、货币基金净流入 $963 亿；板块上工业 +3.07%、能源 +2.01% 领涨，金融 −1.24% 垫底，等权重标普 +0.64%，跑赢市值加权的 −0.01%。',
        en: 'BofA/EPFR counted $22B into global equity funds in the week to December 2, $12B out of bond funds — a third straight weekly outflow — and $96.3B into money market funds; industrials led the sectors at +3.07% and energy added 2.01% while financials lagged at −1.24%, and the equal-weight S&P 500 gained 0.64% against the cap-weighted index’s 0.01% loss.',
      },
      {
        tag: 'AI 硬件',
        tagEn: 'AI HW',
        zh: '费半 +1.91% 收 9,362.48 点（Nasdaq 官方序列），周四刚收上 10,002.29 点，周五单日 −6.40%；英伟达全周 −7.76% 收 $138.81（周五 −7.81%），盘后提交 10-Q 延期通知，称发现内部控制重大缺陷、拟在 12 月 9 日前申报；Marvell 营收 +52% 至 $31.55 亿、调整后每股收益 $1.11、四季度营收指引 $39 亿。',
        en: 'The SOX rose 1.91% to 9,362.48 (Nasdaq official series) after closing Thursday at 10,002.29, then fell 6.40% on Friday; Nvidia lost 7.76% on the week to $138.81 (−7.81% Friday) and after the close filed a late notice for its 10-Q, citing material weaknesses in internal controls and saying it intends to file by December 9; Marvell grew revenue 52% to $3.155B with adjusted EPS of $1.11 and guided fourth-quarter revenue to $3.9B.',
      },
      {
        tag: 'AI 金融',
        tagEn: 'AI Finance',
        zh: 'Salesforce 营收 +13% 至 $116 亿、调整后每股收益 $4.14（预期 $3.45），上调全年营收指引中点；Snowflake 产品营收 +45% 至 $16.82 亿、总营收 +43% 至 $17.35 亿，调整后每股收益 $0.57 略低于预期 $0.60，全年产品营收指引上调至 $62.32 亿；与此同时，《华尔街日报》称 OpenAI 11 月年化营收约 $500 亿，较内部四季度目标低近 20%。',
        en: 'Salesforce grew revenue 13% to $11.6B with adjusted EPS of $4.14 against $3.45 expected and raised the midpoint of its full-year revenue guide, while Snowflake’s product revenue rose 45% to $1.682B and total revenue 43% to $1.735B, with adjusted EPS of $0.57 just under the $0.60 expected and full-year product revenue guidance raised to $6.232B; against that, the Wall Street Journal reported OpenAI ended November at about a $50B annualized revenue pace, nearly 20% below its internal fourth-quarter target.',
      },
      {
        tag: '消费',
        tagEn: 'Consumer',
        zh: 'Kroger 调整后每股收益 $1.23、销售额 +3.0% 至 $348.7 亿，但剔除燃油的同店销售只 +0.1%；Dollar General 每股收益 $1.49、净销售额 +4.5% 至 $111.3 亿、同店 +3.1%；Ulta 每股收益 $5.90、销售额 +7.8% 至 $30.8 亿、同店 +5.8%。',
        en: 'Kroger earned an adjusted $1.23 a share on sales up 3.0% to $34.87B, though identical sales excluding fuel rose just 0.1%; Dollar General earned $1.49 a share with net sales up 4.5% to $11.13B and same-store sales up 3.1%; Ulta earned $5.90 a share on sales up 7.8% to $3.08B, with comparable sales up 5.8%.',
      },
      {
        tag: '能源',
        tagEn: 'Energy',
        zh: 'WTI 1 月合约基本持平、收 $83.15（周五 −1.43%），布伦特 2 月合约收 $91.63（周五 −1.4%）；美国原油库存连续第四周增加、2027 年供应过剩担忧压过霍尔木兹海峡油轮遇袭消息，周四两油已分别跌 3.0% 与 2.5%。',
        en: 'WTI’s January contract settled essentially flat at $83.15 (−1.43% on Friday) and February Brent at $91.63 (−1.4% Friday), as a fourth straight weekly build in U.S. crude inventories and fears of a 2027 supply surplus outweighed tanker-attack headlines from the Strait of Hormuz; both benchmarks had already fallen on Thursday, WTI by 3.0% and Brent by 2.5%.',
      },
    ],
  },
  {
    id: '2026-11-30',
    rangeZh: '11/23–11/30',
    rangeEn: '11/23–11/30',
    formulaZh: 'AI 需求兑现的速度 ＞ 资本成本 + 融资风险 + 估值要求',
    formulaEn: 'The speed at which AI demand pays off > cost of capital + financing risk + valuation demands',
    points: [
      {
        tag: '宏观',
        tagEn: 'Macro',
        zh: '标普 500 全周 +5.60% 收 7,297.49 点（4 月以来最佳一周），纳指 +6.68% 收 24,129.50 点，道指 +5.46% 收 50,774.94 点（2022 年 10 月以来最佳一周），罗素 2000 +6.53% 收 2,750.30 点；周一在英伟达复任 CEO 的消息下大涨（标普 +4.73%、纳指 +6.51%，均为 4 月以来最佳单日），周二周三回吐、周四感恩节休市、周五半日 +1.60%；标普仍较 10 月 6 日纪录高点低 6.7%。',
        en: 'The S&P 500 gained 5.60% to 7,297.49 — its best week since April 2025 — with the Nasdaq up 6.68% to 24,129.50, the Dow 5.46% to 50,774.94 (best since October 2022) and the Russell 2000 6.53% to 2,750.30; Monday surged on Nvidia\'s CEO reinstatement (S&P +4.73%, Nasdaq +6.51%, both best days since April), Tuesday and Wednesday gave some back, markets closed Thursday for Thanksgiving, and Friday\'s half session added 1.60%; the S&P still sits 6.7% below its October 6 record.',
      },
      {
        tag: '利率',
        tagEn: 'Rates',
        zh: '10 年期美债收益率 4.92%→4.94%（+2bp，周内高点就是周五收盘；周三曾跌到 4.85%、盘中约 4.81% 的十周低点，周五股权反弹 +9bp 抹去避险买盘）；12 月 8–9 日加息 25bp 的概率约 98%（11 月 20 日为 96.9%），1 月再加 25bp 的概率约 64–65%（一周前约 51%）；推手是周三的 Q3 GDP 二估 4.3%（初值 3.4%）与 10 月 PCE 同比 3.8%、核心 3.3%（2023 年 11 月以来最高）。',
        en: 'The 10-year Treasury yield edged from 4.92% to 4.94% (+2bp, with Friday\'s close the week\'s high after a dip to 4.85% — about 4.81% intraday, a 10-week low — on Wednesday, then +9bp Friday as the equity rally unwound safe-haven buying); odds of a 25bp hike on December 8–9 stand near 98% (96.9% on November 20), and of another 25bp in January at 64–65% (about 51% a week earlier); the driver was Wednesday\'s data — Q3 GDP revised up to 4.3% from 3.4% and October PCE at 3.8% YoY with core at 3.3%, its highest since November 2023.',
      },
      {
        tag: '大盘',
        tagEn: 'Market',
        zh: 'VIX 由 35.89 跌至 23.81（−34%，2021 年 12 月以来最大单周跌幅），周五单日 −15.8%，为 11 月 16 日以来最低收盘；期限结构不再倒挂（VIX 23.81 对三个月 23.82）。',
        en: 'The VIX fell from 35.89 to 23.81 (−34%, its steepest weekly drop since December 2021), down 15.8% on Friday alone to its lowest close since November 16, and the curve stopped being inverted (VIX 23.81 against 23.82 for the three-month measure).',
      },
      {
        tag: '轮动',
        tagEn: 'Rotation',
        zh: 'EPFR 口径（截至 11 月 25 日当周）：全球股票基金净流入 $630 亿、美股 +$234 亿、中国 ETF +$283 亿（占新兴市场股票基金流入的 77%）；科技领涨反弹（XLK +7.5%、半导体 ETF SMH +10.0%），周五 11 个板块全涨。',
        en: 'EPFR counted $63.0B into global equity funds in the week to November 25 — $23.4B into US equities and $28.3B into Chinese ETFs, 77% of emerging-market equity inflows — while tech led the rebound (XLK +7.5%, semiconductor ETF SMH +10.0%) and all eleven sectors rose on Friday.',
      },
      {
        tag: 'AI 硬件',
        tagEn: 'AI HW',
        zh: '费半 +9.25% 收 9,186.71 点（Nasdaq 官方序列，周五单日 +4.69%）；英伟达全周 +19.9% 收 $150.49——周一董事会全票复任黄仁勋为 CEO 后单日 +31.48% 至 $165.05（2003 年以来最佳单日、单日市值增加约 $9,520 亿）；戴尔营收 +103% 至 $549 亿、调整后每股收益 $9.45（预期 $6.60）、AI 服务器在手订单 $1,323 亿、全年营收指引上调至 $2,020 亿，但股价周三仍随大盘回落；惠普企业财报超预期（每股收益 $1.43、营收 $145 亿、+50%）却因毛利率环比下滑 220bp、周二跌 16.3%。',
        en: 'The SOX rose 9.25% to 9,186.71 (Nasdaq official series; +4.69% on Friday alone); Nvidia gained 19.9% on the week to $150.49 after Monday\'s 31.48% jump to $165.05 — its best day since 2003, adding about $952B of market value — when the board unanimously reinstated Jensen Huang as CEO; Dell grew revenue 103% to $54.9B with adjusted EPS of $9.45 vs $6.60 expected, a $132.3B AI server backlog and a raised full-year revenue guide to $202B, yet the shares still fell on Wednesday; HPE beat (EPS $1.43, revenue $14.5B, +50%) but dropped 16.3% on Tuesday after gross margin fell 220bp from the prior quarter.',
      },
      {
        tag: 'AI 金融',
        tagEn: 'AI Finance',
        zh: '内存涨价两面开花：边缘 AI 芯片商 Ambarella 把四季度指引砍到 $7000–7500 万（预期 $1.12 亿），归因于内存涨价与供应短缺；同一紧缺推高存储股，周五 Sandisk +15.96%、美光 +7.6%；Anthropic 周五 +10.98%；CrowdStrike 财报双超（每股收益 $0.34、营收 $16 亿）周一仍跌 8.9%。',
        en: 'Memory inflation cut both ways: edge-AI chipmaker Ambarella cut its Q4 guide to $70–75M (vs $112M expected), blaming rising memory prices and supply shortages, while the same tightness lifted storage names — Sandisk +15.96% and Micron +7.6% on Friday; Anthropic rose 10.98% on Friday, and CrowdStrike fell 8.9% on Monday despite beating on both lines (EPS $0.34, revenue $1.6B).',
      },
      {
        tag: '消费',
        tagEn: 'Consumer',
        zh: '10 月个人收入 +0.7%、支出 +0.3%（实际几乎零增长）、储蓄率 4.1%；世界大型企业联合会消费者信心 +11.4 至 103.3（2025 年 1 月以来最高）；10 月新屋销售 +14.2% 至 70.1 万套；亚马逊周五 +3.96%，机构称黑色星期五线上需求强劲。',
        en: 'October personal income rose 0.7% and spending 0.3% (near-zero in real terms), with the saving rate at 4.1%; the Conference Board\'s consumer confidence index jumped 11.4 points to 103.3, its highest since January 2025; October new-home sales rose 14.2% to a 701,000 annual rate; Amazon gained 3.96% on Friday on strong Black Friday online demand.',
      },
      {
        tag: '能源',
        tagEn: 'Energy',
        zh: 'WTI 1 月合约收 $83.08（全周 −0.40%，连续第四周下跌）、布伦特 1 月合约 $95.44（+3.10%，11 月首次周涨），驱动是霍尔木兹海峡油轮遇袭与沙特能源设施遇袭重燃中东供应担忧；OPEC+ 周日开会定 2027 年产量。',
        en: 'WTI\'s January contract settled at $83.08 (−0.40% on the week, a fourth straight weekly loss) while January Brent settled at $95.44 (+3.10%, its first weekly gain in November), as attacks on tankers in the Strait of Hormuz and on Saudi energy facilities revived Middle East supply fears; OPEC+ meets Sunday to set 2027 output.',
      },
    ],
  },
  {
    id: '2026-11-23',
    rangeZh: '11/16–11/23',
    rangeEn: '11/16–11/23',
    formulaZh: 'AI 投入的回报证明 ＞ 资本成本 + 融资风险 + 估值要求',
    formulaEn: 'Proof that AI spending pays > cost of capital + financing risk + valuation demands',
    points: [
      {
        tag: '宏观',
        tagEn: 'Macro',
        zh: '标普 500 全周 −8.61% 收 6,910.39 点（4 月以来最差一周、较 10 月 6 日纪录高点低 11.6%，进入修正区间），纳指 −10.02% 收 22,617.73 点（2020 年 3 月以来最差一周、年内转负），道指 −8.02%、罗素 2000 −7.48%；标普连跌七个交易日，为 2020 年 2 月以来最长连跌。',
        en: 'The S&P 500 fell 8.61% to 6,910.39 — its worst week since April 2025 and 11.6% below its October 6 record, in correction territory — while the Nasdaq dropped 10.02% to 22,617.73, its worst week since March 2020 and negative for 2026; the Dow lost 8.02% and the Russell 2000 7.48%, and the S&P fell for a seventh straight session, its longest losing run since February 2020.',
      },
      {
        tag: '利率',
        tagEn: 'Rates',
        zh: '10 年期美债收益率 5.15%→4.92%（−23bp，五个交易日天天跌，4 月以来最大单周跌幅），周内高点为周一的 5.12%——周初承接 10 月 CPI 偏热的定价，随后股市抛售引发避险买盘；10 月 FOMC 纪要显示"几乎所有"官员认为进一步加息可能合适，12 月加息 25bp 的概率由 11 月 13 日的 88.5% 升至约 97%，+50bp 的尾部则由 11.5% 归零，1 月再加 25bp 的概率约 60%。',
        en: 'The 10-year Treasury yield fell from 5.15% to 4.92% (−23bp, down all five sessions, its biggest weekly drop since April), with the week\'s high at 5.12% on Monday — opening on hot October CPI pricing, then pulled down by safe-haven buying as equities sold off; the October FOMC minutes showed "almost all" officials saw further hikes as likely appropriate, December 25bp odds rose from 88.5% (Nov 13) to about 97%, the 50bp tail fell from 11.5% to about zero, and January odds for another 25bp sit near 60%.',
      },
      {
        tag: '大盘',
        tagEn: 'Market',
        zh: 'VIX 由 19.30 升至 35.89（+86%，盘中一度触及 40.03），为 4 月以来最高收盘；标普 500 成分股 471 只下跌、仅 31 只上涨。',
        en: 'The VIX jumped from 19.30 to 35.89 (+86%, touching 40.03 intraday), its highest close since April 2025; 471 of the S&P 500\'s stocks fell and only 31 rose.',
      },
      {
        tag: '轮动',
        tagEn: 'Rotation',
        zh: 'BofA/EPFR 口径：全球股票基金逆势净流入 $666 亿（美股成长型 +$91 亿、2024 年 12 月以来最大单周流入；科技基金 +$54 亿、连续第八周流入），债券基金却净流出 $74 亿（2025 年 4 月以来首次）、新兴市场债 −$75 亿；周五只有必需消费等防御板块收涨（AT&T +2.11%、联合健康 +2.84%、沃尔玛 +1.52%）。',
        en: 'BofA/EPFR counted $66.6B into global equity funds despite the selloff (US growth +$9.1B, the biggest weekly inflow since December 2024; tech +$5.4B, an eighth straight week of inflows), while bond funds lost $7.4B — their first outflow since April 2025 — and emerging-market debt shed $7.5B; on Friday only defensive names rose (AT&T +2.11%, UnitedHealth +2.84%, Walmart +1.52%).',
      },
      {
        tag: 'AI 硬件',
        tagEn: 'AI HW',
        zh: '费半 −17.13% 收 8,408.59 点（Nasdaq 官方序列，2001 年 9 月以来最差一周、较 6 月 22 日纪录高点低 42.5%）；英伟达全周 −22.92% 收 $125.53——三季度营收 $115.8B（+103%）、数据中心 $107.6B（+110%）、非 GAAP 每股收益 $2.68（+111%）、四季度指引 $130B 全部超预期仍被抛售，周五单日 −14.01%（路透称 SEC 正审查其会计问题），财报同时披露约 $1,180 亿财务担保。',
        en: 'The SOX fell 17.13% to 8,408.59 (Nasdaq official series) — its worst week since September 2001 and 42.5% below its June 22 record; Nvidia lost 22.92% to $125.53 even though Q3 revenue hit $115.8B (+103%), data-center revenue $107.6B (+110%), non-GAAP EPS $2.68 (+111%) and Q4 guidance came in at $130B — Friday alone it fell 14.01% after Reuters reported the SEC is examining its accounting, and the earnings release disclosed about $118B in financial guarantees.',
      },
      {
        tag: 'AI 金融',
        tagEn: 'AI Finance',
        zh: 'Anthropic 周四上市：发行价 $83、开盘 $111.50、收盘 $97.17（+17%），$810 亿募资规模为有记录以来最大 IPO；周五随大盘回落约 9% 至 $89 附近。',
        en: 'Anthropic listed Thursday at $83, opened at $111.50 and closed at $97.17 (+17%) in an $81B offering, the largest listing on record; it fell about 9% on Friday to around $89.',
      },
      {
        tag: '消费',
        tagEn: 'Consumer',
        zh: '10 月零售销售环比 +0.2% 至 $7,482 亿（人口普查局，符合预期、9 月为 +0.8%，不含汽车 +0.6%），但 10 月 CPI 环比 +0.4%，实际销售大概率下滑；沃尔玛三季度营收 $1,888 亿（+5.2%）、调整后每股收益 $0.65 并上调全年指引，Target 同店销售 +5.6%（五年多来最佳）、销售额 $271 亿（+7.1%）、每股收益 $2.65（预期 $2.07，含 $3.01 亿一次性关税退款、约 +$0.50）。',
        en: 'October retail sales rose 0.2% to $748.2B (Census, in line with consensus after September\'s +0.8%; +0.6% ex-autos), but with October CPI up 0.4% on the month, real sales likely fell; Walmart\'s Q3 revenue grew 5.2% to $188.8B with adjusted EPS of $0.65 and a raised full-year guide, while Target\'s comparable sales rose 5.6% — its best in over five years — on $27.1B of sales (+7.1%) and EPS of $2.65 vs $2.07 expected, including a $301M one-time tariff refund worth about $0.50.',
      },
      {
        tag: '能源',
        tagEn: 'Energy',
        zh: 'WTI 12 月合约收 $83.98（−5.17%）、布伦特 1 月合约 $92.57（−3.41%），连续第三周下跌，驱动是 IEA 的供应过剩展望与霍尔木兹原油运输恢复；周五因霍尔木兹附近油轮起火与感恩节前空头回补反弹；EIA 原油库存一周 +340 万桶至 4.178 亿桶。',
        en: 'WTI\'s December contract settled at $83.98 (−5.17%) and January Brent at $92.57 (−3.41%), a third straight weekly decline on the IEA\'s surplus outlook and recovering Hormuz shipments; Friday bounced on a tanker fire near Hormuz and pre-Thanksgiving short-covering, and EIA crude stocks rose 3.4M barrels to 417.8M.',
      },
    ],
  },
  {
    id: '2026-11-16',
    rangeZh: '11/09–11/16',
    rangeEn: '11/09–11/16',
    formulaZh: '被财报证实的 AI 需求兑现速度 ＞ 通胀重新定价后的资本成本 + 融资风险 + 估值要求',
    formulaEn: 'AI demand payoff, verified by earnings, outrunning its repriced cost of capital + financing risk + valuation demands',
    points: [
      {
        tag: '宏观',
        tagEn: 'Macro',
        zh: '10 月 CPI 环比 +0.4%（预期 +0.3%）、核心 +0.3%（连续第三个月），且因 2025 年停摆缺基数、无官方同比；10 月 PPI 环比 +0.3%、同比 +6.5% 为 2022 年 11 月以来最高；申领失业金 200K，连续第九周不高于 20 万——通胀黏、就业紧，两份报告都指向加息而非降息。',
        en: 'October CPI rose 0.4% on the month (0.3% expected) with core up 0.3% for a third straight month, and no official YoY figure exists because the 2025 shutdown left no base; October PPI rose 0.3% MoM and 6.5% YoY, the highest since November 2022; jobless claims held at 200K, a ninth straight week at or below that mark — sticky inflation and a tight labor market, with both reports pointing to hikes, not cuts.',
      },
      {
        tag: '利率',
        tagEn: 'Rates',
        zh: '10 年期收 5.15%（一周前 4.86%，+29bp，19 个月来最大单周涨幅），盘中高点约 5.17%；2 年期 +37bp 至 4.88%、30 年期 +21bp 至 5.47%；12 月加息 25bp 的概率由 76.3% 升至约 88.5%（11/14 CME 口径），「维持不变」的概率被清零，+50bp 的尾部以 11.5% 进入定价。',
        en: 'The 10-year closed at 5.15% (4.86% a week earlier, +29bp, its biggest weekly jump in 19 months) with an intraday high near 5.17%; the 2-year rose 37bp to 4.88% and the 30-year 21bp to 5.47%; odds of a 25bp December hike climbed from 76.3% to about 88.5% (CME, Nov 14), the "no change" outcome was priced to zero, and a 50bp tail entered at 11.5%.',
      },
      {
        tag: '大盘',
        tagEn: 'Market',
        zh: '标普 +2.51%、纳指 +2.27%、道指 +2.07%、罗素 +1.32%，均为 8 月以来最佳单周、五周来首次上涨；但周五标普 −0.40%、纳指 −0.91%，只有道指独涨——周一的大反弹、周四的换帅、周五的芯片回吐，涨的是反弹，不是趋势确认。',
        en: 'The S&P gained 2.51%, the Nasdaq 2.27%, the Dow 2.07% and the Russell 2000 1.32% — the best week since August and the first gain in five weeks; yet on Friday the S&P fell 0.40% and the Nasdaq 0.91% with only the Dow up — Monday\'s surge, Thursday\'s CEO shock and Friday\'s chip give-back add up to a rebound, not a confirmed trend.',
      },
      {
        tag: '轮动',
        tagEn: 'Rotation',
        zh: '11 只板块基金全周全涨，能源 XLE +5.4% 领涨；LSEG Lipper 口径：全球股票基金净流入 $509.9 亿（9 月 23 日以来最大），欧洲股票基金 +$351.3 亿（2021 年 6 月以来最大），科技基金 +$26.2 亿；债券基金转为净流出、货币市场基金 −$374.8 亿——钱正从债与现金回流股票；VIX 周五收 19.30（FRED/Cboe 序列），较上周五 25.64 大幅回落。',
        en: 'All eleven sector funds rose, with energy (XLE) leading at +5.4%; LSEG Lipper counted $50.99B into global equity funds, the most since September 23, with European equity funds taking $35.13B (most since June 2021) and tech funds $2.62B; bond funds flipped to outflows and money-market funds shed $37.48B — money is rotating out of bonds and cash back into equities, and the VIX closed Friday at 19.30 (FRED/Cboe series), well down from 25.64 a week earlier.',
      },
      {
        tag: 'AI 硬件',
        tagEn: 'AI HW',
        zh: '费半全周 +8.05%（周三摸高 10,564 点、周五回落到 10,146 点，Nasdaq 官方序列）；应用材料营收 +53%、非 GAAP 每股收益 +92%，并首判 2027 年晶圆厂设备增长超 30%，思科把超大规模 AI 基础设施收入目标上调到 $90 亿；但 NVDA 全周 −12.75%——硬件需求被证实，龙头的领导力风险被单独定价。',
        en: 'The SOX rose 8.05% (touching 10,564 on Wednesday before easing to 10,146 on Friday, Nasdaq official series); Applied Materials grew revenue 53% with non-GAAP EPS up 92% and called for wafer-fab equipment growth above 30% in 2027, while Cisco raised its hyperscaler AI infrastructure revenue target to $9B; Nvidia still lost 12.75% on the week — hardware demand was verified, and the leader\'s leadership risk was priced separately.',
      },
      {
        tag: 'AI 金融',
        tagEn: 'AI Finance',
        zh: 'CoreWeave 营收 +168% 至 $36.6 亿、在手订单 $1,325 亿，但净亏 $7.09 亿、净利息支出 $8.46 亿、资本开支指引 $370–390 亿；Nebius 营收 +571% 至 $9.81 亿，却把 2026 年营收指引落到区间低端、资本开支上调到约 $270 亿，股价当日 −16.8%——10 年期 5.15% 之下，市场开始向 AI 云要合同兑现与融资可持续性。',
        en: 'CoreWeave grew revenue 168% to $3.66B with a $132.5B backlog, but lost $709M with $846M of net interest expense and a $37–39B capex guide; Nebius grew revenue 571% to $980.8M yet guided 2026 revenue to the low end and capex up to about $27B, and the stock fell 16.8% that day — with the 10-year at 5.15%, the market has started asking AI clouds for contract delivery and financing durability, not just growth.',
      },
      {
        tag: '消费',
        tagEn: 'Consumer',
        zh: '本周无零售销售数据（10 月零售销售 11/17 才公布），消费侧只有间接信号：油价连续第二周下跌给钱包让出空间，但 CPI 环比 +0.4% 与 PPI 同比 6.5% 说明压力在物价端，不在就业端。',
        en: 'There was no retail-sales print this week (October\'s arrives Nov 17), so the consumer read is indirect: a second straight weekly drop in oil freed up some wallet room, but CPI at +0.4% on the month and PPI at +6.5% YoY say the pressure sits in prices, not in jobs.',
      },
      {
        tag: '能源',
        tagEn: 'Energy',
        zh: 'WTI 收 $88.56（全周 −2.50%）、布伦特 1 月合约 $95.84（−2.52%），连续第二周下跌，驱动是美–伊和平提案进展与 IEA 警告四季度重回供应过剩（供应高出需求约 170 万桶/日）；能源股却全周领涨——油价跌、能源股涨，分化本身就是本周轮动的注脚。',
        en: 'WTI settled at $88.56 (−2.50%) and January Brent at $95.84 (−2.52%), a second straight weekly decline, driven by progress on a Qatar-mediated US–Iran proposal and an IEA warning that Q4 flips back to oversupply (supply about 1.7M barrels/day above demand); energy stocks led the week anyway — oil down, energy shares up, and that split is the week\'s rotation in miniature.',
      },
    ],
  },
  {
    id: '2026-11-09',
    rangeZh: '11/02–11/09',
    rangeEn: '11/02–11/09',
    formulaZh: 'AI 需求兑现的速度与广度 ＞ 被大选与油价重塑的资本成本 + 融资风险 + 估值要求',
    formulaEn: 'Verified speed and breadth of AI demand payoff > cost of capital (reshaped by the election and the oil crash) + financing risk + valuation demands',
    points: [
      {
        tag: '宏观',
        tagEn: 'Macro',
        zh: '10 月非农 +165K（约为预期的三倍），失业率 4.1%，平均时薪环比 +0.4%、同比 +3.1%；申领失业金 189K 追平 57 年低位，Q3 劳动生产率 +3.6%——增长强、就业紧，而 ISM 服务业价格指数 73.0 显示通胀仍黏。',
        en: 'October payrolls added 165K (about triple the consensus) with unemployment at 4.1% and average hourly pay +0.4% on the month, +3.1% on the year; jobless claims matched a 57-year low at 189K and Q3 productivity rose 3.6% — strong growth and a tight labor market, while the ISM services prices index at 73.0 said inflation is still sticky.',
      },
      {
        tag: '利率',
        tagEn: 'Rates',
        zh: '10 年期收 4.86%（一周前 4.94%），周内高点在大选日 4.95%、低点周四 4.84%（9 月 9 日以来最低）；12 月加息 25bp 的押注在非农后升到 76.8%；英央行同周加息 25bp 至 4.00%，为 2023 年 8 月以来首次。',
        en: 'The 10-year closed at 4.86% (4.94% a week earlier), peaking at 4.95% on Election Day and dipping to 4.84% on Thursday, its lowest since September 9; odds of a 25bp December hike rose to 76.8% after payrolls, and the Bank of England hiked 25bp to 4.00% the same week, its first increase since August 2023.',
      },
      {
        tag: '大盘',
        tagEn: 'Market',
        zh: '标普 −2.68%、纳指 −3.37%（连续第四周下跌、6 月以来最差单周）、道指 −0.94%、罗素 2000 −2.05%；周四标普 −4.36%、纳指 −5.52% 均为 4 月以来最差单日，一日抹去约 $3 万亿市值；纳指较 10 月纪录高点低 10.9%，进入修正区间。',
        en: 'The S&P 500 fell 2.68% and the Nasdaq 3.37% (a fourth straight weekly loss and the worst week since June), the Dow 0.94% and the Russell 2000 2.05%; Thursday\'s −4.36% and −5.52% drops were the worst single days since April and erased roughly $3 trillion of market value, leaving the Nasdaq 10.9% below its October record — in correction territory.',
      },
      {
        tag: '轮动',
        tagEn: 'Rotation',
        zh: '能源 XLE 约 −11% 为最差板块、科技约 −7%，金融 +1.15% 领涨；LSEG Lipper 口径：全球股票基金净流入 $386.3 亿（连续第七周），但科技基金仅 +$6.24 亿、为三周低点，货币市场基金 +$1,727 亿为 2020 年 4 月以来最大——钱在进场，但不在追 AI。',
        en: 'Energy (XLE) was the worst sector at about −11% and tech fell about 7% while financials led at +1.15%; LSEG Lipper counted $38.63B into global equity funds (a seventh straight week of inflows) but only $623.6M into tech funds, a three-week low, while money-market funds took in $172.7B, the most since April 2020 — money is coming in, just not chasing AI.',
      },
      {
        tag: 'AI 硬件',
        tagEn: 'AI HW',
        zh: '费半全周 −12.15%，周四 −12.25% 为 2020 年 3 月以来最差单日；驱动是政治不是需求——民主党横扫中期选举后，市场开始给数据中心建设定监管天花板（高盛估计约 45% 的规划美国算力可能受新当选州长限制）；AMD 财报大超预期（数据中心 +97%、Q4 指引约 $170 亿）本周仍跌约 17%。',
        en: 'The SOX lost 12.15% on the week, with Thursday\'s −12.25% its worst day since March 2020; the driver was politics, not demand — after the Democratic midterm sweep, markets began pricing a regulatory ceiling on data-center builds (Goldman Sachs estimates about 45% of planned US compute capacity could face limits from newly elected governors), and AMD fell about 17% on the week despite a big earnings beat (data-center revenue +97%, Q4 guide about $17B).',
      },
      {
        tag: 'AI 金融',
        tagEn: 'AI Finance',
        zh: '内存涨价开始吃利润：苹果把 12 月季度毛利率指引给到 45%–46% 并归因于内存成本，高通手机芯片收入 −26%、股价周四 −9%；Palantir 收入 +96%，但新签合同总额仅 +6%、剩余履约义务持平，股价照跌——市场开始向 AI 要合同，不只看收入增速。',
        en: 'Memory inflation started eating margins: Apple guided December-quarter gross margin to 45%–46% and blamed memory costs, Qualcomm\'s handset chip revenue fell 26% and the stock dropped 9% on Thursday; Palantir grew revenue 96% but total contract value rose only 6% with remaining performance obligations flat, and the stock still fell — the market has started asking AI for signed contracts, not just growth rates.',
      },
      {
        tag: '消费',
        tagEn: 'Consumer',
        zh: 'iPhone 收入创纪录 $575.8 亿（+17.5%），与高通手机芯片 −26% 形成对照——消费电子的需求还在，但利润正被成本与供应链重新分配；油价全周跌约 13% 给钱包让出空间，时薪同比 +3.1% 与服务价格指数 73.0 仍在拉锯。',
        en: 'iPhone revenue hit a record $57.58B (+17.5%) against Qualcomm\'s 26% drop in handset chips — consumer electronics demand is intact, but costs and the supply chain are re-slicing the profit; oil\'s roughly 13% weekly drop freed up wallet room, even as 3.1% YoY pay growth and a services prices index of 73.0 kept pulling the other way.',
      },
      {
        tag: '能源',
        tagEn: 'Energy',
        zh: 'WTI 收 $90.83（全周 −12.76%）、布伦特 1 月合约 $98.32（−13.32%），为 2020 年 4 月以来最大单周跌幅；驱动是选举结果打开美–伊谈判窗口、战争溢价出清——油价本应松动通胀预期，本周却被 AI 监管担忧与加息押注回升盖过；VIX 周五收 25.64（FRED/Cboe 序列）。',
        en: 'WTI settled at $90.83 (−12.76% on the week) and January Brent at $98.32 (−13.32%), the biggest weekly drop since April 2020, as the election result opened a US–Iran negotiating window and the war premium drained out; cheaper oil should have eased inflation expectations, but this week AI-regulation fears and reviving hike odds drowned it out, and the VIX closed Friday at 25.64 (FRED/Cboe series).',
      },
    ],
  },
  {
    id: '2026-11-02',
    rangeZh: '10/26–11/02',
    rangeEn: '10/26–11/02',
    formulaZh: 'AI 资本开支的回报兑现度 ＞ 被油价与通胀顶住的资本成本 + 融资风险 + 估值要求',
    formulaEn: 'Verified payoff of AI capex > cost of capital (held up by oil and inflation) + financing risk + valuation demands',
    points: [
      {
        tag: '宏观',
        tagEn: 'Macro',
        zh: 'Q3 GDP 初值 +3.4% 年化（超预期；消费 +3.8%、设备投资 +20.9% 为 2020Q3 以来最快），9 月 PCE +3.6% 同比、核心 +3.1%——增长强、通胀黏；申领失业金 19.4 万（近 60 年低位），消费者信心 91.7 大超预期的 80.5。',
        en: 'Q3 GDP printed +3.4% annualized (above consensus; consumption +3.8%, equipment investment +20.9%, fastest since 2020Q3) while September PCE ran +3.6% YoY with core at +3.1% — strong growth, sticky inflation; jobless claims fell to 194K (near a 60-year low) and consumer confidence jumped to 91.7 vs 80.5 expected.',
      },
      {
        tag: '利率',
        tagEn: 'Rates',
        zh: 'FOMC 10–2 鹰派按兵不动（3.75%–4.00%，Cook、Hammack 要求立即加息），经济上调为"strong"，Warsh 拒绝对 12 月给指引并宣布 2027 年起一年一次会议改为战略专场；12 月加息押注 75%–87%，10 年期周三触 5.05% 后回落至 4.94%（一周前 4.99%）。',
        en: 'The FOMC held 3.75%–4.00% in a hawkish 10–2 vote (Cook and Hammack wanted a hike now), upgraded growth to "strong", Warsh gave no December guidance and announced one 2027 meeting becomes strategy-only; December hike odds ran 75%–87% while the 10Y touched 5.05% Wednesday then eased to 4.94% (4.99% a week earlier).',
      },
      {
        tag: '大盘',
        tagEn: 'Market',
        zh: '全周记分牌：标普 −0.57%、纳指 −2.00%（10 月整月 −5.3%，2025 年 3 月以来最差）、道指 −0.85%、罗素 2000 +1.29%、费半 −0.84%；连续三周下跌（3 月以来最长），上周五纳指 −2.86% 为 6 月以来最差单日。',
        en: 'The weekly scoreboard: S&P 500 −0.57%, Nasdaq −2.00% (−5.3% for October, worst month since March 2025), Dow −0.85%, Russell 2000 +1.29%, SOX −0.84%; a third straight weekly decline (longest since March), with Friday’s −2.86% the Nasdaq’s worst day since June.',
      },
      {
        tag: '轮动',
        tagEn: 'Rotation',
        zh: '钱从大票科技流向防御与小票：医疗保健 +3.12% 为本周最佳板块、能源周五 +1.91%、罗素连涨两周，vs 通信服务 −5.53%、科技 −2%；BofA 客户连续第二周净卖出美股（$3.5B，通信服务领衔流出）。',
        en: 'Money rotated from big tech into defensives and small caps: health care +3.12% led the week, energy +1.91% on Friday, Russell up a second straight week — vs communication services −5.53% and tech −2%; BofA clients net-sold US equities a second straight week ($3.5B, led by communication services).',
      },
      {
        tag: 'AI 硬件',
        tagEn: 'AI HW',
        zh: '费半全周 −0.84%、周五单日 −7.20%：英特尔 Q4 指引崩塌（营收中点 $15.5B vs 预期 $17.1B），股价 −28.6%（1974 年以来最差单日），AMD −10.9%、台积电 −5.95%；但英特尔数据中心收入 +78%——跌的是 PC 敞口，不是 AI 需求。',
        en: 'The SOX fell −0.84% on the week and −7.20% on Friday: Intel’s Q4 guide collapsed (revenue midpoint $15.5B vs $17.1B expected), the stock −28.6% (worst day since 1974), AMD −10.9%, TSMC −5.95%; yet Intel’s data-center revenue rose 78% — what sold off is PC exposure, not AI demand.',
      },
      {
        tag: 'AI 资本开支',
        tagEn: 'AI Capex',
        zh: '三朵云收入全面加速（Google Cloud +103%、Azure +48%、AWS +39% 为近五年最快）但自由现金流全部转负（Alphabet −$9.1B、Amazon −$33.5B）；五巨头单季 capex 约 $2270 亿（环比 +20%），Alphabet 指引 2027 年 capex 超 $3000 亿——账单先于回报到来。',
        en: 'All three clouds accelerated (Google Cloud +103%, Azure +48%, AWS +39%, fastest in five years) yet all turned free-cash-flow negative (Alphabet −$9.1B, Amazon −$33.5B); the five hyperscalers spent ~$227B in quarterly capex (+20% QoQ) with Alphabet guiding 2027 capex above $300B — the bill arrives before the payoff.',
      },
      {
        tag: '消费',
        tagEn: 'Consumer',
        zh: '消费者信心 91.7 大超预期（80.5），但钱包没跟上：9 月个人收入仅 +0.2%、支出 +0.5%（实际几乎零增长），ECI +0.8% 而实际工资 −0.6%——信心与钱包背离。',
        en: 'Consumer confidence surprised at 91.7 vs 80.5 expected, but wallets did not follow: September personal income rose only 0.2% and spending 0.5% (near-zero in real terms), while the ECI rose 0.8% yet real wages fell 0.6% — confidence and cash diverge.',
      },
      {
        tag: '能源',
        tagEn: 'Energy',
        zh: '布伦特（1 月主力合约）周五收 $113.43、WTI $104.12，10 月分别 +13.6%/+15.2%：美–伊冲突 + 霍尔木兹油轮遇袭的地缘溢价；能源→通胀预期→收益率→估值，这条链本周又跑了一遍。',
        en: 'Brent (January contract) closed Friday at $113.43 and WTI at $104.12, up 13.6%/15.2% in October on US–Iran tensions and the Hormuz tanker attacks; energy → inflation expectations → yields → valuations — the chain ran again this week.',
      },
    ],
  },
  {
    id: '2026-10-26',
    rangeZh: '10/19–10/26',
    rangeEn: '10/19–10/26',
    formulaZh: 'AI 需求仍在加速 ＞ 被油价与通胀顶住的资本成本 + 融资风险 + 估值要求',
    formulaEn: 'AI demand still accelerating > cost of capital (held up by oil and inflation) + financing risk + valuation demands',
    points: [
      {
        tag: '宏观',
        tagEn: 'Macro',
        zh: '住房全线熄火：建商信心指数 29（2012 年 6 月以来最低）、新屋开工 122.1 万（环比 −5.2%）、成屋签约销售环比 −7.3%（有记录以来最低），30 年期按揭 7.40%；但增长数据火热——S&P flash PMI 综合 57.6（服务业 57.9、制造业 56.0），密歇根 1 年通胀预期升至 4.7%。',
        en: 'Housing went cold across the board: builder confidence 29 (lowest since June 2012), housing starts 1.221M (−5.2% MoM), pending home sales −7.3% MoM (lowest on record), 30-year mortgage 7.40%; yet growth data ran hot — S&P flash PMI composite 57.6 (services 57.9, manufacturing 56.0), and Michigan 1-year inflation expectations rose to 4.7%.',
      },
      {
        tag: '利率',
        tagEn: 'Rates',
        zh: '10 年期美债收益率周一冲至 5.14%（法国 OAT 抛售传导，OAT-Bund 利差走阔至约 140–146bp），周四 Meta 财报引发避险买盘、单日跌 16.6bp 至 4.95%，周五收约 4.99%（一周前 5.10%）；三周累计下行 0.289 个百分点。',
        en: 'The 10Y yield spiked to 5.14% on Monday (France OAT selloff spilling over, OAT-Bund spread widening to ~140–146bp), then safe-haven buying after Meta’s results cut it 16.6bp in a day to 4.95% on Thursday; it closed Friday at ~4.99% (5.10% a week earlier), down 0.289 points over three weeks.',
      },
      {
        tag: '大盘',
        tagEn: 'Market',
        zh: '全周记分牌：标普 −0.47%、纳指 −0.71%、道指 +0.41%、罗素 2000 +2.00%、费半 −3.21%；等权重标普 +1.13%，跑赢大盘 1.60 个百分点；周四标普单日 −1.21%，为 7 月以来最差单日。',
        en: 'The weekly scoreboard: S&P 500 −0.47%, Nasdaq −0.71%, Dow +0.41%, Russell 2000 +2.00%, SOX −3.21%; the equal-weight S&P 500 gained +1.13%, beating the index by 1.60 points; Thursday’s −1.21% was the S&P’s worst day since July.',
      },
      {
        tag: '轮动',
        tagEn: 'Rotation',
        zh: '钱没出股市，从大票科技流向小票与价值：罗素 +2.00%、等权重 +1.13%；BofA/EPFR 数据显示当周股票基金净流入 $55.6B，其中科技基金 +$18.8B（7 月以来最大单周流入）——下跌时投资者逢低买入科技；VIX 周五收 19.45。',
        en: 'Money did not leave stocks; it left big tech for small caps and value: Russell +2.00%, equal-weight +1.13%. BofA/EPFR data show $55.6B flowed into equity funds that week, including $18.8B into tech funds (largest weekly tech inflow since July) — investors bought the dip; the VIX closed Friday at 19.45.',
      },
      {
        tag: 'AI 硬件',
        tagEn: 'AI HW',
        zh: '费半全周 −3.21%，周四单日 −6.7%：Lam Research 发布指引警告后领跌，英伟达周四 −4.40%；但 SpaceX 报出上市后首次盈利、SMCI 上调指引后 +9.55%——硬件需求未被证伪，被计价的是钱。',
        en: 'The SOX fell −3.21% on the week and −6.7% on Thursday alone: Lam Research led the drop after a guidance warning and Nvidia fell 4.40% that day; yet SpaceX reported its first profit since listing and SMCI rose 9.55% after raising guidance — hardware demand was not falsified; what got repriced is the money.',
      },
      {
        tag: 'AI 金融',
        tagEn: 'AI Fin',
        zh: 'Meta 三季报：营收 $64.6B（+26%）、单季资本开支 $34.91B、全年指引上调至 $135–145B，自由现金流 −$2.12B（IPO 以来首次为负），并新设 C 类股融资；Oracle 5 年期 CDS 从 9 月底的 237bp 升至 314bp——“谁出钱”已从注脚变成主要问题。',
        en: 'Meta Q3: revenue $64.6B (+26%), quarterly capex $34.91B, full-year guidance raised to $135–145B, free cash flow −$2.12B (first negative quarter since its IPO), plus a new Class C share issue to fund the buildout; Oracle’s 5-year CDS widened from 237bp at end-September to 314bp — “who pays” has moved from footnote to the main question.',
      },
      {
        tag: '消费',
        tagEn: 'Consumer',
        zh: '消费靠就业撑着、靠房子拖着：首次申领失业金 19.4 万（三个月最低，low-hire / low-fire 未变），续领 172.8 万走高；但住房负担能力危机加深——签约销售创纪录低、43% 建商降价（2020 年以来最高）。',
        en: 'Consumption is held up by jobs and dragged by housing: initial jobless claims 194K (a three-month low; low-hire / low-fire unchanged) while continuing claims rose to 1.728M; but the housing affordability crisis deepened — pending sales at a record low and 43% of builders cutting prices (highest since 2020).',
      },
      {
        tag: '能源',
        tagEn: 'Energy',
        zh: '布伦特全周 +6.24% 收 $116.72（4 月以来最高收盘）、WTI +4.29% 收 $103.27：胡塞武装袭击沙特阿美设施与中东局势升级；能源→通胀预期（密歇根 4.7%）→收益率→估值，这条链本周又跑了一遍。',
        en: 'Brent rose 6.24% on the week to $116.72 (highest close since April) and WTI +4.29% to $103.27: Houthi strikes on Aramco facilities and escalating Middle East tensions; energy → inflation expectations (Michigan 4.7%) → yields → valuations — the chain ran again this week.',
      },
    ],
  },
  {
    id: '2026-10-19',
    rangeZh: '10/12–10/19',
    rangeEn: '10/12–10/19',
    formulaZh: 'AI 需求仍在加速 ＞ 被通胀与油价顶住的资本成本 + 融资疑虑 + 估值要求',
    formulaEn: 'AI demand still accelerating > cost of capital (held up by inflation and oil) + financing doubts + valuation demands',
    points: [
      {
        tag: '宏观',
        tagEn: 'Macro',
        zh: '9 月 CPI 同比 +3.7%、核心环比 +0.3%，PPI 同比 +6.3%（10/14 公布）：这一轮通胀再加速主要是能源——汽油单月 +9.1%，不是需求过热，但足够把联储钉住。',
        en: 'September CPI rose 3.7% YoY with core +0.3% MoM, and PPI hit +6.3% YoY (released Oct 14): this inflation re-acceleration is mostly energy — gasoline +9.1% in a month — not demand overheating, but enough to pin the Fed.',
      },
      {
        tag: '利率',
        tagEn: 'Rates',
        zh: '10 年期美债收益率在 CPI 后一度冲到 5.33%，随后股市大跌、避险买盘进场，周五收在约 5.10%（一周前 5.24%）。主席 Warsh 不肯给方向，10 月加息押注从 28% 回落到 17%，但 12 月加息仍被市场计入约九成。',
        en: 'The 10Y yield spiked to 5.33% after CPI, then safe-haven buying during the equity selloff pulled it back to ~5.10% by Friday (5.24% a week earlier). Chair Warsh stayed noncommittal: October hike odds fell from 28% to 17%, while a December hike is still priced at roughly 90%.',
      },
      {
        tag: '大盘',
        tagEn: 'Market',
        zh: '全周记分牌：纳指 -4.5%（6 月以来最差一周、四周连涨终结），标普 -1.9%，费半 -11.4%，罗素 2000 -3.0%；道指却 +0.7%。杀的是最贵的名字，不是全面出逃。',
        en: 'The weekly scoreboard: Nasdaq -4.5% (worst week since June, four-week win streak snapped), S&P 500 -1.9%, SOX -11.4%, Russell 2000 -3.0% — while the Dow gained +0.7%. The most expensive names got de-rated; this was not a broad liquidation.',
      },
      {
        tag: '轮动',
        tagEn: 'Rotation',
        zh: '钱从高估值科技撤向防御与价值：必需消费、医疗、公用、能源全周跑赢大盘，VIX 周五升到 20.16。上一期是 selective risk-on，这一期是它的镜像。',
        en: 'Money rotated out of expensive tech into defensives and value: staples, healthcare, utilities and energy all beat the market, and the VIX closed at 20.16 on Friday. Last issue was selective risk-on; this one is its mirror image.',
      },
      {
        tag: 'AI 硬件',
        tagEn: 'AI HW',
        zh: '台积电三季报（10/15）：营收 $467 亿、同比 +41%，四季度指引同比约 +58%，2026 资本开支维持 $600–640 亿，CEO 说需求"还没被完全满足"。需求被证伪不了——但费半同一周跌了 11.4%：市场现在计价的约束是钱，不是需求。',
        en: 'TSMC Q3 (Oct 15): revenue $46.7B, +41% YoY; Q4 guidance ~+58% YoY; 2026 capex reaffirmed at $60–64B, with the CEO saying demand is still not fully met. Demand cannot be falsified — yet the SOX fell 11.4% the same week: the constraint being priced now is money, not demand.',
      },
      {
        tag: 'AI 金融',
        tagEn: 'AI Fin',
        zh: '博通 CEO 陈福阳周五警告：资本短缺可能成为 AI 投入的上限，博通与 AMD 当天各跌约 4–5%。接上一期的 vendor financing——"谁出钱"已经从注脚变成市场的主要问题。',
        en: 'Broadcom CEO Hock Tan warned on Friday that a shortage of capital could become a limit on AI spending; Broadcom and AMD each fell ~4–5% that day. Following last issue’s vendor-financing note: "who pays" has moved from footnote to the market’s main question.',
      },
      {
        tag: '能源',
        tagEn: 'Energy',
        zh: 'WTI 全周 +7.7% 收在约 $99，布伦特一度触及 $110：中东与霍尔木兹风险溢价直接写进了 CPI 的汽油项。能源→通胀→收益率→估值，这条链本周完整跑了一遍。',
        en: 'WTI rose 7.7% on the week to ~$99, with Brent briefly touching $110: the Middle East / Hormuz risk premium fed straight into CPI via gasoline. Energy → inflation → yields → valuations — the full chain ran this week.',
      },
    ],
  },
  {
    id: '2026-10-05',
    rangeZh: '9/28–10/5',
    rangeEn: '9/28–10/5',
    formulaZh: 'AI 真实终端现金流 ＞ 资本成本 + 融资风险 + 估值要求',
    formulaEn: 'End-user AI cash flow > cost of capital + financing risk + valuation demands',
    points: [
      {
        tag: '宏观',
        tagEn: 'Macro',
        zh: '9 月非农只增 2.9 万、远低预期，但没出现大规模裁员：是 low-hire / low-fire，不是衰退。10 月不加息概率约八成，但别当成转向宽松。',
        en: 'September payrolls added only 29K, far below expectations — but no mass layoffs: this is low-hire / low-fire, not a recession. ~80% odds of no October hike, but that is not a dovish pivot.',
      },
      {
        tag: '利率',
        tagEn: 'Rates',
        zh: '10 年期美债收益率一度创 2002 年以来最高：Fed 停手不等于长端利率会降，长端看的是赤字、发债和 AI 融资。(对照上面分母条)',
        en: 'The 10Y Treasury yield briefly hit its highest since 2002: a Fed pause does not mean long-end yields fall — the long end answers to deficits, supply and AI financing. (See the denominator strip above.)',
      },
      {
        tag: '资金流',
        tagEn: 'Flows',
        zh: '美股基金连续第二周净流入（约 $206 亿），但钱只买大票：large-cap +$193 亿，板块基金反而流出 $41 亿。不是全面牛市，是 selective risk-on。',
        en: 'US equity funds saw net inflows for a second week (~$20.6B), but money only bought large caps: +$19.3B large-cap vs -$4.1B sector funds. Not a broad bull market — selective risk-on.',
      },
      {
        tag: 'AI 硬件',
        tagEn: 'AI HW',
        zh: 'Micron 指引大超预期，HBM 出现供给约束、客户开始长期锁定：AI 硬件需求还没放缓。但订单里多少是客户预付款，要看清。',
        en: 'Micron guided well above consensus; HBM faces supply constraints with customers locking in long term: AI hardware demand is not slowing. But check how much of the backlog is customer prepayments.',
      },
      {
        tag: 'AI 金融',
        tagEn: 'AI Fin',
        zh: 'Broadcom 借最高 $420 亿给 Anthropic 租自家参与设计的芯片：订单是真的，但"谁出钱"变了——vendor financing 让需求质量打折，backlog 不能当独立需求看。',
        en: 'Broadcom is lending up to $42B to Anthropic to lease chips it helped design: the orders are real, but "who pays" changed — vendor financing discounts demand quality; backlog is not independent demand.',
      },
      {
        tag: 'AI 应用',
        tagEn: 'AI Apps',
        zh: 'Accenture 财报后大涨约 20%：企业花钱请人落地 AI，"AI 消灭咨询公司"的叙事至少目前不成立。',
        en: 'Accenture jumped ~20% post-earnings: enterprises are paying for AI deployment help — the "AI kills consulting" narrative does not hold, at least for now.',
      },
      {
        tag: '消费',
        tagEn: 'Consumer',
        zh: 'Nike 销售不及预期继续裁员，Carnival 却上调全年指引：宏观消费数据强，不等于每个品牌都强，看个股别看平均数。',
        en: 'Nike missed sales and keeps cutting jobs while Carnival raised full-year guidance: strong aggregate spending does not mean every brand is strong — look at companies, not averages.',
      },
    ],
  },
];

export const latestPiisWeek = (): PiisWeek => PIIS_WEEKS[0];

/* ---------------- 事件归因（大跌/大涨日一句话） ----------------
   Sam 手写：当市场出现值得解释的事件（大跌/大涨/异动）时，在这里填一条，
   资讯页会自动置顶显示；无事件时把 active 设为 false，组件自动隐藏。
   写法要求：只讲 driver（为什么发生），不预测、不给操作建议。 */

export interface MarketEventNote {
  id: string; // 2026-10-15
  dateZh: string; // 10/15
  dateEn: string; // Oct 15
  titleZh: string;
  titleEn: string;
  bodyZh: string;
  bodyEn: string;
  active: boolean;
}

export const MARKET_EVENT: MarketEventNote = {
  id: '2026-10-15',
  dateZh: '10/15',
  dateEn: 'Oct 15',
  active: false, // 2026-10-23 已过期关停：挂了 8 天仍自称「今日」；且组件已加 2 天自动过期，active 忘关也不会再陈列
  titleZh: '今日市场：为什么跌',
  titleEn: 'Today: why the market fell',
  bodyZh:
    '9 月 CPI、PPI 双双超预期，10 月加息押注升温，资金杀高估值：纳指 -1.9%、费半 -4.3%、标普 -1.1%（7 月底以来最大单日跌幅），道指基本持平。这是系统性杀估值，不是你选错了股。',
  bodyEn:
    'September CPI and PPI both ran hot, October hike bets jumped, and money sold expensive valuations: Nasdaq -1.9%, SOX -4.3%, S&P 500 -1.1% (biggest one-day drop since July), Dow flat. This is systematic de-rating — not your stock-picking.',
};
