/* ---------------- 主播观点（streamer views） ----------------
   Mas 分析整理：把博主/自媒体的节目观点结构化为
   博主 · 标的 · 倾向 · 期限 · 理由 · 保留/证伪条件 · 来源。
   设计纪律（2026-10-16 定版）：
   - 倾向只用四档受控词表：看好 / 偏空 / 谨慎 / 保留
   - 每条必须带期限（短期/长期），长短期判断分开看
   - "判断"与"已披露的持仓变化"分开记（kind 区分）
   - 每条注明来源（节目名 + 发布日期 + 原片时间戳）
   - 只呈现分歧与留痕，不做结论、不荐股：
     组件头固定挂"节目观点整理·非本人买卖建议"
   内容为中文（源节目即中文），UI  chrome 走双语。 */

export type ViewStance = 'bullish' | 'bearish' | 'cautious' | 'neutral';
export type ViewHorizon = 'short' | 'long';
export type ViewKind = 'view' | 'position'; // 判断 vs 已披露的持仓变化

export interface StreamerView {
  id: string;
  blogger: string; // 博主
  stance: ViewStance; // 倾向（持仓变化 kind 下取 neutral）
  horizon: ViewHorizon;
  kind: ViewKind;
  headline: string; // 一句话
  reason: string; // 理由一句话
  caveat: string; // 保留 / 证伪条件（无则空字符串）
  source: string; // 节目名
  published: string; // 发布日期，如 10/16
  clip?: string; // 原片时间戳，如 05:48—10:07
  note?: string; // 补充说明，如 "盘中观点，非收盘结论"
}

export interface SymbolViewGroup {
  symbol: string; // CRWV
  label: string; // 中文标签，如 新云算力
  views: StreamerView[];
}

export const STANCE_ZH: Record<ViewStance, string> = {
  bullish: '看好',
  bearish: '偏空',
  cautious: '谨慎',
  neutral: '保留',
};

export const HORIZON_ZH: Record<ViewHorizon, string> = {
  short: '短期',
  long: '长期',
};

const BATCH_2026_10_16: SymbolViewGroup[] = [
  {
    symbol: 'CRWV',
    label: '新云算力',
    views: [
      {
        id: 'crwv-shiye-1',
        blogger: '视野环球财经',
        stance: 'bearish',
        horizon: 'short',
        kind: 'view',
        headline: '反弹之后仍是弱势',
        reason: '15 日指出融资、建设延期与技术破位压力；16 日反弹后仍强调上方压力。',
        caveat: '未改成趋势转多。',
        source: '视野环球财经',
        published: '10/15—16（两期合并）',
        clip: '15日 16:35—18:29；16日 17:29—28:52',
      },
      {
        id: 'crwv-nana-1',
        blogger: 'NaNa说美股',
        stance: 'bearish',
        horizon: 'long',
        kind: 'view',
        headline: '不看好 CRWV 长投',
        reason: '新云租赁商债务重、壁垒弱；相对更认可 NBIS 财务状况。',
        caveat: '短线可有反弹，但不适合长期持有。',
        source: 'NaNa说美股',
        published: '10/16（美东 15 日收盘观点）',
        clip: '07:22—16:53',
      },
      {
        id: 'crwv-selina-1',
        blogger: 'Selina聊美股',
        stance: 'cautious',
        horizon: 'long',
        kind: 'view',
        headline: 'CRWV 风险更高',
        reason: '激进扩张、债务和融资成本让 CRWV 更脆弱；订单规模不能直接等同利润或回款能力。',
        caveat: '行业信贷收紧时也难独善其身。',
        source: 'Selina聊美股',
        published: '10/16',
        clip: '05:00—14:33、14:37—19:23',
      },
      {
        id: 'crwv-talk-1',
        blogger: '投资TALK君',
        stance: 'bullish',
        horizon: 'short',
        kind: 'view',
        headline: '新云出现短期底部信号',
        reason: '大幅换手后出现买盘。',
        caveat: '这只是他的判断，并非底部已获确认。',
        source: '投资TALK君',
        published: '10/16',
        clip: '05:48—10:07、14:38—15:30',
      },
      {
        id: 'crwv-mol-pos',
        blogger: 'Money or Life',
        stance: 'neutral',
        horizon: 'short',
        kind: 'position',
        headline: '已披露：退出 CRWV',
        reason: '',
        caveat: '增持 RKLB 并没有消除延期风险，也不代表已确定短期底部。',
        source: 'Money or Life',
        published: '10/16',
        clip: '10:30—19:12',
      },
    ],
  },
  {
    symbol: 'NBIS',
    label: '新云算力',
    views: [
      {
        id: 'nbis-nana-1',
        blogger: 'NaNa说美股',
        stance: 'bullish',
        horizon: 'long',
        kind: 'view',
        headline: 'NBIS 相对更健康',
        reason: '相对更认可 NBIS 财务状况。',
        caveat: '纯算力租赁商仍要面对折旧、竞争和融资压力。',
        source: 'NaNa说美股',
        published: '10/16',
        clip: '07:22—16:53',
      },
      {
        id: 'nbis-selina-1',
        blogger: 'Selina聊美股',
        stance: 'cautious',
        horizon: 'long',
        kind: 'view',
        headline: 'NBIS 仅相对稳健',
        reason: '更认可 NBIS 的现金储备和融资结构。',
        caveat: '只是相对稳健，行业信贷收紧时难独善其身。',
        source: 'Selina聊美股',
        published: '10/16',
        clip: '05:00—14:33、14:37—19:23',
      },
      {
        id: 'nbis-talk-1',
        blogger: '投资TALK君',
        stance: 'bullish',
        horizon: 'short',
        kind: 'view',
        headline: '短期见底信号',
        reason: '大幅换手后出现买盘。',
        caveat: '并非底部已获确认。',
        source: '投资TALK君',
        published: '10/16',
        clip: '05:48—10:07',
      },
    ],
  },
  {
    symbol: 'LITE',
    label: '光通信',
    views: [
      {
        id: 'lite-kova-1',
        blogger: 'Kova动量交易',
        stance: 'bullish',
        horizon: 'long',
        kind: 'view',
        headline: '看好 LITE 基本面',
        reason: '认可光互联需求与 LITE 的技术壁垒。',
        caveat: '市场环境仍弱，业务看好不等于眼下走势已经转强。',
        source: 'Kova动量交易',
        published: '10/15',
        clip: '43:00—54:20',
        note: '盘中观点，非收盘结论',
      },
      {
        id: 'lite-nana-1',
        blogger: 'NaNa说美股',
        stance: 'bullish',
        horizon: 'long',
        kind: 'view',
        headline: '光通信更认可 LITE 基本面',
        reason: 'AI 基建行情尚未见顶。',
        caveat: '个股反弹以守住近期低点为条件。',
        source: 'NaNa说美股',
        published: '10/16',
        clip: '03:31—05:16',
      },
    ],
  },
  {
    symbol: 'SOX',
    label: '费城半导体',
    views: [
      {
        id: 'sox-wang-1',
        blogger: '老王不只三分钟',
        stance: 'bearish',
        horizon: 'short',
        kind: 'view',
        headline: '反弹不算翻多',
        reason: '均线与缺口压力更重，短期立即反转向上有难度。',
        caveat: '观察条件：先看低位动能指标能否改善，再看均线和缺口修复；不能只凭一天回升认定止跌。',
        source: '老王不只三分钟',
        published: '10/16（仅摘取美股部分）',
        clip: '00:44—05:19（美股章节）',
      },
      {
        id: 'sox-kova-1',
        blogger: 'Kova动量交易',
        stance: 'cautious',
        horizon: 'short',
        kind: 'view',
        headline: '半导体等收盘确认',
        reason: '盘中后段看到买盘，提出可能形成短期底部。',
        caveat: '仍要求收盘成交量确认，反复说不宜追空。',
        source: 'Kova动量交易',
        published: '10/15',
        clip: '63:46—74:34',
        note: '盘中观点，非收盘结论',
      },
    ],
  },
  {
    symbol: 'QQQ',
    label: '纳指',
    views: [
      {
        id: 'qqq-wang-1',
        blogger: '老王不只三分钟',
        stance: 'bearish',
        horizon: 'short',
        kind: 'view',
        headline: '跌深反弹，趋势没变',
        reason: '触及长期支撑后的回升，短期均线尚未收复。',
        caveat: '长期支撑能否守住仍重要。',
        source: '老王不只三分钟',
        published: '10/16',
        clip: '00:44—05:19（美股章节）',
      },
      {
        id: 'qqq-nana-1',
        blogger: 'NaNa说美股',
        stance: 'cautious',
        horizon: 'short',
        kind: 'view',
        headline: '超卖修复，未确认转强',
        reason: '把本轮回升看作超卖修复。',
        caveat: '通胀压力仍在，期权交割后可能再现波动。',
        source: 'NaNa说美股',
        published: '10/16',
        clip: '07:22—16:53',
      },
    ],
  },
  {
    symbol: 'MU',
    label: '美光',
    views: [
      {
        id: 'mu-yg-1',
        blogger: '阳光财经',
        stance: 'bullish',
        horizon: 'short',
        kind: 'view',
        headline: '短期有反弹希望',
        reason: '放量回升，有机会出现破底翻；已小额持仓。',
        caveat: '这不是已确认恢复上升趋势。',
        source: '阳光财经',
        published: '10/16',
        clip: '00:00—01:09',
      },
      {
        id: 'mu-yg-2',
        blogger: '阳光财经',
        stance: 'cautious',
        horizon: 'long',
        kind: 'view',
        headline: '长期不想拿',
        reason: '担心扩产、竞争及价格战压低存储利润率。',
        caveat: '不愿超长期持有 MU。',
        source: '阳光财经',
        published: '10/16',
        clip: '08:24—12:50',
      },
    ],
  },
  {
    symbol: 'NVDA',
    label: '英伟达',
    views: [
      {
        id: 'nvda-shiye-1',
        blogger: '视野环球财经',
        stance: 'bullish',
        horizon: 'long',
        kind: 'view',
        headline: 'NVDA 更有余地',
        reason: '比较前瞻盈利与估值后，安全边际优于 AMD。',
        caveat: '不是判断两者短线一定上涨。',
        source: '视野环球财经',
        published: '10/15—16',
        clip: '15日 16:35—18:29；16日 17:29—28:52',
      },
    ],
  },
  {
    symbol: 'RKLB',
    label: '火箭实验室',
    views: [
      {
        id: 'rklb-mol-1',
        blogger: 'Money or Life',
        stance: 'cautious',
        horizon: 'short',
        kind: 'view',
        headline: '短期期待下降',
        reason: '中子火箭再次出问题、进度延后。',
        caveat: '长期仍认可卫星系统、电子火箭等现有业务；不能把中子延期等同公司基本面全面失效。',
        source: 'Money or Life',
        published: '10/16',
        clip: '00:00—04:18',
      },
      {
        id: 'rklb-mol-pos',
        blogger: 'Money or Life',
        stance: 'neutral',
        horizon: 'short',
        kind: 'position',
        headline: '已披露：继续加仓 RKLB',
        reason: '',
        caveat: '增持不消除延期风险。',
        source: 'Money or Life',
        published: '10/16',
        clip: '10:30—19:12',
      },
    ],
  },
  {
    symbol: 'SPX',
    label: '大盘',
    views: [
      {
        id: 'spx-shiye-1',
        blogger: '视野环球财经',
        stance: 'neutral',
        horizon: 'long',
        kind: 'view',
        headline: '未到全面转空',
        reason: '不把回调等同 AI 崩盘。',
        caveat: '要看到盈利预期明显恶化，才会改变长期判断。',
        source: '视野环球财经',
        published: '10/15—16',
      },
      {
        id: 'spx-yg-1',
        blogger: '阳光财经',
        stance: 'neutral',
        horizon: 'short',
        kind: 'view',
        headline: '标普高位震荡',
        reason: '未把亚洲急跌等同美股崩盘；认可 TSM 业绩。',
        caveat: '警惕 CRWV、ORCL 信用风险。',
        source: '阳光财经',
        published: '10/16',
        clip: '08:24—12:50',
      },
    ],
  },
];

export interface DailyBatch {
  date: string; // 2026-10-17
  groups: SymbolViewGroup[];
}

/* ---------------- 10/23 批：半导体杀跌日，油价逻辑 + 台股估值 ----------------
   水位线 2026-10-22；今日 5 个新条目（Kova Substack 全文 + 3 个 YT 新视频），
   7 个观点入库（1 个持仓），2 条丢弃：Kova YT 直播（Kova Lab 平台介绍，
   无具体标的倾向）、Money or Life（"终于看到 CyberCab"为体验内容，
   无法确定倾向/期限）。 */
const BATCH_2026_10_23: SymbolViewGroup[] = [
  {
    symbol: 'SOX',
    label: '费城半导体',
    views: [
      {
        id: 'sox-kova-3',
        blogger: 'Kova动量交易',
        stance: 'bearish',
        horizon: 'short',
        kind: 'view',
        headline: '半导体不是回调而是下跌阶段，继续做空、不抄底',
        reason:
          '他把本周半导体的跳空大跌解读为下跌阶段的确立，而非正常回调；并强调不知道底部在哪里，没有做空能力的读者不要买跌抄底。',
        caveat:
          '三倍杠杆做空有衰减与逼空风险；他给出的转手条件仍是成交量极致放大并出现买方力量之前不动手。',
        source: 'Kova动量交易 Substack《Trading Report 10月23日，现在美股/中国股市中的强势股》',
        published: '10/23（美东 10/22 晚文章）',
        note: '文章链接：https://kovainvest.substack.com/p/trading-report-1023',
      },
      {
        id: 'sox-kova-3-pos',
        blogger: 'Kova动量交易',
        stance: 'neutral',
        horizon: 'short',
        kind: 'position',
        headline: '已披露：上周起持有 3x 做空半导体',
        reason: '',
        caveat: '杠杆方向产品本身的衰减与反向挤压风险由产品承担，不是"稳赚"承诺。',
        source: 'Kova动量交易 Substack《Trading Report 10月23日》',
        published: '10/23',
      },
      {
        id: 'soxx-shiye-5',
        blogger: '视野环球财经',
        stance: 'bearish',
        horizon: 'short',
        kind: 'view',
        headline: 'SOXX 成分股全阵亡，后市讲注意事项',
        reason: '他在 10 月 22 日盘后视频中用"全阵亡"形容 SOXX 成分股的普跌，并给出"后面怎么玩"的注意事项。',
        caveat:
          '仅凭标题提炼：具体后市操作思路与反转条件看正片；"全阵亡"是对普跌的描述，不等于个股推荐。',
        source: '视野环球财经',
        published: '10/22（美东盘后视频）',
        note: '原片：https://www.youtube.com/watch?v=4_uytm7I_XQ',
      },
    ],
  },
  {
    symbol: 'SSL',
    label: 'Sasol',
    views: [
      {
        id: 'ssl-kova-1',
        blogger: 'Kova动量交易',
        stance: 'bullish',
        horizon: 'short',
        kind: 'view',
        headline: '油价飙升下的能源高弹性强势股',
        reason:
          '布伦特油破 110 美元放大了他的煤制油成本优势：FY2026 EBITDA 同比增约 17%、Secunda 工厂产量创新高、债务下降，股价一年涨超 200%，市场把它当作油价高弹性标的在交易。',
        caveat:
          '逻辑几乎完全绑定油价：地缘缓和、油价回落时弹性同样会反向；长期有环保碳排压力与南非本地政策运营风险。',
        source: 'Kova动量交易 Substack《Trading Report 10月23日，现在美股/中国股市中的强势股》',
        published: '10/23',
        note: '文章链接：https://kovainvest.substack.com/p/trading-report-1023',
      },
    ],
  },
  {
    symbol: 'MRNA',
    label: 'Moderna',
    views: [
      {
        id: 'mrna-kova-1',
        blogger: 'Kova动量交易',
        stance: 'cautious',
        horizon: 'short',
        kind: 'view',
        headline: '数据积极但盘中大跌：可能是洗盘，纪律是 10EMA 止损',
        reason:
          'INTerpath-001 三期数据本身积极（复发/死亡风险降约 42%），但被肿瘤网站提前泄密导致盘中剧烈波动；他把这轮走势与 8 月 19 日阳性结果后先砸约 23.5% 再收回走高的剧本对比，认为是同一次洗盘的进阶版。',
        caveat:
          '他强调止损纪律：止损放在 10EMA，被打掉就拿走利润走人；本周末 ESMO 正式演讲有无更多负面细节未知。',
        source: 'Kova动量交易 Substack《Trading Report 10月23日，现在美股/中国股市中的强势股》',
        published: '10/23',
        note: '文章链接：https://kovainvest.substack.com/p/trading-report-1023',
      },
    ],
  },
  {
    symbol: '002242.SZ',
    label: '九阳股份',
    views: [
      {
        id: 'jiuyang-kova-1',
        blogger: 'Kova动量交易',
        stance: 'bearish',
        horizon: 'short',
        kind: 'view',
        headline: '概念妖股警告：股价与基本面背离',
        reason:
          '近 20 个交易日涨超 100%、多次涨停，但三季报单季净利仅约 21.6 万元、同比大降 75%；公司已多次澄清与华为无战略合作、无资产注入，涨幅几乎完全由"AI/机器人/华为"题材资金接力驱动。',
        caveat:
          '他提醒这是一轮典型题材驱动行情，情绪退潮后调整往往很快；短线交易者盯资金情绪节奏，不看基本面。',
        source: 'Kova动量交易 Substack《Trading Report 10月23日，现在美股/中国股市中的强势股》',
        published: '10/23',
        note: '文章链接：https://kovainvest.substack.com/p/trading-report-1023',
      },
    ],
  },
  {
    symbol: 'AI',
    label: 'AI科技股',
    views: [
      {
        id: 'ai-talkjun-2',
        blogger: '投资TALK君',
        stance: 'bearish',
        horizon: 'short',
        kind: 'view',
        headline: '半导体科技股血流成河，AI 泡沫质疑再起',
        reason: '他用"血流成河"形容半导体科技股的杀跌，并把"AI结束了？"抛为节目议题。',
        caveat:
          '仅凭标题提炼："AI结束了"是节目钩子，实际倾向强度与证伪条件看正片；这是杀跌事件驱动的短期判断。',
        source: '投资TALK君',
        published: '10/23（美东 10/22 晚节目）',
        note: '原片：https://www.youtube.com/watch?v=Cr7N8t0x03E',
      },
    ],
  },
  {
    symbol: 'TWSE',
    label: '台北股市',
    views: [
      {
        id: 'twse-laowang-1',
        blogger: '老王不只三分钟',
        stance: 'cautious',
        horizon: 'long',
        kind: 'view',
        headline: '空头修正中，从基本面找估值',
        reason: '他在最新一期【王老先聲】里讨论空头修正阶段如何用估值和基本面选股，节目话题锚定台北股市。',
        caveat:
          '仅凭标题提炼：这是空头修正中的估值方法论讨论，不是方向喊单；具体选股框架看正片。',
        source: '老王不只三分鐘（王老先聲）',
        published: '10/23',
        note: '原片：https://www.youtube.com/watch?v=lEGXaEbUksU',
      },
    ],
  },
];

/* ---------------- 每日更新：观点留痕 ----------------
   STREAMER_VIEW_HISTORY 按日期倒序，最新在前。
   每日 cron 的唯一写操作：在数组最前面插入一个新 DailyBatch。
   只增不改：历史 batch 一旦发布不再修改（留痕回看靠它）。
   新 batch 的 groups 复用上面的 SymbolViewGroup 结构；
   倾向四档词表 + 强制期限标签 + 判断/持仓分开 + 注明来源，
   与首期 batch 同一套纪律。 */
const BATCH_2026_10_17: SymbolViewGroup[] = [
  {
    symbol: 'SOX',
    label: '费城半导体',
    views: [
      {
        id: 'sox-kova-2',
        blogger: 'Kova动量交易',
        stance: 'bearish',
        horizon: 'short',
        kind: 'view',
        headline: '半导体 selloff 已启动，暂不抄底',
        reason:
          '他把 10 月 16 日 QQQ、SOXL 的大跌解读为震荡期结束后的向下突破与抛售启动，而非正常回调。',
        caveat:
          '他给出转手条件：成交量极致放大并看到买方力量进场之前不动手；他本人持有做空仓位，观点与仓位同向。',
        source: 'Kova动量交易 Substack《Trading Report, Oct 16th - 和我一起做空吧》',
        published: '10/16',
        note: '文章链接：https://kovainvest.substack.com/p/trading-report-oct-16th',
      },
      {
        id: 'sox-kova-2-pos',
        blogger: 'Kova动量交易',
        stance: 'neutral',
        horizon: 'short',
        kind: 'position',
        headline: '已披露：10/13 开 3 倍做空半导体，浮盈约 30%',
        reason: '',
        caveat: '仓位赚钱不等于底部已确认，他的离场看成交量与买盘信号。',
        source: 'Kova动量交易 Substack《Trading Report, Oct 16th》',
        published: '10/16',
      },
    ],
  },
  {
    symbol: 'QQQ',
    label: '纳指',
    views: [
      {
        id: 'qqq-shiye-2',
        blogger: '视野环球财经',
        stance: 'bearish',
        horizon: 'short',
        kind: 'view',
        headline: 'AI 高增长交易逻辑动摇',
        reason:
          '10 月 16 日纳指重挫后，他把 Anthropic 增长不及预期、IPO 估值下调摆在一起，认为高增长 AI 交易的根基松了。',
        caveat:
          '仅凭标题提炼的盘后复盘信号，具体点位和反转条件要看正片；标题里还提到 TSM 持仓计划更新，但未给出方向，不记入。',
        source: '视野环球财经',
        published: '10/16（盘后复盘）',
      },
    ],
  },
];

const BATCH_2026_10_18: SymbolViewGroup[] = [
  {
    symbol: 'AMD',
    label: '超威半导体',
    views: [
      {
        id: 'amd-selina-1',
        blogger: 'Selina聊美股',
        stance: 'bullish',
        horizon: 'long',
        kind: 'view',
        headline: '财报季回调视为买入机会',
        reason:
          '她把 AMD 列为财报季四只核心跟踪标的之一，围绕 AI GPU 与 CPU 业务的增长潜力、营收弹性与市场预期差做基本面功课，认为回调是分批关注的窗口。',
        caveat:
          '她也提醒：财报超预期不等于股价必涨，关键看实际业绩与预期的差距、管理层指引；主张不追高、不重仓、不杠杆赌财报。',
        source: 'Selina聊美股',
        published: '10/17',
        clip: '03:50—06:50（AMD 章节）',
        note: '原片：https://www.youtube.com/watch?v=D8R6mu58TpE',
      },
    ],
  },
  {
    symbol: 'META',
    label: 'Meta',
    views: [
      {
        id: 'meta-selina-1',
        blogger: 'Selina聊美股',
        stance: 'bullish',
        horizon: 'long',
        kind: 'view',
        headline: '财报季回调视为买入机会',
        reason:
          '她把 Meta 列为财报季四只核心跟踪标的之一，重点看 AI 产品商业化能否打开新的增长空间，以及 AI 与广告业务的协同，认为回调是分批关注的窗口。',
        caveat:
          '她也提醒：财报超预期不等于股价必涨，关键看实际业绩与预期的差距、管理层指引；主张不追高、不重仓、不杠杆赌财报。',
        source: 'Selina聊美股',
        published: '10/17',
        clip: '06:50—09:20（Meta 章节）',
        note: '原片：https://www.youtube.com/watch?v=D8R6mu58TpE',
      },
    ],
  },
  {
    symbol: 'SOFI',
    label: 'SoFi',
    views: [
      {
        id: 'sofi-selina-1',
        blogger: 'Selina聊美股',
        stance: 'bullish',
        horizon: 'long',
        kind: 'view',
        headline: '财报季回调视为买入机会',
        reason:
          '她把 SoFi 列为财报季四只核心跟踪标的之一，看重数字银行的用户增长、交叉销售与长期成长逻辑，认为回调是分批关注的窗口。',
        caveat:
          '她也点出短期利率压力与信贷风险是主要不确定项；且财报超预期不等于股价必涨，主张不追高、不重仓、不杠杆赌财报。',
        source: 'Selina聊美股',
        published: '10/17',
        clip: '09:20—11:15（SoFi 章节）',
        note: '原片：https://www.youtube.com/watch?v=D8R6mu58TpE',
      },
    ],
  },
  {
    symbol: 'AMZN',
    label: '亚马逊',
    views: [
      {
        id: 'amzn-selina-1',
        blogger: 'Selina聊美股',
        stance: 'bullish',
        horizon: 'long',
        kind: 'view',
        headline: '财报季回调视为买入机会',
        reason:
          '她把亚马逊列为财报季四只核心跟踪标的之一，认为 AWS 云业务增速与 AI 基建投入是影响估值的关键变量，回调是分批关注的窗口。',
        caveat:
          '她也提醒：财报超预期不等于股价必涨，关键看实际业绩与预期的差距、管理层指引；主张不追高、不重仓、不杠杆赌财报。',
        source: 'Selina聊美股',
        published: '10/17',
        clip: '11:15—13:02（亚马逊章节）',
        note: '原片：https://www.youtube.com/watch?v=D8R6mu58TpE',
      },
    ],
  },
];

const BATCH_2026_10_20: SymbolViewGroup[] = [
  {
    symbol: 'LITE',
    label: '光通信',
    views: [
      {
        id: 'lite-selina-2',
        blogger: 'Selina聊美股',
        stance: 'cautious',
        horizon: 'long',
        kind: 'view',
        headline: '回调≠见顶，分化才是主线',
        reason:
          '她把光通信板块约 30% 的回调与行业需求拐点分开判断，从产品升级、光连接应用扩张、云厂商资本开支三条线拆解 AI 光通信的需求逻辑；以 LITE、COHR、AAOI、AVGO 为例分析产业链里谁能把收入增长变成利润，点出两类值得盯的方向：新产品放量走在前面的企业，以及手握稀缺光源与核心芯片的供应商。',
        caveat:
          '她提醒价格还受融资压力、远期供给和估值预期的影响，不只由需求决定；成熟模块厂商面临上游成本与下游降价压力，销量涨了利润能不能跟上是关键问题；财报验证看两点：1.6T 收入占比与增速，以及同口径下的毛利率变化。',
        source: 'Selina聊美股',
        published: '10/20（盘前发布）',
        clip: '01:20 暴跌真相拆解；07:05 关键两大方向；15:40 财报季盯紧两个数据',
        note: '原片：https://www.youtube.com/watch?v=7fP-50N4MbA',
      },
    ],
  },
];

const BATCH_2026_10_22: SymbolViewGroup[] = [
  {
    symbol: 'TSLA',
    label: '特斯拉',
    views: [
      {
        id: 'tsla-talkjun-1',
        blogger: '投资TALK君',
        stance: 'bearish',
        horizon: 'short',
        kind: 'view',
        headline: '特斯拉财报定调拉胯',
        reason:
          '他在第 1511 期里把特斯拉最新财报的表现称为"拉跨"，并用夜盘走势作为佐证。',
        caveat:
          '仅凭标题提炼：标题是带问号的节目钩子，他本人在节目里的倾向强度与证伪条件未知；这是财报事件驱动的短期判断。',
        source: '投资TALK君（第 1511 期）',
        published: '10/22（美东 10/21 晚节目）',
        note: '原片：https://www.youtube.com/watch?v=Ia7zvaU0MoA',
      },
    ],
  },
];

const BATCH_2026_10_21: SymbolViewGroup[] = [
  {
    symbol: 'SPCX',
    label: '半导体前瞻',
    views: [
      {
        id: 'spcx-shiye-3',
        blogger: '视野环球财经',
        stance: 'bullish',
        horizon: 'short',
        kind: 'view',
        headline: 'SPCX 前瞻大幅提振半导体',
        reason:
          '他在 10 月 20 日盘后复盘里把半导体板块的走强归因于 SPCX 的前瞻事件，认为这是当前板块情绪的主导催化。',
        caveat:
          '仅凭标题提炼，具体催化细节与反转条件要看正片；"提振"是他对事件的解读，不等于个股推荐。',
        source: '视野环球财经',
        published: '10/20（盘后复盘）',
        note: '原片：https://www.youtube.com/watch?v=g7V8AbUkjcs',
      },
      {
        id: 'isrg-shiye-pos',
        blogger: '视野环球财经',
        stance: 'neutral',
        horizon: 'short',
        kind: 'position',
        headline: '已披露：ISRG 加仓计划更新',
        reason: '',
        caveat:
          '标题只说计划"更新"，没披露具体数量、价位与执行时间，是计划更新不是已成交。',
        source: '视野环球财经',
        published: '10/20（盘后复盘）',
        note: '原片：https://www.youtube.com/watch?v=g7V8AbUkjcs',
      },
      {
        id: 'nflx-shiye-3',
        blogger: '视野环球财经',
        stance: 'neutral',
        horizon: 'short',
        kind: 'view',
        headline: '财报波动季 NFLX 蛰伏等待',
        reason:
          '在 10 月 20 日盘后复盘里，他对 NFLX 的姿态是蛰伏等待、不提前押注。',
        caveat:
          '标题只给出"蛰伏等待"四字，没给方向和触发条件，不构成交易判断。',
        source: '视野环球财经',
        published: '10/20（盘后复盘）',
        note: '原片：https://www.youtube.com/watch?v=g7V8AbUkjcs',
      },
    ],
  },
  {
    symbol: 'NVDA',
    label: '英伟达',
    views: [
      {
        id: 'nvda-talkjun-1',
        blogger: '投资TALK君',
        stance: 'bullish',
        horizon: 'long',
        kind: 'view',
        headline: '最强指引，ALL-IN 算力',
        reason:
          '他在第 1510 期里把本轮营收指引定调为"最强指引"，以 1 万亿营收前景为依据，主张全力押注算力链。',
        caveat:
          '"ALL-IN"是节目风格化的情绪表达，不是仓位建议；指引兑现取决于 AI 资本开支能否持续。',
        source: '投资TALK君（第 1510 期）',
        published: '10/20',
        note: '原片：https://www.youtube.com/watch?v=8uh5V2AamAg',
      },
    ],
  },
  {
    symbol: 'QQQ',
    label: '纳指',
    views: [
      {
        id: 'qqq-talkjun-1',
        blogger: '投资TALK君',
        stance: 'bearish',
        horizon: 'short',
        kind: 'view',
        headline: '纳指非常悲观（AI 除外）',
        reason:
          '他在第 1509 期里认为除 AI 之外纳指成分股估值偏贵，对纳指短期展望非常悲观。',
        caveat:
          '标题本身把 AI 排除在悲观结论之外；"本周财报焦点"说明这是短期判断，财报落地即重新评估。',
        source: '投资TALK君（第 1509 期）',
        published: '10/18',
        note: '原片：https://www.youtube.com/watch?v=gUkTI-dBJP0',
      },
    ],
  },
  {
    symbol: 'AMZN',
    label: '亚马逊',
    views: [
      {
        id: 'amzn-shiye-4',
        blogger: '视野环球财经',
        stance: 'bullish',
        horizon: 'short',
        kind: 'view',
        headline: 'AMZN 撑起半边天',
        reason:
          '他在 10 月 19 日盘后复盘里认为 AMZN 在盘面走弱时依然强势，是撑住指数的关键力量。',
        caveat:
          '仅凭标题提炼；"撑起半边天"是对当时盘面的描述，未给出持有或买卖的方向建议。',
        source: '视野环球财经',
        published: '10/19（盘后复盘）',
        note: '原片：https://www.youtube.com/watch?v=XMs6mASFtbE',
      },
    ],
  },
];

/* ---------------- 10/24 批：水位线 2026-10-23；今日 7 个新条目，1 个观点入库 ----------------
   6 条丢弃：Kova Substack 新文为付费墙（仅见一句话预告，正文不可见）；
   阳光财经（标题"下周更劲爆"含糊、无标的/方向，简介仅会员推广）；
   NaNa（"不想再被毒打"为情绪口号，无标的/方向/期限）；
   Selina（Meta 财报标题以问号收尾，阵痛还是泡沫未定，倾向/期限皆无）；
   Money or Life（猎鹰九号拼车发射成本话题，无上市公司标的与倾向）；
   老王（聯一光"跌什麼"提问式短视频，未给方向与期限）。 */
const BATCH_2026_10_24: SymbolViewGroup[] = [
  {
    symbol: 'QQQ',
    label: '纳指',
    views: [
      {
        id: 'qqq-shiye-1',
        blogger: '视野环球财经',
        stance: 'cautious',
        horizon: 'short',
        kind: 'view',
        headline: '对冲基金连减，下周盯紧 QQQ',
        reason:
          '他在 10 月 23 日盘后视频里指出对冲基金 8 天里 7 天减仓、整体偏紧，并把下周的观察点放在 QQQ 上；同期还提到 OpenAI 估值下调与 AMZN 停建一座数据中心的消息。',
        caveat:
          '仅凭标题提炼："注意"未明示方向与触发条件，实际倾向强度与操作思路看正片；这是下周视角的短期提醒。',
        source: '视野环球财经',
        published: '10/23（美东盘后视频）',
        note: '原片：https://www.youtube.com/watch?v=b_ZVO8_QfJ0',
      },
    ],
  },
];

/* ---------------- 10/27 批：水位线 2026-10-24；今日 12 个新条目 + 1 条 10/24 午后漏网（Money or Life 特斯拉+SpaceX 合并推演，10/24 07:17 CDT 当期 cron 运行后才发布），2 个观点入库 ----------------
   11 条丢弃：阳光财经（"马斯克警告"无标的/方向/期限）；NaNa（"俩兄弟"所指不明，无标的）；Selina（MU"黄金坑还是十年大顶"问句，未定方向）；Money or Life（"拥抱AI视频"含糊、"算力变现哪家强"提问无倾向、10/24 午后合并推演只做价格推演未给倾向）；老王 5 条（力積電/友達/富喬、季線保衛戰、矽光子買賣、技術分析能否预测、大跌后买什么——全是提问句或方法论，未给方向与期限）。 */
const BATCH_2026_10_27: SymbolViewGroup[] = [
  {
    symbol: 'SOX',
    label: '费城半导体',
    views: [
      {
        id: 'soxx-shiye-6',
        blogger: '视野环球财经',
        stance: 'bullish',
        horizon: 'short',
        kind: 'view',
        headline: '三个需求利好推动 SOXX 反弹',
        reason:
          '他在 10 月 26 日盘后视频里把 SOXX 的反弹归因于三个需求面的利好，同期还讨论大科技资本支出的四选一与 Anthropic 更新 S-1 文件。',
        caveat:
          '仅凭标题提炼：三条利好的具体内容与反转条件看正片；反弹不等于趋势转多。',
        source: '视野环球财经',
        published: '10/26（美东盘后视频）',
        note: '原片：https://www.youtube.com/watch?v=QHrNWTgD7DA',
      },
    ],
  },
  {
    symbol: 'SPX',
    label: '大盘',
    views: [
      {
        id: 'spx-talkjun-1',
        blogger: '投资TALK君',
        stance: 'cautious',
        horizon: 'short',
        kind: 'view',
        headline: '信用风险高企，本周看财报与联储会议',
        reason:
          '他在第 1512 期里把信用风险的水平比作接近战争时期，并把本周的观察点放在财报、联储会议与 CPI 等重磅数据上。',
        caveat:
          '仅凭标题提炼：信用风险是节目议题，实际倾向强度与触发条件看正片；数据落地即重新评估。',
        source: '投资TALK君（第 1512 期）',
        published: '10/25',
        note: '原片：https://www.youtube.com/watch?v=dLmxpu6knQw',
      },
    ],
  },
];

/* ---------------- 10/28 批：水位线 2026-10-27；今日 12 个新条目，2 个观点入库 ----------------
   10 条丢弃：阳光财经（"这只股跌得差不多了"未点名标的）；视野环球财经（GOOG/MSFT/AMZN"多空决战分胜负"未定方向，SOXX"大波动"无方向）；NaNa（"韩力士救我"所指不明）；投资TALK君 1513 期（MSFT 财报重心无方向、HOOD"是不是凉了"为问句）；Money or Life（AI 卧推短视频，无标的）；老王 4 条（"該買了嘛？"、旺宏 300 元、力積電/友達/富喬、季線保衛戰——全是提问句，未给方向与期限）。Kova Substack 无新文（最新仍为 10/23 付费墙预告）。 */
const BATCH_2026_10_28: SymbolViewGroup[] = [
  {
    symbol: 'BE',
    label: '燃料电池',
    views: [
      {
        id: 'be-selina-1',
        blogger: 'Selina聊美股',
        stance: 'cautious',
        horizon: 'long',
        kind: 'view',
        headline: 'AI 缺电风口的历史级业绩，但现金流与客户集中是暗雷',
        reason:
          '她拆解 Bloom Energy 三季报：单季收入 12.4 亿美元、同比增 138%，经营利润超过去年全年，定金翻 8 倍、毛利率逆势提升；公司签下 58 亿美元长期采购合同（含 take-or-pay 条款）并大幅预付供应商锁产能，逻辑是 AI 缺电让燃料电池从"小众清洁能源玩具"变成"能救命的现货"，客户买的是时间。',
        caveat:
          '账面利润亮眼但经营现金流为负、合同资产暴增；69% 收入依赖两家大客户，大客户还通过认股权证分走成长红利；窗口期只有 2–3 年，长期要看燃料电池能否成为分布式能源主流方案。',
        source: 'Selina聊美股',
        published: '10/27',
        clip: '03:20—12:45 AI 缺电逻辑；12:45—22:10 58 亿锁产能；22:10—31:30 两大暗雷；31:30— 投资策略',
        note: '原片：https://www.youtube.com/watch?v=jwQqsQfJeGs',
      },
    ],
  },
  {
    symbol: 'SSE',
    label: 'A股',
    views: [
      {
        id: 'sse-kova-1',
        blogger: 'Kova动量交易',
        stance: 'bearish',
        horizon: 'short',
        kind: 'view',
        headline: 'A股还有的跌',
        reason: '他在 10 月 27 日香港直播的标题里直言 A 股还有的跌。',
        caveat:
          '仅凭标题提炼：具体点位与反转条件看正片；这是直播标题给出的短期判断。',
        source: 'Kova动量交易',
        published: '10/27（香港直播）',
        note: '原片：https://www.youtube.com/watch?v=c05BoxZRe6Y',
      },
    ],
  },
];

/* ---------------- 10/30 批：水位线 2026-10-29；今日 9 个新条目，6 个观点入库 ----------------
   3 条丢弃：NaNa 10/29（"全军覆没了"为情绪化标题，无标的/倾向/期限）；老王 3 条（10/30 早盘：台積電/友達/聯電"要賣嗎/怎麼辦"、台光電"怎麼了"、聯電跌停"還有救"——全是提问句，未给方向与期限）。Kova Substack、Money or Life 均无新文（最新仍为 9/30 与 10/28）。 */
const BATCH_2026_10_30: SymbolViewGroup[] = [
  {
    symbol: 'GOOG',
    label: '谷歌',
    views: [
      {
        id: 'goog-sunny-1',
        blogger: '阳光财经',
        stance: 'cautious',
        horizon: 'short',
        kind: 'view',
        headline: '盘后仍在爆雷，抄底谷歌还太早',
        reason:
          '他在 10 月 29 日盘后视频的标题里问"谷歌什么时候能抄底"，同时说盘后又有两家公司财报爆雷，意思是跌势还没走完，现在动手抄底还太早。',
        caveat:
          '仅凭标题推断：触发抄底的具体条件与企稳信号看正片；这是盘后事件驱动的短期谨慎。',
        source: '阳光财经',
        published: '10/29（美东盘后视频）',
        note: '原片：https://www.youtube.com/watch?v=wCUn2t-uSNc',
      },
    ],
  },
  {
    symbol: 'SOX',
    label: '费城半导体',
    views: [
      {
        id: 'soxx-shiye-7',
        blogger: '视野环球财经',
        stance: 'bearish',
        horizon: 'short',
        kind: 'view',
        headline: '科技股上演跳水锦标赛，半导体多空激战',
        reason:
          '他在 10 月 29 日晚间视频的标题里形容科技股上演"跳水锦标赛"，AMZN、INTC 跟随下跌，QQQ 与 SOXX 的多空博弈正酣，并质疑 MSFT 发债回吐之后是否还行得通。',
        caveat:
          '仅凭标题提炼："跳水锦标赛"为情绪化措辞，多空博弈的结论与反转条件看正片；这是盘后事件驱动的短期偏空。',
        source: '视野环球财经',
        published: '10/29（美东盘后视频）',
        note: '原片：https://www.youtube.com/watch?v=53SJvdzJneM',
      },
    ],
  },
  {
    symbol: '000660.KS',
    label: 'SK海力士',
    views: [
      {
        id: 'skhynix-selina-1',
        blogger: 'Selina聊美股',
        stance: 'bullish',
        horizon: 'long',
        kind: 'view',
        headline: '三季报炸裂：HBM 卖方市场，五年长约锁定产能',
        reason:
          '她拆解 SK 海力士三季报：单季营收 104.6 万亿韩元、同比增 328%，营业利润率近 80%；HBM4 本季批量出货且盈利超预期，客户总需求是实际供应量的两倍多；已签五年长约锁定 2027—2028 年一半以上 HBM 产能——结论是 AI 彻底改变了存储的需求结构与定价曲线，不是普通周期顶。',
        caveat:
          '仅凭简介提炼：股价已先涨一段、"见顶了吗"的反方讨论与估值风险看正片；这是基本面驱动的结构性长期看多。',
        source: 'Selina聊美股',
        published: '10/29',
        note: '原片：https://www.youtube.com/watch?v=R2iZcXJmksU',
      },
    ],
  },
  {
    symbol: 'INTC',
    label: '英特尔',
    views: [
      {
        id: 'intc-talkjun-1',
        blogger: '投资TALK君',
        stance: 'bearish',
        horizon: 'short',
        kind: 'view',
        headline: '财报暴雷',
        reason: '他在第 1514 期节目标题里用"崩了"形容英特尔财报暴雷。',
        caveat:
          '仅凭标题提炼：暴雷的实质内容与企稳条件看正片；这是财报事件驱动的短期偏空。',
        source: '投资TALK君（第 1514 期）',
        published: '10/30',
        note: '原片：https://www.youtube.com/watch?v=lLNUraSFK90',
      },
    ],
  },
  {
    symbol: 'AMZN',
    label: '亚马逊',
    views: [
      {
        id: 'amzn-talkjun-1',
        blogger: '投资TALK君',
        stance: 'bullish',
        horizon: 'short',
        kind: 'view',
        headline: '给出超强指引',
        reason:
          '他在第 1514 期节目标题里说亚马逊给出超强指引，与英特尔的财报暴雷形成对照。',
        caveat:
          '仅凭标题提炼：指引的具体内容与走弱条件看正片；这是财报事件驱动的短期看好。',
        source: '投资TALK君（第 1514 期）',
        published: '10/30',
        note: '原片：https://www.youtube.com/watch?v=lLNUraSFK90',
      },
    ],
  },
  {
    symbol: 'SPX',
    label: '大盘',
    views: [
      {
        id: 'spx-kova-1',
        blogger: 'Kova动量交易',
        stance: 'bearish',
        horizon: 'short',
        kind: 'view',
        headline: '三倍做空大盘姿态不变',
        reason:
          '他在 10 月 29 日中国直播的标题里继续摆出三倍做空大盘的姿态，同场还提到 IOVA 单日跌 30%。',
        caveat:
          '仅凭标题提炼：杠杆做空的期限与反转条件看正片；这是直播标题给出的短期判断。',
        source: 'Kova动量交易',
        published: '10/29（中国直播）',
        note: '原片：https://www.youtube.com/watch?v=pt7uZ_FmeTw',
      },
    ],
  },
];

/* ---------------- 10/29 批：水位线 2026-10-28；今日 7 个新条目，4 个观点入库 ----------------
   5 条丢弃：阳光财经 10/28 盘后（"沃什：少开点会吧"无标的、无期限）；NaNa 10/28（"糟老头子坏的很"无标的）；Money or Life 10/28 晨（Rocket Lab"投资者必看"只做科普未给倾向；是 10/28 07:17 当期 cron 运行后 7 分钟发布的漏网，今次补核后仍丢弃）；老王 2 条（"法說前能買嗎？"、"台光電還能買？"均为提问句，未给方向与期限）。Kova Substack、Selina、Kova YouTube 均无新文。 */
const BATCH_2026_10_29: SymbolViewGroup[] = [
  {
    symbol: 'MSFT',
    label: '微软',
    views: [
      {
        id: 'msft-shiye-1',
        blogger: '视野环球财经',
        stance: 'bullish',
        horizon: 'short',
        kind: 'view',
        headline: 'AI 货币化成功上岸',
        reason:
          '他在 10 月 28 日盘后视频的标题里说微软 AI 货币化已经成功上岸，与谷歌的狼狈形成对比，短期看强。',
        caveat:
          '仅凭标题提炼："上岸"的实质细节与走弱条件看正片；这是财报事件驱动的短期判断。',
        source: '视野环球财经',
        published: '10/28（美东盘后视频）',
        note: '原片：https://www.youtube.com/watch?v=g3qLtJPUAxU',
      },
      {
        id: 'msft-talkjun-1',
        blogger: '投资TALK君',
        stance: 'bullish',
        horizon: 'short',
        kind: 'view',
        headline: '微软爆发，冰火两重天的强端',
        reason:
          '他在 10 月 29 日节目标题里把微软形容为"爆发"的一端，与谷歌的大跌形成冰火对照。',
        caveat:
          '仅凭标题提炼："爆发"的后续空间与反转条件看正片；同期还提到美联储大变动，宏观变量另看。',
        source: '投资TALK君',
        published: '10/29',
        note: '原片：https://www.youtube.com/watch?v=8-nquviNQ2E',
      },
    ],
  },
  {
    symbol: 'GOOG',
    label: '谷歌',
    views: [
      {
        id: 'goog-shiye-1',
        blogger: '视野环球财经',
        stance: 'bearish',
        horizon: 'short',
        kind: 'view',
        headline: '财报后鼻青脸肿，至少等一个季度',
        reason:
          '他在 10 月 28 日盘后视频的标题里说谷歌财报后"鼻青脸肿"，要"等一个季度"，判断短期翻身难。',
        caveat:
          '仅凭标题提炼：受挫的实质细节与翻盘条件看正片；这是财报事件驱动的短期偏空。',
        source: '视野环球财经',
        published: '10/28（美东盘后视频）',
        note: '原片：https://www.youtube.com/watch?v=g3qLtJPUAxU',
      },
      {
        id: 'goog-talkjun-1',
        blogger: '投资TALK君',
        stance: 'bearish',
        horizon: 'short',
        kind: 'view',
        headline: '谷歌大跌，冰火两重天的弱端',
        reason:
          '他在 10 月 29 日节目标题里把谷歌形容为"大跌"的一端，与微软的爆发形成冰火对照。',
        caveat:
          '仅凭标题提炼：跌势的持续条件与企稳信号看正片；同期还提到美联储大变动，宏观变量另看。',
        source: '投资TALK君',
        published: '10/29',
        note: '原片：https://www.youtube.com/watch?v=8-nquviNQ2E',
      },
    ],
  },
];

const BATCH_2026_11_01: SymbolViewGroup[] = [
  {
    symbol: 'MSFT',
    label: '微软',
    views: [
      {
        id: 'msft-selina-1',
        blogger: 'Selina聊美股',
        stance: 'cautious',
        horizon: 'short',
        kind: 'view',
        headline: '盘后逼近历史前高，适合持有、不宜追高',
        reason:
          '她拆了 10 月 29 日盘后的财报：Azure 同比增速达 48%，是几家重金砸 AI 的巨头里唯一还保持正向自由现金流的，基本面她看得扎实；但她同时认为当前估值偏高、性价比不足，所以结论是拿住不加仓。',
        caveat:
          '她的前提是 12 月议息会议仍悬而未决：加息预期没彻底结束之前，科技股难有全面普涨、只会有结构性分化；盘后观点，待下个交易日价格验证。',
        source: 'Selina聊美股《谷歌盘后暴跌 11%！万亿市值蒸发……》',
        published: '10/31',
        note: '原片：https://www.youtube.com/watch?v=Kr1dHy8eHvs（微软段落为 part 4）',
      },
    ],
  },
];

/* ---------------- 11/03 批：11/02 盘后节目（视野环球） ----------------
   水位线 2026-11-01；今日 11 个新条目（9 源全抓成功；Kova Substack 与 Kova YT 无新内容），
   3 个观点入库，8 条丢弃：阳光财经（标题梗＋简介只有会员推广，无标的级内容）、
   NaNa（「翻车接人了！」标题梗、无标的）、Selina 11/02 直播（标题为事实描述＋提问，
   无明确倾向）、投资TALK君 1515 期（无标的、无可辨倾向、无期限）、Money or Life
   （Anthropic 为非上市公司、无标的）、老王 6 条（均为疑问句/话题时间轴，
   未给出明确倾向与期限）。 */
/* ---------------- 11/11 批：新云三大利空（Selina）+ Kova 继续 3 倍做空半导体 ----------------
   水位线 2026-11-08；9 源全抓成功，共 20 条新条目，3 条入库（2 个观点 + 1 个持仓），18 条丢弃：
   阳光财经 2 条（"微软突然又软了"无期限与理由、"英伟达抄底还是割肉"为开放提问，简介只有会员推广）；
   视野 2 条（多话题标题清单，简介只有会员推广，无具体观点与时间戳）；
   NaNa 2 条（"每天默念价值投资一百遍"无标的、"买巨头怎么全是雷"未点名，简介只有会员推广）；
   Selina 直播 2 条（11.10 抄底提问、11.9 见底提问，简介无观点细节）；
   投资TALK君 2 条（1517 期通胀与加息提问、1516 期"英伟达要卖吗"提问，简介只有链接）；
   Kova YouTube 2 条（两条同名"黄仁勋捅破了AI泡沫？"提问式标题，疑似重复上传，简介只有网站链接）；
   老王 6 条（均为台股内容，无美股标的观点）。
   Kova Substack（最新仍为 11/05）、Money or Life（最新 11/07）无新内容。 */
const BATCH_2026_11_11: SymbolViewGroup[] = [
  {
    symbol: 'CRWV',
    label: '新云算力',
    views: [
      {
        id: 'crwv-selina-2',
        blogger: 'Selina聊美股',
        stance: 'bearish',
        horizon: 'short',
        kind: 'view',
        headline: '三大利空压顶，财报前别抄底，反弹只当减仓窗口',
        reason:
          '她认为微软退租旧款 GPU 算力、收紧星云合作导致机房延期、谷歌砸 170 亿美元自建数据中心，三件事合起来动摇了新云的底层逻辑：巨头正从外包转向自建。CRWV 订单约 67% 靠微软，租金涨价红利见顶，债券收益率冲到约 15%、全年利息近 9 亿美元而经营利润仅 2 亿多，抗风险能力弱。',
        caveat:
          'CRWV 财报是板块风向标：若订单、指引、融资与微软合作的回应超预期，判断即需修正；若财报爆雷，整个新云板块会被带崩。据视频简介提炼，未看正片。',
        source: 'Selina聊美股',
        published: '11/10',
        note: '原片：https://www.youtube.com/watch?v=oF8RN2sbX3M',
      },
    ],
  },
  {
    symbol: 'NBIS',
    label: '新云算力',
    views: [
      {
        id: 'nbis-selina-2',
        blogger: 'Selina聊美股',
        stance: 'bearish',
        horizon: 'short',
        kind: 'view',
        headline: '别因相对稳健就冲进去抄底，板块联动不分好坏',
        reason:
          '她承认 NBIS 财务质地相对更好，但板块联动极强、情绪杀跌不分好坏：十月 CRWV 债暴跌时 NBIS 也跟跌一成，本周回调中跌幅甚至更大；NBIS 自身仍面临百亿美元级资本开支与融资压力，微软合作节奏变化同样会冲击收入确认。',
        caveat:
          '若 CRWV 财报超预期带动板块情绪修复，或 NBIS 在财报中给出订单与融资的明确利好，判断即需修正。据视频简介提炼，未看正片。',
        source: 'Selina聊美股',
        published: '11/10',
        note: '原片：https://www.youtube.com/watch?v=oF8RN2sbX3M',
      },
    ],
  },
  {
    symbol: 'SOX',
    label: '费城半导体',
    views: [
      {
        id: 'sox-kova-4-pos',
        blogger: 'Kova动量交易',
        stance: 'neutral',
        horizon: 'short',
        kind: 'position',
        headline: '已披露：继续持有 3 倍做空半导体',
        reason: '',
        caveat:
          '三倍杠杆做空有衰减与逼空风险；标题未披露具体工具、仓位大小与离场条件，大盘一侧未点名具体标的故未记入。',
        source: 'Kova动量交易',
        published: '11/10',
        note: '原片：https://www.youtube.com/watch?v=P33eNFYM80U',
      },
    ],
  },
];

/* ---------------- 11/08 批：中期选举后分化（Selina）+ 老王台股短视频 ----------------
   水位线 2026-11-07；9 源全抓成功，共 2 条真正新条目，1 个观点入库，1 条丢弃：
   Selina 11/07 晚「中期选举后，AI行情要变天？」（NVDA 长期分批越跌越买，1 条入库）；
   老王 11/08 短视频「短線空頭，什麼時候可以買？」（台股大盘提问、无标的，简介只有播客链接与免责声明）。
   其余 7 源无新内容（Kova Substack 最新仍为 11/05；阳光财经、视野、NaNa、投资TALK君、Money or Life、Kova YouTube 均无 11-07 之后的新条目）。 */
const BATCH_2026_11_08: SymbolViewGroup[] = [
  {
    symbol: 'NVDA',
    label: '英伟达',
    views: [
      {
        id: 'nvda-selina-1',
        blogger: 'Selina聊美股',
        stance: 'bullish',
        horizon: 'long',
        kind: 'view',
        headline: '芯片长期逻辑未动摇，分批越跌越买',
        reason:
          '她认为选举落地后资金在做风格切换：传统板块领涨、芯片与 AI 硬件回调，叠加数据中心用电与碳排放管控预期，压制了芯片采购需求预期；但这波调整更多是高增长预期向中速增长的修正，加前期领涨后的轮动与获利兑现，AI 算力与存储的核心需求并未证伪。',
        caveat:
          '分批布局、不一次性梭哈；若云厂商资本开支放缓超预期演变为需求断档，或 AI 算力与存储核心需求走弱，越跌越买的逻辑即失效。据视频简介提炼，未看正片。',
        source: 'Selina聊美股',
        published: '11/07',
        note: '原片：https://www.youtube.com/watch?v=H0LK-egYFm0',
      },
    ],
  },
];

/* ---------------- 11/07 批：11/06 盘后节目 ----------------
   水位线 2026-11-06；9 源全抓成功，共 7 条新条目，1 个观点入库，6 条丢弃：
   阳光财经（"净挑暴雷的买"为策略口号、未点名个股，简介只有会员推广）；
   NaNa（"深蹲后脚软起不来了"为市场比喻、无标的，简介只有会员推广）；
   Selina 直播 11.4 回放（"美股被错杀了？四季度大涨？"为设问，简介只列一串
   标的标签，未对任一标的给出明确倾向与期限）；Money or Life（SpaceX 星舰
   纪录片转载，无观点）；Kova YouTube 直播（"风浪越大鱼越贵"为波动市口号、
   无标的，简介只有网站链接）；老王短视频（"台股大跌时首先思考什么"为提问句，
   简介只有播客链接与免责声明）。Kova Substack、视野、投资TALK君无新内容。 */
const BATCH_2026_11_07: SymbolViewGroup[] = [
  {
    symbol: 'AAPL',
    label: '苹果',
    views: [
      {
        id: 'aapl-selina-1',
        blogger: 'Selina聊美股',
        stance: 'cautious',
        horizon: 'short',
        kind: 'view',
        headline: '财报破纪录、股价却大跌：短期先看内存涨价压毛利',
        reason:
          '她拆解苹果财报：单季营收 1145 亿美元、同比涨 12%，全年营收创新高，但盘后股价一度跌超 4%；内存涨价正在啃食利润，毛利率已较上季下滑，下季度指引毛利率 45% 到 46%、营收增速 7% 到 10%，均低于市场预期。',
        caveat:
          '方向取决于两件事：内存成本压力何时见顶、AI 付费变现何时跑通；成本见顶或 AI 收入兑现，短期压制即缓解。据视频简介提炼，未看正片。',
        source: 'Selina聊美股',
        published: '11/06',
        note: '原片：https://www.youtube.com/watch?v=AaFeSxYiHUM',
      },
    ],
  },
];

/* ---------------- 11/06 批：11/05 盘后节目 + Kova Substack 长文 ----------------
   水位线 2026-11-04；9 源全抓成功，共 18 条新条目，2 个观点入库，16 条丢弃：
   Kova Substack 长文内观点二、观点三在付费墙后（仅见标题，正文不可见）；
   阳光财经 2 条（"美股暴跌，为什么和怎么办""24小时精彩反转"简介只有会员推广，
   无标的级内容）；视野 2 条（11/06"计划内建仓一只股票"未点名是哪只；
   11/05"半导体打爆，还能玩吗"为设问，简介只有会员推广）；NaNa 2 条
   （"Margin call 电话都打爆了"无标的；"牛市狂奔？？？"为设问）；Selina
   2 条直播（11/06"美股崩盘"与 11/05"选举对美股的三大影响"均为设问，
   简介只有标签与会员推广）；投资TALK君 2 条（"美股血流成河"无标的；
   美光短视频"毛利见顶就该跑？"为设问）；Money or Life（"投资美股两年"
   为个人回顾，无标的/倾向）；老王 5 条（均为提问句或话题时间轴，
   未给出明确倾向与期限）。Kova YouTube 无新内容。 */
const BATCH_2026_11_06: SymbolViewGroup[] = [
  {
    symbol: 'LLY',
    label: '礼来',
    views: [
      {
        id: 'lly-kova-1',
        blogger: 'Kova动量交易',
        stance: 'neutral',
        horizon: 'long',
        kind: 'view',
        headline: 'AI叙事不构成持有理由，价值看GLP-1兑现',
        reason:
          '他在长文里拆解三季报：利润由GLP-1药物驱动，电话会上管理层与分析师全程未谈AI；AI投入相对研发预算很小，更像一份期权而非经营变量。',
        caveat:
          '若礼来开始披露可归因于AI的效率指标、或把AI写进业绩指引，观点即被推翻；12月7日投资者交流会是第一个检验点。',
        source: 'Kova动量交易 Substack《AI制药最大的赢家，可能不是AI公司》',
        published: '11/05',
        note: '原文：https://kovainvest.substack.com/p/aiai',
      },
    ],
  },
  {
    symbol: 'MRVL',
    label: '迈威尔',
    views: [
      {
        id: 'mrvl-selina-1',
        blogger: 'Selina聊美股',
        stance: 'cautious',
        horizon: 'short',
        kind: 'view',
        headline: '方向正确，但价格需要证明，兑现前不追高',
        reason:
          '她认为收购光连接龙头的方向正确、逻辑通顺，但23.9%溢价把未来数年增长提前打满、股权大幅摊薄，交割又要等到2028年上半年。',
        caveat:
          '在看到订单兑现、协同落地、新增利润覆盖摊薄之前，不建议只凭"AI需要光"追高；三点观察：纸面订单能否变现、联合方案能否拿到真单、利润能否覆盖成本。',
        source: 'Selina聊美股',
        published: '11/05',
        note: '原片：https://www.youtube.com/watch?v=Jfai_egj4Bk',
      },
    ],
  },
];

/* ---------------- 11/04 批：11/03 盘后节目 ----------------
   水位线 2026-11-03；9 源全抓成功，共 9 条新条目，6 个观点入库，8 条/段丢弃：
   阳光财经 11/03 盘后（AMD 仅"盘后急涨"事实陈述、无观点；"大盘还要再跌9%"属
   第三方"砖家"且标题带问号质疑，未明确博主本人倾向）、NaNa 11/03（"选后真能暴涨？"
   无标的）、Selina 2 条（11/03 INTC"十年抄底还是深渊开始"、11/03 直播"选举后
   会大涨吗"均为设问式，未明确给出倾向）、老王 3 条（"利空出尽？""被错杀？"
   "能抱？能买？"均为提问句）、视野"横扫概率极高，AI承压"（所指标的与方向不明）。
   Kova Substack（最新 10/23）、投资TALK君（最新 11/01）、Money or Life（最新 11/02）
   无新文。 */
const BATCH_2026_11_04: SymbolViewGroup[] = [
  {
    symbol: 'AMD',
    label: '超威半导体',
    views: [
      {
        id: 'amd-shiye-1',
        blogger: '视野环球财经',
        stance: 'bullish',
        horizon: 'short',
        kind: 'view',
        headline: 'AMD 前瞻大好，但暗藏隐忧',
        reason:
          '他在 11/03 盘后节目的标题里形容 AMD 的前瞻大好，明显偏向看好一侧，同时用"暗藏隐忧"给出了保留。',
        caveat:
          '仅凭标题提炼：前瞻与隐忧的具体论证、他的反转条件要看正片；财报盘后节目的事件驱动短期信号。',
        source: '视野环球财经',
        published: '11/03（美东 11/03 盘后节目）',
        note: '原片：https://www.youtube.com/watch?v=IcDRffqDfTo',
      },
    ],
  },
  {
    symbol: 'PLTR',
    label: '帕兰蒂尔',
    views: [
      {
        id: 'pltr-shiye-1',
        blogger: '视野环球财经',
        stance: 'bearish',
        horizon: 'short',
        kind: 'view',
        headline: '增速放缓，估值高不可攀',
        reason:
          '他在同一期标题里指出 PLTR 增速放缓，同时形容价格高不可攀，指向短期偏空。',
        caveat:
          '仅凭标题提炼：他的数据口径与反转条件看正片；事件驱动的短期信号。',
        source: '视野环球财经',
        published: '11/03（美东 11/03 盘后节目）',
        note: '原片：https://www.youtube.com/watch?v=IcDRffqDfTo',
      },
    ],
  },
  {
    symbol: 'SOX',
    label: '费城半导体',
    views: [
      {
        id: 'sox-kova-4',
        blogger: 'Kova动量交易',
        stance: 'bearish',
        horizon: 'short',
        kind: 'view',
        headline: '继续做空半导体，方向维持不动',
        reason:
          '他在 11/03 直播标题里继续摆出三倍做空半导体的姿态，与 10/23 起披露的做空方向一致。',
        caveat:
          '仅凭标题提炼：杠杆做空的期限与转手条件看正片；三倍杠杆有衰减与逼空风险。',
        source: 'Kova动量交易',
        published: '11/03（中国直播）',
        note: '原片：https://www.youtube.com/watch?v=bvm6AXXGRuQ',
      },
      {
        id: 'sox-kova-4-pos',
        blogger: 'Kova动量交易',
        stance: 'neutral',
        horizon: 'short',
        kind: 'position',
        headline: '已披露：继续持有 3x 做空半导体',
        reason: '',
        caveat: '杠杆方向产品本身的衰减与反向挤压风险由产品承担，不是"稳赚"承诺。',
        source: 'Kova动量交易',
        published: '11/03（中国直播）',
        note: '原片：https://www.youtube.com/watch?v=bvm6AXXGRuQ',
      },
    ],
  },
  {
    symbol: 'SPX',
    label: '大盘',
    views: [
      {
        id: 'spx-kova-2',
        blogger: 'Kova动量交易',
        stance: 'bearish',
        horizon: 'short',
        kind: 'view',
        headline: '三倍继续做空大盘',
        reason:
          '他在 11/03 直播标题里继续摆出三倍做空大盘的姿态，空头立场未变。',
        caveat:
          '仅凭标题提炼：做空期限与反转条件看正片；这是直播标题给出的短期判断。',
        source: 'Kova动量交易',
        published: '11/03（中国直播）',
        note: '原片：https://www.youtube.com/watch?v=bvm6AXXGRuQ',
      },
      {
        id: 'spx-kova-2-pos',
        blogger: 'Kova动量交易',
        stance: 'neutral',
        horizon: 'short',
        kind: 'position',
        headline: '已披露：继续持有 3x 做空大盘',
        reason: '',
        caveat: '杠杆方向产品本身的衰减与反向挤压风险由产品承担，不是"稳赚"承诺。',
        source: 'Kova动量交易',
        published: '11/03（中国直播）',
        note: '原片：https://www.youtube.com/watch?v=bvm6AXXGRuQ',
      },
    ],
  },
];

const BATCH_2026_11_03: SymbolViewGroup[] = [
  {
    symbol: 'AAPL',
    label: '苹果',
    views: [
      {
        id: 'aapl-shiye-1',
        blogger: '视野环球财经',
        stance: 'bearish',
        horizon: 'short',
        kind: 'view',
        headline: 'AAPL 多个业务增速放缓',
        reason:
          '他在 11/02 盘后节目里把 AAPL 放在标题首条：多个业务的增速都在放缓，是当天看空的重点之一。',
        caveat:
          '仅凭标题提炼：具体的增速口径、对应段落与他的反转条件要看正片；这是事件驱动的短期信号。',
        source:
          '视野环球财经《美股 AAPL多个增速放缓！ORCL再融资，信贷雪上加霜！MRVL收购LITE，双方股东都不满意！…》',
        published: '11/02（美东 11/02 盘后节目）',
        note: '原片：https://www.youtube.com/watch?v=qcdt6yQKt_4',
      },
    ],
  },
  {
    symbol: 'ORCL',
    label: '甲骨文',
    views: [
      {
        id: 'orcl-shiye-1',
        blogger: '视野环球财经',
        stance: 'bearish',
        horizon: 'short',
        kind: 'view',
        headline: 'ORCL 再融资，信贷担忧加重',
        reason:
          '他在同一期里提到 ORCL 又要再融资，并形容当前的信贷环境是雪上加霜，指向债务成本的压力。',
        caveat:
          '仅凭标题提炼：融资规模、条款与他的完整逻辑看正片；事件驱动的短期信号。',
        source:
          '视野环球财经《美股 AAPL多个增速放缓！ORCL再融资，信贷雪上加霜！MRVL收购LITE，双方股东都不满意！…》',
        published: '11/02（美东 11/02 盘后节目）',
        note: '原片：https://www.youtube.com/watch?v=qcdt6yQKt_4',
      },
    ],
  },
  {
    symbol: 'MRVL',
    label: '迈威尔',
    views: [
      {
        id: 'mrvl-shiye-1',
        blogger: '视野环球财经',
        stance: 'cautious',
        horizon: 'short',
        kind: 'view',
        headline: 'MRVL 收购 LITE，两边股东都不买账',
        reason:
          '他报道 MRVL 对 LITE 的收购交易，特别点出双方股东都不满意——市场当下并不认可这笔交易。',
        caveat:
          '仅凭标题提炼：交易条款、他的时间轴判断看正片；收购宣布带来的短期谨慎，不涉及交易长期整合能否成功。',
        source:
          '视野环球财经《美股 AAPL多个增速放缓！ORCL再融资，信贷雪上加霜！MRVL收购LITE，双方股东都不满意！…》',
        published: '11/02（美东 11/02 盘后节目）',
        note: '原片：https://www.youtube.com/watch?v=qcdt6yQKt_4',
      },
    ],
  },
];

/* ---------------- 11/12 批：CRWV 财报大超预期（Selina 11.11 直播）+ NVDA 最大危机（TALK君 1518 期）+ 大盘反弹最简单部分走完（视野）
   水位线 2026-11-11；今日 11 个新条目，3 个观点入库，8 条丢弃：
   Kova Substack（最新仍为 11/05）、Money or Life（最新仍为 11/07）无新内容；
   阳光财经（"ANT能不能买"为提问且 ANT 未上市，"达子盘后崩"为事实陈述，简介只有会员推广）；
   视野 11/11 晚（多话题标题清单，无单一明确倾向；"持仓计划更新"未披露具体标的与数量，未记入持仓）；
   NaNa（"为什么受伤的总是我"为情绪标题，无标的/倾向/期限）；
   Kova YouTube（"双十一"直播标题无内容，简介只有网站链接）；
   老王 4 条（均为台股内容，无美股标的观点）。 */
const BATCH_2026_11_12: SymbolViewGroup[] = [
  {
    symbol: 'CRWV',
    label: '新云算力',
    views: [
      {
        id: 'crwv-selina-3',
        blogger: 'Selina聊美股',
        stance: 'bullish',
        horizon: 'short',
        kind: 'view',
        headline: '财报大超预期，资本支出持续性增加',
        reason:
          '她在 11 月 11 日晚直播里说 CRWV 财报大超预期、资本支出持续性增加，财报落地后短期情绪转向积极。',
        caveat:
          '仅凭标题提炼：财报超预期的具体口径与她的后续操作建议看正片；前一日她还提示财报前别抄底、反弹只当减仓窗口，财报落地后判断是否修正待正片确认；"重仓猛干"是节目提问，不是结论。',
        source: 'Selina聊美股',
        published: '11/11（美东 11/11 晚直播）',
        note: '原片：https://www.youtube.com/watch?v=9MTqwsONkBA',
      },
    ],
  },
  {
    symbol: 'NVDA',
    label: '英伟达',
    views: [
      {
        id: 'nvda-talkjun-2',
        blogger: '投资TALK君',
        stance: 'bearish',
        horizon: 'short',
        kind: 'view',
        headline: '英伟达迎来最大危机',
        reason:
          '他在第 1518 期节目标题里说英伟达迎来最大危机，并给出开仓逻辑，是事件驱动的短期偏空。',
        caveat:
          '仅凭标题提炼："最大危机"的实质内容、"开仓逻辑"指的是抄底建仓还是做空、以及触发条件都要看正片；"最大危机"是节目措辞。',
        source: '投资TALK君（第 1518 期）',
        published: '11/11（美东 11/11 晚节目）',
        note: '原片：https://www.youtube.com/watch?v=PUGJ4yhNt88',
      },
    ],
  },
  {
    symbol: 'SPX',
    label: '大盘',
    views: [
      {
        id: 'spx-shiye-2',
        blogger: '视野环球财经',
        stance: 'cautious',
        horizon: 'short',
        kind: 'view',
        headline: '大盘反弹最简单部分走完',
        reason:
          '他在 11 月 11 日盘后视频的标题里说大盘反弹最简单的一段已经走完，意思是接下来再往上走没那么容易。',
        caveat:
          '仅凭标题提炼：反弹后半段的判断依据与他的反转条件看正片；"最简单部分走完"是他对反弹节奏的描述，不等于看空大盘趋势。',
        source: '视野环球财经',
        published: '11/11（美东盘后视频）',
        note: '原片：https://www.youtube.com/watch?v=84hnnVx-8AQ',
      },
    ],
  },
];

/* ---------------- 11/13 批：Selina 11.12 直播看空大盘（"明天还会跌，别抄底"）+ Kova 11.12 直播继续三倍做空半导体
   水位线 2026-11-12；今日 11 个新条目，2 个观点入库，9 条丢弃：
   Kova Substack（最新仍为 11/05）无新内容；
   阳光财经（"英伟达千亿大换手，特斯拉盘中急升"为事件描述，无明确倾向/期限）；
   视野 11/12 晚（多话题标题清单，无单一明确倾向；"黄仁勋辞职"说法未核实，不作依据）；
   NaNa（"一切尘埃落定"为情绪标题，无标的/倾向/期限）；
   Selina 11/12 10:02（"AMD 暴跌 17% 背后"为设问标题，简介只说下跌是获利了结与重估，未给出明确倾向）；
   投资TALK君 1519 期（"出轨案"对 AI 行业影响，无明确标的/倾向）；
   Money or Life（预测市场 Kalshi/Polymarket 解析，无可跟踪上市标的）；
   老王 3 条（"Nvidia 利空出盡？"为设问、余为台股内容，无明确美股标的倾向）。 */
/* ---------------- 11/14 批：黄仁勋卸任后的 NVDA 护城河 + 闪迪腰斩拆解 ----------------
   水位线 2026-11-13；今日 7 个新条目（Kova Substack 全文 + 6 个 YT 新视频），
   2 个观点入库，5 条丢弃：NaNa Burry 期（简介全是推广、无标的无倾向）、
   视野环球财经半导体期（标题多标的口号合集、简介全是会员推广，无单一标的
   明确倾向与期限）、阳光财经 NVDA 期（标题疑问句、简介无实质内容）、
   Selina 赚钱 7 步骤直播（教学内容、无标的）、老王国安基金 Shorts
   （台股、无美股标的）。另：Kova 文中 AMD/AVGO/CRWV 仅为反应日涨跌观察，
   作者明确不作因果判断，不成观点。 */
const BATCH_2026_11_14: SymbolViewGroup[] = [
  {
    symbol: 'NVDA',
    label: '英伟达',
    views: [
      {
        id: 'nvda-kova-1',
        blogger: 'Kova动量交易',
        stance: 'cautious',
        horizon: 'long',
        kind: 'view',
        headline: '护城河还在变宽，但守城代价涨得更快',
        reason:
          '他逐份读了 8-K、委托书与季报后认为，CUDA 开发者生态与 2028 年前的产品路线图已写进代码和合同、日常由工程运营团队推动，仍属公司能力；但供应承诺一季从 1190 亿涨到 2790 亿，股权投资与担保敞口合计逾千亿，下一轮大客户合同、生态投资与 2029 年后的架构押注仍系于黄仁勋本人。',
        caveat:
          '11 月 17 日财报与正式 CEO 人选是验证点；若新任 CEO 稳住大客户与生态投资节奏，谨慎看法失效；市场一周给卸任定的价约 11% 是偏宽上限，还混着行业因素。',
        source: 'Kova动量交易',
        published: '11/14',
        note: '原文：https://kovainvest.substack.com/p/6ef（后半估值节在付费墙后，本条只依据可见全文）',
      },
    ],
  },
  {
    symbol: 'SNDK',
    label: '闪迪',
    views: [
      {
        id: 'sndk-selina-1',
        blogger: 'Selina聊美股',
        stance: 'cautious',
        horizon: 'long',
        kind: 'view',
        headline: '腰斩之后基本盘还在，但周期顶部预期已打进价格',
        reason:
          '她拆财报后认为，业绩本身超预期却大跌，核心是涨价斜率放缓；但 8 家大客户最长 15 年长约、保底收入 889 亿美元，能承受现货价跌近三成仍不亏，叠加零有息债务与低市盈率，基本盘未垮。',
        caveat:
          '最大变量是 SK 海力士 2027 年扩产信号与供需缺口何时缓解；若长约执行不及预期或对手扩产超预期，谨慎看法转偏空。仅凭简介提炼：抄底还是跑路的结论看正片。',
        source: 'Selina聊美股',
        published: '11/13',
        note: '原片：https://www.youtube.com/watch?v=azZgKt54Hfc',
      },
    ],
  },
];

const BATCH_2026_11_13: SymbolViewGroup[] = [
  {
    symbol: 'SPX',
    label: '大盘',
    views: [
      {
        id: 'spx-selina-1',
        blogger: 'Selina聊美股',
        stance: 'bearish',
        horizon: 'short',
        kind: 'view',
        headline: '美股明天还会跌，别抄底',
        reason:
          '她在 11 月 12 日晚直播标题里断言美股明天还会跌、劝别抄底，并说有三个理由支撑这个判断。',
        caveat:
          '仅凭标题提炼：三个理由的具体内容与她的反转条件看正片；"明天还会跌"是直播当晚的短期判断。',
        source: 'Selina聊美股',
        published: '11/12（美东 11/12 晚直播）',
        note: '原片：https://www.youtube.com/watch?v=i_mGtHsfw1I',
      },
    ],
  },
  {
    symbol: 'SOX',
    label: '费城半导体',
    views: [
      {
        id: 'sox-kova-5',
        blogger: 'Kova动量交易',
        stance: 'bearish',
        horizon: 'short',
        kind: 'view',
        headline: '继续三倍做空半导体',
        reason:
          '他在 11 月 12 日直播标题里写明三倍做空半导体，与他 10 月下旬以来披露的 3 倍做空半导体持仓方向一致。',
        caveat:
          '仅凭标题提炼：三倍做空的具体标的、仓位与止损看正片；标题另提"黄仁勋卸任英伟达"，该说法未核实、不作为本条依据。',
        source: 'Kova动量交易',
        published: '11/12（美东 11/12 直播）',
        note: '原片：https://www.youtube.com/watch?v=Zki7OfXcWUk',
      },
    ],
  },
];

/* ---------------- 11/15 批：Selina 亚马逊财报拆解（AWS 是核心锚） ----------------
   水位线 2026-11-14；今日 3 个新条目（过去约 24 小时，11/14 13:17 UTC 之后发布），
   1 个观点入库，2 条丢弃：老王 Shorts（"空頭行情可以搶反彈嗎？"为提问句，
   台股方法论、无具体标的/倾向/期限，简介只有播客推广）；Money or Life
   （"黑天鹅来了，怎么办？"为提问标题、无标的，简介只有频道介绍与会员推广）。
   其余 6 源无新内容：Kova Substack（最新仍为 11/14 NVDA 文，已入库）、
   阳光财经、视野环球财经、NaNa、投资TALK君、Kova YouTube 均无新条目。
   11/14 白天已由 11/14 批裁定过的 5 条（视野半导体期、阳光 NVDA 期、
   Selina 7 步骤直播、老王国安基金 Shorts、NaNa Burry 期）不再重复裁定。 */
const BATCH_2026_11_15: SymbolViewGroup[] = [
  {
    symbol: 'AMZN',
    label: '亚马逊',
    views: [
      {
        id: 'amzn-selina-2',
        blogger: 'Selina聊美股',
        stance: 'bullish',
        horizon: 'short',
        kind: 'view',
        headline: '盘后暴跌 12% 次日几乎全收回来，AWS 增长是核心锚',
        reason:
          '她拆财报后认为，亚马逊盘后一度暴跌 12%、次日收盘只微跌 1.4%，几乎收回全部跌幅；AWS 单季营收 460 亿美元、同比增 39%，积压订单 5780 亿美元，管理层指引 2027—2028 年仍能保持 40% 以上增长，是市场愿意宽容的底气。',
        caveat:
          '自由现金流过去 12 个月为负 424 亿美元、长期债务从 656 亿升至 1731 亿，表外机房租约另有约 1649 亿；估值逻辑已切换为 AI 算力核心资产，AWS 增长指引能否持续兑现是决定方向的关键。仅凭简介提炼：标题以问号收尾，"抄底机会"的明确结论看正片。',
        source: 'Selina聊美股',
        published: '11/14（美东 11/14 晚视频）',
        note: '原片：https://www.youtube.com/watch?v=YfeAFwTiCEc',
      },
    ],
  },
];

/* ---------------- 11/17 批：Kova 苹果避风港拆解 + 三倍做空延续 + 视野继续看好台积电 ----------------
   水位线 2026-11-15（11/16 未出批，本批覆盖 11/15 13:17 UTC 之后发布的全部新条目，
   含 11/16 全天与 11/17 盘前）；今日 13 个新条目，4 个观点入库，10 条丢弃：
   老王 5 条全是台股（11/17 主节目台积电/鸿海/国巨/台玻、两期浦男搜股、高盛看空台股
   Shorts、臻鼎 Shorts），无美股标的；投资TALK君 2 条（1521 期多话题合集、无单一标的
   明确倾向；1520 期"出轨案"对 AI 行业影响分析、无单一标的）；Money or Life
   （Anthropic 未上市、无可交易标的，简介只有频道介绍）；NaNa（标题含糊"又开始搞事儿了"、
   简介全是会员推广，无标的无倾向）；阳光财经（标题感慨本周开局大跌、简介全是推广，
   无单一标的与明确倾向/期限）。Selina 无新内容。视野同期 NVDA 财报风险与大盘年底波动
   只作话题、未给出方向，不另立观点。 */
const BATCH_2026_11_17: SymbolViewGroup[] = [
  {
    symbol: 'AAPL',
    label: '苹果',
    views: [
      {
        id: 'aapl-kova-1',
        blogger: 'Kova动量交易',
        stance: 'cautious',
        horizon: 'short',
        kind: 'view',
        headline: '避风港的溢价太贵，近端利润撑不起新高',
        reason:
          '他拆了苹果 2026 财年 10-K 与电话会后认为，苹果在 AI 抛售中逆势创新高，按 2027 年预期市盈率 37 倍、相对标普约两倍、均为历史最高，但下一年每股收益预期只增 4.9%、分析师均价还低于现价；按公司 12 月季度指引推算，营业利润同比在 -4.8% 到 +2.9% 之间，存储与 AI 成本把利润压进平台期。',
        caveat:
          '护城河本身未变窄（25 亿台设备、服务毛利率 76%），指引也可能偏保守；后半篇估值与情景节在付费墙后，本条只依据可见全文；若存储成本出现拐点或服务增速回升，谨慎看法失效。',
        source: 'Kova动量交易',
        published: '11/16',
        note: '原文：https://kovainvest.substack.com/p/ai（后半估值节在付费墙后，本条只依据可见全文）',
      },
    ],
  },
  {
    symbol: 'SOX',
    label: '费城半导体',
    views: [
      {
        id: 'sox-kova-6',
        blogger: 'Kova动量交易',
        stance: 'bearish',
        horizon: 'short',
        kind: 'view',
        headline: '继续三倍做空半导体',
        reason:
          '他在 11 月 16 日直播标题里重申继续三倍做空半导体，与 10 月下旬以来披露的做空方向一致。',
        caveat:
          '仅凭标题提炼：三倍做空的具体标的、仓位与止损看正片；这是直播标题给出的短期判断。',
        source: 'Kova动量交易',
        published: '11/16（美东 11/16 直播）',
        note: '原片：https://www.youtube.com/watch?v=q2w0fCzuLGg',
      },
    ],
  },
  {
    symbol: 'SPX',
    label: '大盘',
    views: [
      {
        id: 'spx-kova-3',
        blogger: 'Kova动量交易',
        stance: 'bearish',
        horizon: 'short',
        kind: 'view',
        headline: '继续三倍做空大盘',
        reason:
          '他在同一场 11 月 16 日直播标题里重申继续三倍做空大盘，空头立场未变。',
        caveat:
          '仅凭标题提炼：做空期限与反转条件看正片；这是直播标题给出的短期判断。',
        source: 'Kova动量交易',
        published: '11/16（美东 11/16 直播）',
        note: '原片：https://www.youtube.com/watch?v=q2w0fCzuLGg',
      },
    ],
  },
  {
    symbol: 'TSM',
    label: '台积电',
    views: [
      {
        id: 'tsm-shiye-1',
        blogger: '视野环球财经',
        stance: 'bullish',
        horizon: 'long',
        kind: 'view',
        headline: '继续看好台积电',
        reason:
          '他在 11 月 17 日节目标题里重申继续看好台积电，并把英伟达财报风险与大盘年底波动列为同期的关注点。',
        caveat:
          '仅凭标题提炼：看好的具体理由与证伪条件看正片；"大盘年底前波动"与"NVDA 财报风险"只是话题、未给出方向，不作为本条依据。',
        source: '视野环球财经',
        published: '11/17',
        note: '原片：https://www.youtube.com/watch?v=cifo3KBc3FY',
      },
    ],
  },
];

/* ---------------- 11/21 批：水位线 2026-11-20；今日 9 个新条目，2 条入库（2 个观点），7 条丢弃 ----------------
   入库：Kova Substack ANT 长文（11/21 凌晨发布，首日 1.76 万亿美元市值 vs 未来一年约 707 亿美元已签付款）；
   Selina NVDA 财报深度拆解（11/20 07:23 CST 发布，恰在昨日运行之后：财报接近满分、指引超预期，但 CEO 悬念压制短期走势，150 美元为多空线）。
   与 11/17 批 Selina NVDA「看好/长期」对照：本条只反映财报后的短期判断，长期方向她仍留待基本面与 AI 趋势验证。
   7 条丢弃：阳光财经（"这次真的崩盘"只描述大盘暴跌，无标的/倾向/期限，简介只有会员推广）；
   视野环球财经（"踩踏暴跌一步到位"为多话题标题，简介只有会员推广）；
   NaNa（"每天活在爆仓中"为口号标题，无标的）；
   Selina 11.20 直播（问号标题 + 多标的清单，无单一标的的明确倾向与期限；同日 NVDA 深度视频已给出结构化观点）；
   投资TALK君（"美股血流成河"只描述大盘跌幅，无简介、无标的）；
   Kova YT（"GPU/Power is the true currency"只有标题与推广链接，无观点）；
   老王短视频（"台股長空？"为问号标题，台股话题、无美股标的）。
   注：11/20 白天发布的条目（美东日期 11/20，如 Money or Life 11/20、老王 0050 视频）已入 11/20 批；
   老王 11/20 06:51/06:00 的两条（右腳斷了/限空令）亦在 11/20 批的 6 条之中。 */
const BATCH_2026_11_21: SymbolViewGroup[] = [
  {
    symbol: 'ANT',
    label: 'Anthropic',
    views: [
      {
        id: 'ant-kova-1',
        blogger: 'Kova动量交易',
        stance: 'cautious',
        horizon: 'short',
        kind: 'view',
        headline: '好产品不等于好投资：首日 1.76 万亿美元市值，未来一年却有约 707 亿美元付款要付',
        reason:
          '他逐页读了招股书：三季度单季收入 169.6 亿美元、同比十余倍，但前九个月经营仍亏，研发一项就吃掉近六成收入；未来 12 个月已签付款约 707 亿美元，约为三季度算力费用的 1.8 倍；按他的测算，收入要保持每季环比约 25% 的增速，付款压力才不比三季度更重；护城河有使用数据支撑，但每季度都要靠新模型与研发投入重新挖。',
        caveat:
          '证伪坐标是四季度与 2027 年一季度财报里的收入环比增速与算力费用占比，增速持续高于测算线则判断需修正；RSS 全文末段截断，后三则判断与估值分析只见标题未见全文，本条只依据可见部分。',
        source: 'Kova动量交易 Substack《Claude 是好产品，Anthropic 就是好投资吗？》',
        published: '11/21（美东 11/21 凌晨文章）',
        note: '文章链接：https://kovainvest.substack.com/p/claude-anthropic',
      },
    ],
  },
  {
    symbol: 'NVDA',
    label: '英伟达',
    views: [
      {
        id: 'nvda-selina-3',
        blogger: 'Selina聊美股',
        stance: 'cautious',
        horizon: 'short',
        kind: 'view',
        headline: '财报接近满分股价却不涨：短期看 CEO 悬念，150 美元是多空线',
        reason:
          '她拆了财报：总营收 1,158 亿美元、同比翻倍，数据中心占 92% 以上；下季指引中值约 1,300 亿美元、环比再增 12% 以上，且已把中国数据中心收入按零计入，等于最坏情况先算进去了；但黄仁勋愿回、董事会未松口，仍是当前最大不确定性，会持续搅动股价；150 美元既是筹码密集区与心理关口，也有估值支撑，跌破则长期资金接盘空间有限，上方受人事悬念压制。',
        caveat:
          '若董事会松口、黄仁勋回归，或临时管理层稳住客户与执行、指引如期兑现，判断需修正；本条只依据视频简介文字，正片 19:27 起的操作建议未作推断。',
        source: 'Selina聊美股',
        published: '11/20',
        clip: '01:49 数据拆解；07:59 临时 CEO 与中国业务；13:55 黄仁勋回归悬念；19:27 150 美元多空线',
        note: '原片：https://www.youtube.com/watch?v=VKK5I8Y_J_A',
      },
    ],
  },
];

/* ---------------- 11/20 批：水位线 2026-11-18；今日 15 个新条目，1 条入库（1 个持仓披露），14 条丢弃 ----------------
   入库：Money or Life RKLB（11/19）——年内跌超 20% 仍坚定持有，按已披露持仓记 kind: position（中性、长期；沿用 11/18 批 SPCX 持仓披露先例）。
   14 条丢弃：Kova Substack 无新内容（最新仍为 11/17 TTWO 长文，已入 11/18 批）；
   阳光财经（"轮到AMD祭天，空头最近凶残"只描述空头轮动到 AMD，未给博主自己的倾向/期限，与 11/18 批"浑水做空英伟达"的丢弃口径一致）；
   视野环球财经（"标普SPY反转破位"只描述破位事件与"恐慌过后看关键点位"，未给明确方向与期限）；
   NaNa（"华尔街虾仁猪心"为口号标题，无标的/方向/期限）；
   Selina 11/19 直播（"科技股没救了？AI硬件彻底完蛋？"为问号标题，倾向无法确定）；
   Selina Burry 逃顶指标视频（讲指标方法，无标的/倾向）；
   投资TALK君（"市场怎么了？情绪面极低！"为问号标题，无标的）；
   Money or Life 11/20（"2026年美股至暗时刻已过吗？"为问号标题，无标的）；
   Kova YT（"Nov 19th Antropic IPO"只有标题，无观点）；
   老王 6 条（均为问号/多话题标题：0050 天量、台积电翻多、國巨止跌、聯電、何時止跌、外資賣、世芯-KY 目标价，无单一标的的明确倾向与期限）。
   注：11/18 白天发布的条目（美东日期 11/18）不晚于水位线 2026-11-18，按口径不在今日范围；11/19 运行已归档当日全量 feed 且无提交。 */
const BATCH_2026_11_20: SymbolViewGroup[] = [
  {
    symbol: 'RKLB',
    label: '火箭实验室',
    views: [
      {
        id: 'rklb-mol-pos2',
        blogger: 'Money or Life',
        stance: 'neutral',
        horizon: 'long',
        kind: 'position',
        headline: '已披露：RKLB 年内跌超 20% 仍坚定持有',
        reason: '',
        caveat:
          '标题只表明仍在持有，未说明持有理由、仓位与价位；"为什么"的解释在正片里，本条不作推断；不构成买卖判断。',
        source: 'Money or Life',
        published: '11/19',
        note: '原片：https://www.youtube.com/watch?v=gcSZLHs9Cn0',
      },
    ],
  },
];

/* ---------------- 11/18 批：水位线 2026-11-17（07:17 CST 运行后）；今日 11 个新条目，3 条入库（2 个观点 + 1 个持仓），8 条丢弃 ----------------
   入库：Kova Substack TTWO 长文（11/17 08:31 CST 发布，漏网）、Selina NVDA 深度拆解（11/17）、Selina 直播披露买入 SPCX（11/17）。
   8 条丢弃：阳光财经（"浑水做空英伟达"只转述他人做空消息与财报事件，未给博主自己的倾向/期限，简介只有会员推广）；
   视野环球财经（多话题标题清单：NVDA 采购/存储/NeoCloud/SPY 防守位，简介只有会员推广，无单一标的的明确倾向与期限）；
   NaNa（"老乡快回来"为口号标题，无标的/方向/期限）；
   Selina 11/17 17:46 直播（"英伟达风暴被低估了"为问号标题，简介只有标签列表，倾向无法确定；同日深度视频已给出结构化 NVDA 观点）；
   投资TALK君 1522 期（只转述黄仁勋想回归遭董事会拒绝的消息，未给倾向/期限，简介只有推广链接）；
   老王 2 条（"後黃仁勳時代？"为问号标题；"鴻海、廣達遭下修"只转述外资下修消息，未给博主自己的倾向/期限）。
   注：SPCX 经 SEC 招募书核实为 SpaceX 上市股票（Nasdaq: SPCX），10/21 批的「半导体前瞻」标签有误，历史 batch 不改，此处按实标注。
   Kova YT、Money or Life 均无新内容。 */
const BATCH_2026_11_18: SymbolViewGroup[] = [
  {
    symbol: 'TTWO',
    label: '游戏',
    views: [
      {
        id: 'ttwo-kova-1',
        blogger: 'Kova动量交易',
        stance: 'cautious',
        horizon: 'short',
        kind: 'view',
        headline: 'GTA VI 大卖几无悬念，但眼下追 TTWO 仍可能亏钱',
        reason:
          '他拆了 Take-Two 的季报与指引：发售季度每多 1 美元收入只有约 43 美分留成毛利、约 32 美分变成税前利润；全年经常性消费支出预计与上年持平，豪华版多收的 20 美元附加内容不是 GTA Online 式持续收钱的模式；发售后首个完整季度的净预订额与去年同期相近；股价两周已涨约 20%，大卖对应的价值大多不在本季也不在本财年。',
        caveat:
          '他明确说这三点不等于 GTA VI 会失败；若豪华版附加内容或 GTA Online 的经常性消费超预期、成本结构改善，判断需修正；RSS 全文末段截断，本条只依据可见全文。',
        source: 'Kova动量交易 Substack《所有人都知道 GTA VI 会大卖，为什么买 TTWO 仍可能亏钱？》',
        published: '11/17（美东 11/17 上午文章）',
        note: '文章链接：https://kovainvest.substack.com/p/gta-vi-ttwo',
      },
    ],
  },
  {
    symbol: 'NVDA',
    label: '英伟达',
    views: [
      {
        id: 'nvda-selina-2',
        blogger: 'Selina聊美股',
        stance: 'bullish',
        horizon: 'long',
        kind: 'view',
        headline: '暴跌杀的是情绪不是价值，分批布局、等财报验证',
        reason:
          '她认为本轮抛售全停留在情绪面，没有实锤证明公司经营、业务数据或 AI 需求出问题；市场真正定价的是黄仁勋会不会离开 CEO 位置，职位不受影响就只是情绪性砸盘；暴跌后明年前瞻市盈率约 18 倍、2028 年约 10 倍，营收增速约大盘 7 倍，估值已进入风险折价区间；中性偏保守的 DCF 约 280 美元。',
        caveat:
          '若调查导致黄仁勋真的离任、或下周财报证实基本面受损，判断即需修正；估值便宜不等于马上上涨，修复要看不确定性落地与业绩验证。',
        source: 'Selina聊美股',
        published: '11/17',
        clip: '01:34 风险在 CEO 会不会离任；05:59 估值拆解；11:25 分批建仓',
        note: '原片：https://www.youtube.com/watch?v=-PXj3EUdbDE',
      },
    ],
  },
  {
    symbol: 'SPCX',
    label: 'SpaceX',
    views: [
      {
        id: 'spcx-selina-pos',
        blogger: 'Selina聊美股',
        stance: 'neutral',
        horizon: 'short',
        kind: 'position',
        headline: '已披露：大跌中买入 SPCX',
        reason: '',
        caveat:
          '标题只披露买入，未说明买入规模、价位与持有期限；"大跌行情中的最优解"是节目提问，未下结论；SPCX 为 SpaceX 上市股票（Nasdaq: SPCX）。',
        source: 'Selina聊美股（美股直播 11.17）',
        published: '11/17',
        note: '原片：https://www.youtube.com/watch?v=KDqXMEnyiq4',
      },
    ],
  },
];

/* ---------------- 11/27 批：感恩节后半日，Selina 黄金专场 ----------------
   水位线 2026-11-26；今日 1 条超水位线的新内容（Selina 黄金专场，11/26 08:48
   CST 发布），2 个观点入库；其余各源最新条目均为 11-25 期（芝加哥时间 11-25
   晚至 11-26 凌晨发布），未超水位线，不处理；3 条丢弃：老王 11-27 三条（主
   节目台股问句无明确倾向、浦男搜股「恐慌結束了？」问句、一分钟短片「要買誰？」
   问句，全是提问、无可确定的标的/倾向/期限）。 */
const BATCH_2026_11_27: SymbolViewGroup[] = [
  {
    symbol: 'GLD',
    label: '黄金',
    views: [
      {
        id: 'gld-selina-1',
        blogger: 'Selina聊美股',
        stance: 'cautious',
        horizon: 'short',
        kind: 'view',
        headline: '至暗时刻还没到，12 月是关键',
        reason:
          '金价自年初高点回落约 37%，她认为主因不是避险逻辑坏了，而是流动性踩踏：AI 板块回调逼杠杆账户抛售流动性最好的黄金回笼现金；下半年利率权重重新主导，稍有加息或通胀风声金价就跳水。短期看流动性冲击是否见底、AI 债务风险会不会扩散。',
        caveat:
          '若 AI 头部公司扛住高利率、美联储降息周期开启，金价企稳；若出现连锁违约、流动性再紧张，可能再走一轮先跌后涨。12 月是验证窗口。',
        source: 'Selina聊美股',
        published: '11/26',
        note: '原片：https://www.youtube.com/watch?v=2THEWUGP1Jg',
      },
      {
        id: 'gld-selina-2',
        blogger: 'Selina聊美股',
        stance: 'neutral',
        horizon: 'long',
        kind: 'view',
        headline: '黄金不是赚钱主力，是组合的阻尼器',
        reason:
          '对普通家庭，黄金的定位是组合里的阻尼器而非盈利主力，合理配置约 5% 到 15%，靠定期再平衡管理仓位；当前做法是分批定投补仓、减掉非配置的投机仓位，不加杠杆、不用生活必需资金。',
        caveat:
          '长期要看黄金作为零息对冲资产的阻尼作用是否持续有效；若利率压力不解除或避险逻辑继续失效，配置价值打折。',
        source: 'Selina聊美股',
        published: '11/26',
        note: '原片：https://www.youtube.com/watch?v=2THEWUGP1Jg',
      },
    ],
  },
];

/* ---------------- 11/28 批：水位线 2026-11-27；今日 6 条新条目（含 Selina 直播重复上传 1 条），1 个观点入库 ----------------
   5 条未入库：阳光财经（"洗盘是否结束了？"提问式标题，无标的/方向/期限，简介只有会员推广）；
   Kova YouTube（"Gap up is it fake?" 纯提问，无标的/倾向）；
   老王（11-28 短视频"0050到底要不要賣？"提问句，台股 ETF，无方向）；
   Selina 直播重复上传 1 条（同标题，计 1 个节目）。
   NVDA（Selina 直播标题带问号、只凭标题定不了倾向，按规则丢弃；Mas 早上审核时剔除）。
   Kova Substack、视野环球财经、NaNa、投资TALK君、Money or Life 均无超水位线新内容。
   老王 11-27 早三条已在 11-27 批丢弃过，不重复计。 */
const BATCH_2026_11_28: SymbolViewGroup[] = [
  {
    symbol: 'DELL',
    label: '戴尔',
    views: [
      {
        id: 'dell-selina-1',
        blogger: 'Selina聊美股',
        stance: 'cautious',
        horizon: 'short',
        kind: 'view',
        headline: '订单是真的，坑还是陷阱看利润率兑现',
        reason:
          '她拆解戴尔财报：单季 AI 服务器收入 220 亿美元、同比增约 291%，新拿 AI 服务器订单 602 亿美元、积压订单增至 1323 亿美元且排到 2028 年，客户至今无推迟交货；股价却随恐慌大跌，订单景气与价格走势裂开一道口子。',
        caveat:
          'AI 服务器本身利润率仅约 5%，17% 的经营利润率靠传统服务器与存储撑着；产业链上她把戴尔放在"三明治"位置，上下游都没有定价权；下份财报（约明年 2 月底）要看利润率是否健康回落到约 15%、积压订单兑现速度。据视频简介提炼，未看正片。',
        source: 'Selina聊美股',
        published: '11/27',
        note: '原片：https://www.youtube.com/watch?v=y1TaHiVXFGk',
      },
    ],
  },
];

const BATCH_2026_11_26: SymbolViewGroup[] = [
  {
    symbol: 'ANF',
    label: '服装零售',
    views: [
      {
        id: 'anf-kova-1',
        blogger: 'Kova动量交易',
        stance: 'cautious',
        horizon: 'short',
        kind: 'view',
        headline: '财报超预期是真的，但单日涨两成跑得比指引快',
        reason:
          '三季度销售增 11%、同店增 6%，平均单价涨高个位数且少打折，品牌热度确实回来了；但 350 个基点的利润率扩张里涨价只占约 20 个基点，每股收益增 62% 扣掉关税退款和回购后只剩约三成，当天市值多约 11.5 亿美元、全年经营利润指引却只上调约 2%。',
        caveat:
          '四季度指引仍是销售增约 7%、单价涨中个位数且不预期促销回撤，若定价撑得住，谨慎看法作废。后三点详述在付费墙后，本条只依据可见全文。',
        source:
          'Kova动量交易 Substack《日涨近20%，曾经被年轻人抛弃的 A&F，为什么又卖得动了？》',
        published: '11/26',
        note: '文章链接：https://kovainvest.substack.com/p/20-a-and-f',
      },
    ],
  },
  {
    symbol: 'AEO',
    label: '服装零售',
    views: [
      {
        id: 'aeo-kova-1',
        blogger: 'Kova动量交易',
        stance: 'bearish',
        horizon: 'long',
        kind: 'view',
        headline: 'Hollister 少打折还能涨，留给 AEO 的价格空间更窄',
        reason:
          '青少年服装是同一笔钱包，Hollister 返校季同店增 5% 且少打折；市场却把 A&F 财报读成全行业利好，AEO 当天还涨 2.75%。这个读法只对了一半：需求在，但份额争夺里 AEO 的定价余地被压缩。',
        caveat:
          'AEO 将于 12 月 2 日收盘后发三季报，届时以同店与定价对照；若 AEO 同店与价格守得住，本条作废。',
        source:
          'Kova动量交易 Substack《日涨近20%，曾经被年轻人抛弃的 A&F，为什么又卖得动了？》',
        published: '11/26',
        note: '文章链接：https://kovainvest.substack.com/p/20-a-and-f',
      },
    ],
  },
];

const BATCH_2026_11_25: SymbolViewGroup[] = [
  {
    symbol: 'CRWD',
    label: '网络安全',
    views: [
      {
        id: 'crwd-kova-1',
        blogger: 'Kova动量交易',
        stance: 'cautious',
        horizon: 'long',
        kind: 'view',
        headline: '护城河是真的，但 116 亿美元溢价要等协同来证明',
        reason:
          'Zscaler 的零信任位置黏性很强：剩余履约义务 72.87 亿美元、约为 ARR 的 1.88 倍，大客户在增加，净新增 ARR 增速已回升到 22%；按 11.3 倍 ARR 买不算贵。但 116 亿美元溢价要靠协同兑现，Zscaler 增速指引本就放缓、资本开支占比还在爬升；CRWD 原股东持股摊到约 84.1%，换来的是一项增速更慢、开支更重的资产，交割还要约一年。',
        caveat:
          '若 5 亿美元年化成本协同落地、8,000 家未重叠客户交叉销售跑通，溢价站得住；只看自由现金流不扣股权激励时增厚成立，扣掉股权激励后结论反转。RSS 全文在估值分析前截断，本条只依据可见全文。',
        source:
          'Kova动量交易 Substack《作价 439 亿美元收购 Zscaler，CrowdStrike 买的是护城河，还是昂贵的整合承诺？》',
        published: '11/25',
        note: '文章链接：https://kovainvest.substack.com/p/439-zscalercrowdstrike',
      },
    ],
  },
  {
    symbol: 'PANW',
    label: '网络安全',
    views: [
      {
        id: 'panw-kova-1',
        blogger: 'Kova动量交易',
        stance: 'bearish',
        horizon: 'long',
        kind: 'view',
        headline: '合并后要面对第二个终端加网络全覆盖平台',
        reason:
          '交易完成后，CRWD 加 ZS 成为第二个同时覆盖终端与网络的平台，PANW 要在多个环节正面迎战，长期竞争压力上升。',
        caveat:
          '短期另有看点：交割前约一年的窗口里对手有争客机会，见本批 PANW 短期条目；窗口关闭后压力回来。',
        source:
          'Kova动量交易 Substack《作价 439 亿美元收购 Zscaler，CrowdStrike 买的是护城河，还是昂贵的整合承诺？》',
        published: '11/25',
        note: '文章链接：https://kovainvest.substack.com/p/439-zscalercrowdstrike',
      },
      {
        id: 'panw-kova-2',
        blogger: 'Kova动量交易',
        stance: 'bullish',
        horizon: 'short',
        kind: 'view',
        headline: '交割前约一年窗口，争客与估值参照双重利好',
        reason:
          '从公告到交割约有一年，Zscaler 客户可能因产品路线与合同条款生变而流失，PANW 有争客窗口；34% 的溢价成交价也给安全资产立了新的估值参照。',
        caveat: '长期仍要面对合并后的全覆盖平台，窗口关闭后压力回来。',
        source:
          'Kova动量交易 Substack《作价 439 亿美元收购 Zscaler，CrowdStrike 买的是护城河，还是昂贵的整合承诺？》',
        published: '11/25',
        note: '文章链接：https://kovainvest.substack.com/p/439-zscalercrowdstrike',
      },
    ],
  },
  {
    symbol: 'OKTA',
    label: '身份安全',
    views: [
      {
        id: 'okta-kova-1',
        blogger: 'Kova动量交易',
        stance: 'bullish',
        horizon: 'long',
        kind: 'view',
        headline: '终端与网络合并后，独立身份层更稀缺',
        reason:
          '终端与网络并入同一家公司手里后，独立的身份层变得更稀缺，并购想象随之上升。',
        caveat:
          'CRWD 已在身份领域与 Okta 直接竞争（收购 SGNL、推出 FalconID 多因素认证），稀缺不等于没有对手。',
        source:
          'Kova动量交易 Substack《作价 439 亿美元收购 Zscaler，CrowdStrike 买的是护城河，还是昂贵的整合承诺？》',
        published: '11/25',
        note: '文章链接：https://kovainvest.substack.com/p/439-zscalercrowdstrike',
      },
    ],
  },
  {
    symbol: 'FTNT',
    label: '网络安全',
    views: [
      {
        id: 'ftnt-kova-1',
        blogger: 'Kova动量交易',
        stance: 'bearish',
        horizon: 'long',
        kind: 'view',
        headline: '防火墙模式被点名，逻辑上偏利空',
        reason:
          '公告论证为守护数据中心而建的防火墙与 VPN 看不见、也拦不住直奔云端的流量，几乎是对防火墙主业模式的点名，逻辑上对 FTNT 偏利空。',
        caveat:
          '公告当天 FTNT 反而涨 5.3%，当日涨跌与逻辑归类方向不一致；Oppenheimer 认为交易可能迫使 FTNT 与 Check Point 加快并购。',
        source:
          'Kova动量交易 Substack《作价 439 亿美元收购 Zscaler，CrowdStrike 买的是护城河，还是昂贵的整合承诺？》',
        published: '11/25',
        note: '文章链接：https://kovainvest.substack.com/p/439-zscalercrowdstrike',
      },
    ],
  },
  {
    symbol: 'QQQ',
    label: '纳指',
    views: [
      {
        id: 'qqq-selina-1',
        blogger: 'Selina聊美股',
        stance: 'cautious',
        horizon: 'short',
        kind: 'view',
        headline: '投降式抛售，修复反弹在前、二次探底在后',
        reason:
          '纳指从 10 月高点回撤 19%，逼近 20% 的技术性熊市线；本轮是杠杆批量平仓引发的无差别抛售，AI 产业链未见基本面实质恶化，云巨头仍指引 2027 年继续加资本开支；历史上三次 19% 回撤都是先反弹、再二次探底。',
        caveat:
          '19% 几乎从来不是真正的底部，12 月税损收割可能带来二次探底；若云厂商资本开支指引反转或 AI 基本面被证伪，判断作废。',
        source: 'Selina聊美股',
        published: '11/24',
        clip: '08:46 历史上三次 19% 回撤；17:36 三种剧本推演',
        note: '原片：https://www.youtube.com/watch?v=gGgCTl3ltdQ',
      },
      {
        id: 'qqq-selina-2',
        blogger: 'Selina聊美股',
        stance: 'bullish',
        horizon: 'long',
        kind: 'view',
        headline: '19% 回撤不是长期牛市的终点',
        reason:
          '历史上三次纳指 19% 级别回撤（2018 年四季度、2022 年 4 月、2020 年 3 月）没有一次终结长期牛市；当前环境与 2018 年四季度最像：加息周期尾声、科技股先调、基本面未实质恶化；最可能的节奏是 2027 年初开启更强修复。',
        caveat:
          '12 月税损抛压与二次探底在前，修复要等压力释放；长期仍看 AI 算力需求曲线是否向上。',
        source: 'Selina聊美股',
        published: '11/24',
        clip: '08:46 历史上三次 19% 回撤；17:36 三种剧本推演',
        note: '原片：https://www.youtube.com/watch?v=gGgCTl3ltdQ',
      },
    ],
  },
];

const BATCH_2026_11_24: SymbolViewGroup[] = [
  {
    symbol: 'NVDA',
    label: '英伟达',
    views: [
      {
        id: 'nvda-selina-4',
        blogger: 'Selina聊美股',
        stance: 'bullish',
        horizon: 'short',
        kind: 'view',
        headline: '黄仁勋复任当天 NVDA 大涨约 30%，硬件科技瞬间转牛',
        reason:
          '董事会 11 月 23 日宣布黄仁勋复任 CEO，11 天的 CEO 悬念落地，NVDA 当日从 126 美元涨至约 165 美元，涨幅约 30%，连带硬件科技股整体转强。',
        caveat:
          '标题以「买吗？」收尾，是盘中即时反应而非收盘结论；国会听证与芯片出口调查仍在前面，单日情绪修复不等于疑虑全消，追高需防回落。',
        source: 'Selina聊美股（美股直播 11.23）',
        published: '11/23',
        note: '原片：https://www.youtube.com/watch?v=ghZs_uEJeWg',
      },
    ],
  },
];

/* ---------------- 11/29 批：水位线 2026-11-28；今日 2 条超水位线新内容，2 个观点入库 ----------------
   感恩节周末、美股休市，周六各源大多停更：Kova Substack 最新仍为 11/26（A&F 与
   CRWD/Zscaler 均已入 11-26 批）；阳光最新 11-27 晚（已入 11-28 批丢弃）；
   视野/NaNa/TALK君/MoL/Kova YT 均无超水位线新内容。
   1 条丢弃：老王 11-29 短视频「搶反彈不敢砍？多做多錯！」——台股大盘口号式短片，
   简介只有播客链接与免责声明，无标的级观点与期限，无法构成完整观点。 */
const BATCH_2026_11_29: SymbolViewGroup[] = [
  {
    symbol: 'CRWD',
    label: '网络安全',
    views: [
      {
        id: 'crwd-selina-1',
        blogger: 'Selina聊美股',
        stance: 'bullish',
        horizon: 'long',
        kind: 'view',
        headline: '长期仍看好：内生基本面扎实，端网一体是明确趋势',
        reason:
          '她拆解三季报：营收 15.83 亿美元、同比增 28%，ARR 62.6 亿美元连续五个季度加速，自由现金流利润率冲到 30%，全年新增 ARR 指引上调至 44%—45%；她认为端点加网络的一体化是 AI 安全的明确方向。',
        caveat:
          '收购要到 2028 财年下半年才交割，整合周期约两年；每年 10 亿美元交叉销售与 5 亿美元成本协同能否兑现未知，需跟踪内生增长与协同落地进度。据视频简介提炼，未看正片。',
        source: 'Selina聊美股',
        published: '11/28',
        clip: '15:10—片尾 长期还能看好吗',
        note: '原片：https://www.youtube.com/watch?v=xYm1t4FSaco',
      },
      {
        id: 'crwd-selina-2',
        blogger: 'Selina聊美股',
        stance: 'cautious',
        horizon: 'short',
        kind: 'view',
        headline: '短期下跌是情绪宣泄，不是基本面恶化',
        reason:
          '财报发布当天股价一度跌 12%、市值单日蒸发上百亿美元，她把这轮砸盘归因于市场对 439 亿美元收购的顾虑：28% 增速的公司去买 20% 增速的资产、溢价约 34% 且股权摊薄，协同兑现难度大、整合周期长。',
        caveat:
          '她把短期交易拆成看情绪释放：方向要等内生基本盘是否被破坏、整合能否落地来定；这不是抄底信号。据视频简介提炼，未看正片。',
        source: 'Selina聊美股',
        published: '11/28',
        clip: '10:35—15:10 市场砸盘的三层顾虑',
        note: '原片：https://www.youtube.com/watch?v=xYm1t4FSaco',
      },
    ],
  },
];

/* ---------------- 12/02 批：水位线 2026-11-29；18 条超水位线新条目，1 个观点入库 ----------------
   17 条未入库：阳光财经 2 条（标题为致敬/提问与大盘 V 形描述，无标的级倾向，简介只有会员推广）；
   视野环球财经 2 条（「见底了吗」提问式、「越来越高，圣诞前波动」方向含糊，简介只有会员说明）；
   NaNa说美股 2 条（标题无标的与倾向，简介只有推广与免责声明）；
   Selina 另 2 条（Anthropic「还能买吗」提问式；11.30 直播「抄底美股/能买网络安全股吗」无确定标的）；
   Money or Life 2 条（新加坡生活成本与「如何投资」提问，无标的观点）；
   老王不只三分钟 7 条（台股个股多为提问式标题/短视频口号，简介只有推广与标签）。
   Kova Substack、投资TALK君、Kova YouTube 无超水位线新内容。 */
const BATCH_2026_12_02: SymbolViewGroup[] = [
  {
    symbol: 'NVDA',
    label: '英伟达',
    views: [
      {
        id: 'nvda-selina-5',
        blogger: 'Selina聊美股',
        stance: 'bullish',
        horizon: 'short',
        kind: 'view',
        headline: '5000 亿美元美国制造计划被列为当日突发利好',
        reason:
          '她在 12.1 直播里把 NVDA 联合台积电、富士康、美光、德州仪器、康宁与 Lumentum 等伙伴、在美国推进最高 5000 亿美元先进计算基础设施制造的计划，列为当日两大利好之一。',
        caveat:
          '标题仍在问谁最受益，简介没有给出兑现节奏、订单分配或利润结论；「利好」是直播的即时定性，不等于收益已经落地。据视频简介提炼，未看正片。',
        source: 'Selina聊美股（美股直播 12.1）',
        published: '12/1',
        note: '原片：https://www.youtube.com/watch?v=MSiF7A4gm9s',
      },
    ],
  },
];

/* ---------------- 12/04 批：水位线 2026-12-02；15 条超水位线新条目，5 个观点入库 ----------------
   10 条未入库：阳光财经 2 条（标题无标的，简介只有会员推广与免责声明）；
   NaNa说美股 2 条（标题口号式、无明确标的与期限，简介只有推广）；
   Selina 另 3 条（身份安全 3 家公司标题未点名；回调风险与满仓三只股均未点明标的）；
   老王不只三分钟 5 条（台股提问式标题/短视频，简介只有推广与标签）。
   Kova Substack、投资TALK君、Money or Life、Kova YouTube 无超水位线新内容。 */
const BATCH_2026_12_04: SymbolViewGroup[] = [
  {
    symbol: 'IBM',
    label: '量子计算',
    views: [
      {
        id: 'ibm-shiye-1',
        blogger: '视野环球财经',
        stance: 'bullish',
        horizon: 'short',
        kind: 'view',
        headline: '量子计算爆发，IBM 出现突破',
        reason:
          '他在当日盘后节目里把量子计算的集中走强与 IBM 的突破放在标题首位，作为当日盘面的亮点来讲。',
        caveat:
          '标题同时只是罗列 CRWD、PANW、FTNT、AMD、MU、SNDK 等个股更新，未给出突破的价位、持续性或目标；据标题提炼，未看正片。',
        source: '视野环球财经',
        published: '12/3',
        note: '原片：https://www.youtube.com/watch?v=IZFIbaE4SO4',
      },
    ],
  },
  {
    symbol: 'SPX',
    label: '标普500',
    views: [
      {
        id: 'spx-shiye-3',
        blogger: '视野环球财经',
        stance: 'cautious',
        horizon: 'short',
        kind: 'view',
        headline: '标普在关键点位踌躇，多空未分胜负',
        reason:
          '他指出标普到了关键点位却迟迟走不出来，多空双方都在摩拳擦掌；同时一组数据让他困惑：企业 AI 采用率在提升，利润却没有跟着涨。',
        caveat:
          '这是关键点位前的谨慎观察，不是方向结论；AI 采用与利润脱节的数据若被后续财报证伪或修正，谨慎的理由随之减弱。据标题提炼，未看正片。',
        source: '视野环球财经',
        published: '12/2',
        note: '原片：https://www.youtube.com/watch?v=acO6pppG0xk',
      },
    ],
  },
  {
    symbol: 'CRWD',
    label: '网络安全',
    views: [
      {
        id: 'crwd-selina-pos-1',
        blogger: 'Selina聊美股',
        stance: 'neutral',
        horizon: 'short',
        kind: 'position',
        headline: '已披露：今日止盈 CRWD',
        reason: '',
        caveat:
          '标题只披露当日止盈，未说明止盈比例、价位与是否清仓；止盈不等于转空，她同时说在准备下一轮出手。据标题提炼，未看正片。',
        source: 'Selina聊美股（美股直播 12.3）',
        published: '12/3',
        note: '原片：https://www.youtube.com/watch?v=Vc1pW-ijbiM',
      },
    ],
  },
  {
    symbol: 'SKHY',
    label: 'SK海力士',
    views: [
      {
        id: 'skhy-selina-pos-1',
        blogger: 'Selina聊美股',
        stance: 'neutral',
        horizon: 'short',
        kind: 'position',
        headline: '已披露：今日止盈 SKHY',
        reason: '',
        caveat:
          '标题只披露当日止盈，未说明止盈比例、价位与是否清仓；止盈不等于转空，她同时说在准备下一轮出手。据标题提炼，未看正片。',
        source: 'Selina聊美股（美股直播 12.3）',
        published: '12/3',
        note: '原片：https://www.youtube.com/watch?v=Vc1pW-ijbiM',
      },
    ],
  },
  {
    symbol: 'SPCX',
    label: 'SpaceX',
    views: [
      {
        id: 'spcx-selina-pos-2',
        blogger: 'Selina聊美股',
        stance: 'neutral',
        horizon: 'short',
        kind: 'position',
        headline: '已披露：今日止盈 SPCX',
        reason: '',
        caveat:
          '标题只披露当日止盈，未说明止盈比例、价位与是否清仓；止盈不等于转空，她同时说在准备下一轮出手。据标题提炼，未看正片。',
        source: 'Selina聊美股（美股直播 12.3）',
        published: '12/3',
        note: '原片：https://www.youtube.com/watch?v=Vc1pW-ijbiM',
      },
    ],
  },
];

/* ---------------- 12/06 批：水位线 2026-12-04；10 条超水位线新条目，1 个观点入库 ----------------
   9 条未入库：阳光财经 1 条（「全天候亏钱」无标的，简介只有会员推广）；
   视野环球财经 1 条（反弹陷阱提问 + OpenAI/JPM/NVDA 多话题标题，简介只有会员说明，
   无可定倾向与期限的标的观点）；NaNa说美股 1 条（「周末去送外卖压压惊」口号式标题，
   无标的）；Selina 另 2 条（同场 12.4 直播重复上传，「反弹结束还是倒车接人」为提问，
   未定方向）；Kova YouTube 2 条（黄仁勋听证会完整录像为资料整理、非本人观点；
   「比特币被破解 soon？」提问式直播标题，无期限与理由）；老王不只三分钟 2 条
   （资产再平衡、股票难玩的方法论短片，无标的观点）。
   Kova Substack、投资TALK君、Money or Life 无超水位线新内容。 */
const BATCH_2026_12_06: SymbolViewGroup[] = [
  {
    symbol: 'AMD',
    label: '超威半导体',
    views: [
      {
        id: 'amd-selina-2',
        blogger: 'Selina聊美股',
        stance: 'bullish',
        horizon: 'long',
        kind: 'view',
        headline: 'Waymo 大单落地，卡位物理 AI 万亿赛道',
        reason:
          '她把 AMD 单日大涨约 8% 与 Waymo 大单落地联系起来，认为 AMD 正卡位物理 AI 时代的下一个万亿级赛道。',
        caveat:
          '简介没有给出订单金额、交付节奏或利润测算，「万亿赛道」是长期定性而非已兑现收入；单日已大涨，追高风险另计。据标题提炼，未看正片。',
        source: 'Selina聊美股',
        published: '12/5',
        note: '原片：https://www.youtube.com/watch?v=f_dxS8jwXyk',
      },
    ],
  },
];

/* ---------------- 12/07 批：水位线 2026-12-06；4 条超水位线新条目，1 个观点入库 ----------------
   3 条未入库：老王不只三分钟 3 条（投信作帳未给方向与具体标的；被動元件「還有救？」为提问句；
   股票大跌再平衡为方法论，无标的与倾向），简介均为推广与标签。
   其余 7 源无超水位线新内容（Kova Substack 最新 11/26、投资TALK君最新 11/26，
   阳光财经/视野环球财经/NaNa说美股/Selina聊美股/Kova YouTube 最新均在 12/5 或更早）。 */
const BATCH_2026_12_07: SymbolViewGroup[] = [
  {
    symbol: 'AI',
    label: '小市值AI股',
    views: [
      {
        id: 'ai-mol-1',
        blogger: 'Money or Life',
        stance: 'bearish',
        horizon: 'long',
        kind: 'view',
        headline: '不要再投资小市值 AI 股票',
        reason:
          '他在最新一期节目里直接把小市值 AI 股票列为不应再投入的方向，标题即结论，未点名个股。',
        caveat:
          '简介只有频道推广与免责声明，没有给出理由、点名标的或改变看法的条件；期限按「投资」的配置口吻记为长期。据标题提炼，未看正片。',
        source: 'Money or Life',
        published: '12/7',
        note: '原片：https://www.youtube.com/watch?v=6T7QHC7PA30',
      },
    ],
  },
];

/* ---------------- 12/08 批：水位线 2026-12-07；9 条超水位线新条目，2 条入库 ----------------
   7 条未入库：阳光财经 1 条（标题只说利空接连出现，无标的）、视野环球财经 1 条
   （半导体重挫与新云资本支出模型为事件陈述，点名多只股票但未给各自倾向与期限）、
   NaNa说美股 1 条（标题为情绪表达，无标的）、Selina聊美股 2 条（逆势暴涨的 2 家公司
   未点名且为提问句；直播标题与简介为暴跌归因与提问，未给明确倾向）、
   老王不只三分钟 2 条（「大跌過後?」「記憶體景氣反轉？」均为提问句，无方向）。
   投资TALK君、Kova YouTube 无超水位线新内容。 */
const BATCH_2026_12_08: SymbolViewGroup[] = [
  {
    symbol: 'BTC',
    label: '比特币',
    views: [
      {
        id: 'btc-kova-1',
        blogger: 'Kova动量交易',
        stance: 'cautious',
        horizon: 'long',
        kind: 'view',
        headline: '护城河还在，换锁速度是长期风险',
        reason:
          '他认为这轮抛售有一部分是在给比特币完成密码学升级所需的时间定价：去中心化让全网共识与逐个持币人迁移都很慢，按历史升级节奏推算的完成时间与量子威胁的估算区间重叠；同时矿工收入下降、手续费占比极低，维护网络安全的预算在变薄。',
        caveat:
          '他同时强调比特币的规模与流动性护城河仍在，相关声明也未称威胁迫在眉睫；若 1 月底提案草案带具体激活参数并很快得到主要矿池、交易所与托管机构支持，这层担忧会减轻，反之加重。',
        source: 'Kova动量交易 Substack',
        published: '12/7',
        note: '原文：https://kovainvest.substack.com/p/495（后段估值与情景节在付费墙后，本条只依据可见全文）',
      },
    ],
  },
  {
    symbol: 'TSLA',
    label: '特斯拉',
    views: [
      {
        id: 'tsla-mol-pos',
        blogger: 'Money or Life',
        stance: 'neutral',
        horizon: 'short',
        kind: 'position',
        headline: '已披露：做空特斯拉已落袋',
        reason: '',
        caveat:
          '标题只披露做空已获利了结，后续如何看待特斯拉是提问句，简介没有给出方向，不能据此推断他现在看多或看空。据标题提炼，未看正片。',
        source: 'Money or Life',
        published: '12/8',
        note: '原片：https://www.youtube.com/watch?v=tlfFoGHCZgI',
      },
    ],
  },
];

/* ---------------- 12/09 批：水位线 2026-12-08；8 条超水位线新条目，1 个观点入库 ----------------
   7 条未入库：阳光财经 1 条（只说超级星期三有变数，无标的与方向）、NaNa说美股 1 条
   （对机构唱空的情绪反应，无标的）、Selina聊美股 1 条（网络安全股被排除选股但无具体
   标的与期限，SPCX 为提问句）、投资TALK君 1 条（NVDA 文件延后与联储会议均为事件
   陈述/提问，未给倾向）、老王不只三分钟 3 条（两条提问句无方向；南亞科、華邦電
   遭下修是转述外资报告，未给本人倾向与期限）。
   Kova Substack、Money or Life、Kova YouTube 无超水位线新内容。 */
const BATCH_2026_12_09: SymbolViewGroup[] = [
  {
    symbol: 'PLTR',
    label: 'Palantir',
    views: [
      {
        id: 'pltr-shiye-2',
        blogger: '视野环球财经',
        stance: 'cautious',
        horizon: 'short',
        kind: 'view',
        headline: 'PLTR 或在形成右侧信号',
        reason:
          '他在盘后节目里把 PLTR 单列出来，认为它有走出右侧确认的潜力，与同节对几只大型科技股强弱排序、以及用防御板块走势判断反弹力度的讨论放在一起。',
        caveat:
          '标题用的是「潜在」，即信号尚未确认；简介没有给出价位、量能或其他确认条件。据标题提炼，未看正片。',
        source: '视野环球财经',
        published: '12/8',
        note: '原片：https://www.youtube.com/watch?v=WN6S2Jh7I_0',
      },
    ],
  },
];

/* ---------------- 12/12 批：水位线 2026-12-09；12/10、12/11 两日已扫条目去重后，
   自 12/11 运行后真正新增 5 条，2 个观点入库 ----------------
   3 条整条未入库：阳光财经（「散户退潮了」无标的与方向）、NaNa说美股
   （「不能和美联储作对」未点名标的）、老王不只三分钟（持股水位为方法论，
   无标的观点）。另有子主张未入库：视野环球财经同节高盛下调 AVGO 盈利为转述
   他人动作、「计划内加仓一只」未点名标的、SPY 只说后续看点未给方向；
   Selina 同节 META 为提问句、ANT 所指不明、NBIS/CRWV「被抛弃」与 DELL
   「最大受害者」期限无法确定，均不编造期限。
   Kova Substack、投资TALK君、Money or Life、Kova YouTube 无新内容。 */
const BATCH_2026_12_12: SymbolViewGroup[] = [
  {
    symbol: 'META',
    label: 'Meta',
    views: [
      {
        id: 'meta-shiye-1',
        blogger: '视野环球财经',
        stance: 'bullish',
        horizon: 'short',
        kind: 'view',
        headline: 'META 出现突破',
        reason:
          '他在 12 月 11 日盘后节目里把 META 单列出来，认为它已经走出突破，与同节讨论的联储新动向、SPY 后续看点放在一起。',
        caveat:
          '简介只有会员推广，没有给出突破的价位、量能或失效条件；突破是短期技术判断，不等于长期趋势已经确认。据标题提炼，未看正片。',
        source: '视野环球财经',
        published: '12/11（美东盘后视频）',
        note: '原片：https://www.youtube.com/watch?v=To4tuWcPOGE',
      },
    ],
  },
];

/* ---------------- 12/14 批：水位线 2026-12-12；周末两日去重后新增 4 条，
   1 个观点入库 ----------------
   3 条未入库：Selina聊美股 MRVL（「会不会是 2027 年翻倍股」为提问句，
   「华尔街一致看涨」是转述他人，未给本人倾向）；老王不只三分钟 2 条
   （《台積電跟博通》只有两个名字、无方向与期限；《太空散熱大商機》
   为主题短片，无单一标的倾向与期限）。
   Kova Substack、阳光财经、视野环球财经、NaNa说美股、投资TALK君、
   Money or Life、Kova YouTube 周末无新内容。 */
const BATCH_2026_12_14: SymbolViewGroup[] = [
  {
    symbol: 'TWSE',
    label: '台北股市',
    views: [
      {
        id: 'twse-laowang-2',
        blogger: '老王不只三分钟',
        stance: 'cautious',
        horizon: 'short',
        kind: 'view',
        headline: '台股反弹结束、转弱，但不要杀低',
        reason:
          '他在周末短片里把台股当前状态定性为反弹已经结束、走势转弱，并把破线之后还能不能卖单独拿出来讨论。',
        caveat:
          '他同时提醒不要杀低；破线后卖出的具体条件在标题里没有给出。据标题与标签提炼，未看正片。',
        source: '老王不只三分钟（王老先聲）',
        published: '12/13',
        note: '原片：https://www.youtube.com/shorts/AmCXv5K2S0Q',
      },
    ],
  },
];

/* ---------------- 12/15 批：水位线 2026-12-14；9 源全 200，新增 9 条
   （去重后），3 个观点入库 ----------------
   未入库：NaNa说美股 1 条（标题为口号、无标的，简介为会员推广，
   定不了倾向与期限）；Selina聊美股同题直播 2 条（全为提问句，
   未给本人倾向）；Kova YouTube 1 条（直播标题无观点信息）；
   老王不只三分钟 2 条（《準備破底?》为提问且与主节目同主题；
   南亞科短片是转述摩根大通砍目标价加「趕快賣？」提问，
   无本人明确倾向）。
   Kova Substack、投资TALK君、Money or Life 无新内容
   （最新分别为 12/7、12/8、12/8）。 */
const BATCH_2026_12_15: SymbolViewGroup[] = [
  {
    symbol: 'SPX',
    label: '大盘',
    views: [
      {
        id: 'spx-shiye-4',
        blogger: '视野环球财经',
        stance: 'cautious',
        horizon: 'short',
        kind: 'view',
        headline: '买盘稀缺，先多等几天',
        reason:
          '他在 12 月 14 日盘后节目里把当前盘面定性为买盘稀缺，建议先多等几天，并点名 NVDA、AMD、MSFT、META，同时把 ORCL 财报列为看点。',
        caveat:
          '标题没有给出等到什么条件才算结束，也没有价位；这是短期节奏判断，不等于长期转空。据标题提炼，未看正片。',
        source: '视野环球财经',
        published: '12/14（美东盘后视频）',
        note: '原片：https://www.youtube.com/watch?v=g8iNsD4YBGc',
      },
      {
        id: 'spx-yg-2',
        blogger: '阳光财经',
        stance: 'bullish',
        horizon: 'short',
        kind: 'view',
        headline: '年末圣诞行情已经到来',
        reason:
          '他把 12 月 14 日这期节目的主题定为美股的年末圣诞行情（标题作谐音「剩蛋行情」）已经到来。',
        caveat:
          '标题没有给出具体标的、预期幅度或失效条件，简介为会员推广；据标题提炼，未看正片。',
        source: '阳光财经',
        published: '12/14',
        note: '原片：https://www.youtube.com/watch?v=FFvGWJq4pQw',
      },
    ],
  },
  {
    symbol: 'TWSE',
    label: '台北股市',
    views: [
      {
        id: 'twse-laowang-3',
        blogger: '老王不只三分钟',
        stance: 'cautious',
        horizon: 'short',
        kind: 'view',
        headline: '台股面临破底考验，ABF 族群全线走弱',
        reason:
          '他在 12 月 15 日节目里把台股是否破底列为主题，章节包括台积电状态、ABF 族群惨跌，并点名华通为当日最弱、国巨相对跌得较少。',
        caveat:
          '台积电能不能买、国巨怎么办在标题里都是提问，没有给出结论；据标题与章节提炼，未看正片。',
        source: '老王不只三分钟（王老先聲）',
        published: '12/15',
        note: '原片：https://www.youtube.com/watch?v=Sb5eSGI81Nw（章节 06:50 台股破底、21:43 台积电、29:16 ABF、44:06 国巨）',
      },
    ],
  },
];

/* ---------------- 12/16 批：水位线 2026-12-15；9 源全 200，新增 8 条，
   2 个观点入库 ----------------
   未入库：阳光财经 1 条（汇总 17 张机构 2027 年度报告，标题与简介
   未给本人方向）；视野环球财经 1 条（JPM「市场还不够痛」与多机构
   下调标普目标价均为转述，未给本人倾向）；Selina聊美股另 1 条
   （加息危机还是转机、博通业绩后怎么操作，全为提问）；
   老王不只三分钟 3 条（两条「破底翻？」同题提问；国巨、信昌电
   短片为「别放弃？」提问，均无明确结论）。
   Kova Substack、投资TALK君、Money or Life、Kova YouTube 无新内容
   （最新分别为 12/7、12/8、12/8、12/14）。 */
const BATCH_2026_12_16: SymbolViewGroup[] = [
  {
    symbol: 'SPX',
    label: '大盘',
    views: [
      {
        id: 'spx-nana-1',
        blogger: 'NaNa说美股',
        stance: 'bearish',
        horizon: 'short',
        kind: 'view',
        headline: '美股已经弱到翻白肚',
        reason:
          '她在 12 月 15 日节目里用鱼翻白肚浮起来的比喻定性当前美股状态，指向盘面已经失去活力。',
        caveat:
          '标题没有给出具体标的、支撑位或判断失效条件，简介为会员推广；这是短期状态判断，不等于长期结论。据标题提炼，未看正片。',
        source: 'NaNa说美股',
        published: '12/15',
        note: '原片：https://www.youtube.com/watch?v=TwwzIctERoA',
      },
      {
        id: 'spx-selina-2',
        blogger: 'Selina聊美股',
        stance: 'cautious',
        horizon: 'short',
        kind: 'view',
        headline: '甲骨文大涨也救不了大盘，AI 反弹别急着追',
        reason:
          '她在 12 月 15 日直播里指出甲骨文财报后大涨、大盘仍然承压，并把核心通胀超预期、ANT 大额解禁列为压力来源，提醒分辨哪些上涨能持续、哪些反弹要警惕。',
        caveat:
          '「美股危险了」「AI 反弹还能追吗」在标题里仍是提问，没有给出追或不追的价位与条件；据标题与简介提炼，未看正片。',
        source: 'Selina聊美股',
        published: '12/15（美股直播）',
        note: '原片：https://www.youtube.com/watch?v=JshFuQmomdY',
      },
    ],
  },
];

/* ---------------- 12/17 批：水位线 2026-12-16；9 源全 200，新增 6 条，
   1 个观点入库 ----------------
   未入库：阳光财经 1 条（半导体上涨是曙光还是回光返照，为提问，
   倾向未定）；NaNa说美股 1 条（标题为情绪化口号，标的仅靠
   昵称暗示、无期限）；Selina聊美股 1 条（抄底/反弹还是反转/
   是否见底全为提问，简介为消息罗列，未给本人结论）；
   老王不只三分钟 2 条（「有哪些好股票」为提问；台积电 5000 元
   短片未说明是本人判断还是机构目标价、亦无期限）。
   Kova Substack、投资TALK君、Money or Life、Kova YouTube 无新内容
   （最新分别为 12/7、12/8、12/8、12/14）。 */
const BATCH_2026_12_17: SymbolViewGroup[] = [
  {
    symbol: 'SPX',
    label: '大盘',
    views: [
      {
        id: 'spx-shiye-5',
        blogger: '视野环球财经',
        stance: 'bullish',
        horizon: 'short',
        kind: 'view',
        headline: '机构重启 AI 放贷，一根阳线改变信仰',
        reason:
          '他在 12 月 16 日盘后节目里把机构重新向 AI 领域放贷列为重要信号，并认为一根阳线足以扭转此前悲观情绪，节目以 TSM、AMD、MU 为例展开。',
        caveat:
          '「见底了吗」在标题里仍是提问，没有给出底部确认条件或失效价位；这是短期情绪判断，不等于趋势已经反转。据标题提炼，未看正片。',
        source: '视野环球财经',
        published: '12/16（美东盘后视频）',
        note: '原片：https://www.youtube.com/watch?v=2LH-KaKKDRI',
      },
    ],
  },
];

/* ---------------- 2026-12-18 批次（水位线 2026-12-17）----------------
   9 源全抓成功（HTTP 200）。新条目：Kova Substack 1、阳光财经 1、
   视野环球财经 1、NaNa说美股 1、Selina聊美股 2、老王不只三分钟 3；
   投资TALK君（最新 12/8）、Money or Life（最新 12/8）、
   Kova YouTube（最新 12/14）无新内容。入库 3 条观点（Mas 核源通过）。
   未入库：阳光财经 1 条（「今天涨得目瞪狗呆」无标的无倾向）；
   NaNa说美股 1 条（「年底又有盼头了」为情绪口号，无标的无期限）；
   Selina聊美股直播 1 条（反弹还是反转/是否入股全为提问，
   简介只说看右侧确认信号，未给本人结论）；
   老王不只三分钟 3 条（记忆体/ABF 均为提问；国巨为花旗
   机构目标价、非本人判断）。 */
const BATCH_2026_12_18: SymbolViewGroup[] = [
  {
    symbol: 'ORCL',
    label: '甲骨文',
    views: [
      {
        id: 'orcl-kova-1',
        blogger: 'Kova动量交易',
        stance: 'neutral',
        horizon: 'short',
        kind: 'view',
        headline: '订单缩水多在三年以后，未来一年能见度反而提高',
        reason:
          '他拆 FY27 第二财季：RPO 环比少约 260 亿美元，但缩水几乎全在三年以后确认的部分；12 个月内确认的合同从约 863 亿升到约 957 亿美元，他认为这解释了订单缩水当天股价反而涨近一成。',
        caveat:
          '文章后三点与估值情景一节在付费墙后，公开部分未给买卖结论；远期订单减少是真的，单季自由现金流为负约 244 亿、资本开支约 308 亿美元。',
        source: 'Kova动量交易 Substack《订单意外缩水，腰斩的股价为什么反而涨了？ORCL甲骨文FY27 第二财季财报速览》',
        published: '12/17',
        note: '文章链接：https://kovainvest.substack.com/p/orclfy27',
      },
      {
        id: 'orcl-selina-1',
        blogger: 'Selina聊美股',
        stance: 'cautious',
        horizon: 'long',
        kind: 'view',
        headline: '烧钱破纪录，豪赌 AI 的甲骨文或成泡沫引爆点',
        reason:
          '她以甲骨文创纪录的资本开支与押注 AI 为题，把它框定为 AI 泡沫里可能先出问题的一环。',
        caveat: '标题末句为提问、未给失效条件；据标题提炼，未看正片。',
        source: 'Selina聊美股',
        published: '12/17',
        note: '原片：https://www.youtube.com/watch?v=fXe1qaaesho',
      },
    ],
  },
  {
    symbol: 'SPX',
    label: '大盘',
    views: [
      {
        id: 'spx-shiye-6',
        blogger: '视野环球财经',
        stance: 'cautious',
        horizon: 'short',
        kind: 'view',
        headline: '反弹最简单部分近尾声，MU 财报后大幅回吐',
        reason:
          '他在 12 月 17 日盘后节目里判断本轮反弹最容易的一段接近结束，并以 MU 财报后回吐为例，点名 AVGO、MRVL、NVDA、AMD、AMZN、META、MSFT。',
        caveat: '未给底部确认或失效条件；这是短期节奏判断。据标题提炼，未看正片。',
        source: '视野环球财经',
        published: '12/17（美东盘后视频）',
        note: '原片：https://www.youtube.com/watch?v=pM8YyE6xErg',
      },
    ],
  },
];

/* ---------------- 2026-12-21 批次（水位线 2026-12-18，周末三日）----------------
   9 源全抓成功（HTTP 200）。新条目 11 条：阳光财经 1、视野环球财经 1、
   NaNa说美股 1、Selina聊美股 1、Money or Life 3、老王不只三分钟 4；
   Kova Substack（最新 12/17）、投资TALK君（最新 12/8）、
   Kova YouTube（最新 12/14）无新内容。入库 1 条观点。
   未入库：阳光财经 1 条（「圣诞行情会来吗」为提问，未给方向）；
   NaNa说美股 1 条（「可以躺平了」为口号，无标的、定不了倾向与期限）；
   Selina聊美股 1 条（反弹是否见底、主线是否扩散均为提问，简介只说
   等右侧确认与风控，未给本人结论，与 12/18 批同口径）；
   Money or Life 3 条（AI 投资思路是否大转弯、RKLB 是否具备长期价值
   均为提问，简介为频道介绍；SpaceX 星舰为纪录片，无观点）；
   老王不只三分钟 4 条（外资买哪些、联电再涨一倍、基本面不如泡面、
   越跌补越多均为提问，联电一条另涉转述高盛，无本人明确结论）。 */
const BATCH_2026_12_21: SymbolViewGroup[] = [
  {
    symbol: 'SPX',
    label: '大盘',
    views: [
      {
        id: 'spx-shiye-7',
        blogger: '视野环球财经',
        stance: 'cautious',
        horizon: 'short',
        kind: 'view',
        headline: '三连涨、圣诞礼提前到，短期看 7250 争夺',
        reason:
          '他在 12 月 18 日盘后节目里指出美股已经三连涨、年末行情的礼提前送到，并把标普 7250 一线的争夺列为短期看点。',
        caveat:
          '后面是否还值得追高在标题里是提问，他没有给出追或不追的结论，也没有给出 7250 上下的确认与失效条件；这是短期节奏判断。据标题提炼，未看正片。',
        source: '视野环球财经',
        published: '12/18（美东盘后视频）',
        note: '原片：https://www.youtube.com/watch?v=WQCJfFODFVM',
      },
    ],
  },
];

/* ---------------- 2026-12-22 批次（水位线 2026-12-21）----------------
   9 源全抓成功（HTTP 200）。新条目 9 条：阳光财经 1、视野环球财经 1、
   NaNa说美股 1、Selina聊美股 2（同一场直播的两个条目）、
   Money or Life 1、老王不只三分钟 3；Kova Substack（最新 12/17）、
   投资TALK君（最新 12/8）、Kova YouTube（最新 12/14）无新内容。
   入库 2 条观点。
   未入库：阳光财经 1 条（今年暴涨板块明年是否继续，未点名板块、
   为提问，简介为会员推广）；NaNa说美股 1 条（「埋头苦干」为口号，
   无标的、倾向与期限）；Selina聊美股重复条目 1 条（与入库条目同题
   同简介）；Money or Life 1 条（英伟达 GPU 租赁影响如何为提问，
   简介为频道介绍，未给倾向与期限）；老王不只三分钟 3 条
   （ABF/0050/启碁、低轨卫星、南亚还是台塑化均为提问，
   未给本人明确结论与期限）。 */
const BATCH_2026_12_22: SymbolViewGroup[] = [
  {
    symbol: 'SOX',
    label: '费城半导体',
    views: [
      {
        id: 'soxx-shiye-8',
        blogger: '视野环球财经',
        stance: 'bearish',
        horizon: 'short',
        kind: 'view',
        headline: '出口管制法案通过，芯片半导体再承压',
        reason:
          '他在 12 月 21 日盘后节目里把出口管制法案全票通过列为半导体再度承压的直接原因，节目点名 ASML、AMAT、LRCX、KLAC 与 TSM 等设备和代工环节。',
        caveat:
          '标题点名的是节目讨论对象，不等于对每只个股分别下了判断；简介为会员说明，没有给出支撑位、失效条件或法案影响的量化口径。据标题提炼，未看正片。',
        source: '视野环球财经',
        published: '12/21（美东盘后视频）',
        note: '原片：https://www.youtube.com/watch?v=eFeRihJKhGk',
      },
    ],
  },
  {
    symbol: 'NET',
    label: '网络安全',
    views: [
      {
        id: 'net-selina-1',
        blogger: 'Selina聊美股',
        stance: 'cautious',
        horizon: 'short',
        kind: 'view',
        headline: '网络安全被爆炒，她更关注 NET，但先分清真受益与涨预期',
        reason:
          '她在 12 月 21 日直播里拆 NET、PANW、CRWD 三家：AI 智能体越能干，企业越要管住它能访问和执行什么，攻击门槛也在降低；她更关注 NET 的流量与 API 安全，并把三家的催化、付费订单和估值摆在一起比较。',
        caveat:
          '「谁最先翻倍」在标题里仍是提问，简介没有给出买入结论、价位或放弃判断的具体触发信号；安全需求上升不等于安全公司一定能把预算变成订单。据标题与简介提炼，未看正片。',
        source: 'Selina聊美股',
        published: '12/21（美股直播）',
        note: '原片：https://www.youtube.com/watch?v=eEP5AAUc908',
      },
    ],
  },
];

/* ---------------- 2026-12-23 批次（水位线 2026-12-22）----------------
   9 源全抓成功（HTTP 200）。新条目 10 条：Kova Substack 1（全文，
   免费部分，持仓明细在付费墙后）、阳光财经 1、视野环球财经 1、
   NaNa说美股 1、Selina聊美股 2、Money or Life 1、老王不只三分钟 3；
   投资TALK君（最新 12/8）、Kova YouTube（最新 12/14）无新内容。
   入库 6 条（1 个持仓变化 + 5 条观点）。
   未入库：阳光财经 1 条（「市场如惊弓之鸟」为情绪比喻，无标的、
   期限与理由，简介为会员推广）；NaNa说美股 1 条（节假日管理
   精神病院为口号，无标的、倾向与期限）；Selina聊美股 MU 1 条
   （85 亿大单被砸是错杀还是见顶为提问，简介为频道介绍）；
   Money or Life 1 条（特斯拉是接盘侠还是十倍股为提问，简介为
   频道介绍）；老王不只三分钟 3 条（「我要 RICH」为口号、
   你问我答无题面信息、联发科/创意/世芯要买谁为提问，
   未给本人明确结论与期限）。 */
const BATCH_2026_12_23: SymbolViewGroup[] = [
  {
    symbol: 'QQQ',
    label: '纳指100',
    views: [
      {
        id: 'qqq-kova-pos-1',
        blogger: 'Kova动量交易',
        stance: 'neutral',
        horizon: 'short',
        kind: 'position',
        headline: '已披露：结束两个月三倍做空，重新开始做多',
        reason:
          '他在 12 月 22 日交易报告里披露，10 月中到 11 月下旬一直用三倍反向工具做空纳指与半导体，11 月底一次做空尝试被止损打掉，现在重新转回做多一侧；他只对强势板块里的强势个股感兴趣，还要看到大盘连续跟进日。',
        caveat:
          '完整持仓在文章付费墙后，免费部分看不到具体买了什么、仓位多大；做多是方向披露，不等于已满仓，也不代表大盘已确认转强。',
        source: 'Kova动量交易 Substack',
        published: '12/22（交易报告）',
        note: '原文：https://kovainvest.substack.com/p/dec-22th-trading-report-3',
      },
    ],
  },
  {
    symbol: 'NTSK',
    label: '网络安全',
    views: [
      {
        id: 'ntsk-kova-1',
        blogger: 'Kova动量交易',
        stance: 'bullish',
        horizon: 'long',
        kind: 'view',
        headline: '网络安全是强势板块，NTSK 是他点名的强势个股',
        reason:
          '他两周前就把整个网络安全板块的自家评分打到 90 分以上，这次点名 Netskope：季度收入增长 27%、新增订阅收入创纪录，AI 安全是新增生意且按使用量收费，老客户平均多花 14%；行业整合下，不想被大厂绑定的客户可能转向独立厂商。',
        caveat:
          '他自己也指出，公司只把全年收入预期上调约 1%，这次大涨主要涨的是估值倍数；对手被 CrowdStrike 收购后也会变强。免费部分未披露他是否已买入及仓位。',
        source: 'Kova动量交易 Substack',
        published: '12/22（交易报告）',
        note: '原文：https://kovainvest.substack.com/p/dec-22th-trading-report-3',
      },
    ],
  },
  {
    symbol: 'S',
    label: '网络安全',
    views: [
      {
        id: 's-kova-1',
        blogger: 'Kova动量交易',
        stance: 'bullish',
        horizon: 'long',
        kind: 'view',
        headline: 'SentinelOne 列入他感兴趣的网络安全个股',
        reason:
          '他在同一篇报告里把 SentinelOne 列进感兴趣名单：终端自动拦截契合 AI 让攻击变快的环境，订阅模式可向云安全、数据分析与 AI 安全加购，上季度年度订阅收入增长 21%，其中 AI 安全增速最快。',
        caveat:
          '免费部分对这只只给了业务与增速描述，没有估值、价位或是否已买入的披露，证据比同篇 NTSK 薄一层。',
        source: 'Kova动量交易 Substack',
        published: '12/22（交易报告）',
        note: '原文：https://kovainvest.substack.com/p/dec-22th-trading-report-3',
      },
    ],
  },
  {
    symbol: 'NVDA',
    label: 'AI芯片',
    views: [
      {
        id: 'nvda-shiye-2',
        blogger: '视野环球财经',
        stance: 'bearish',
        horizon: 'short',
        kind: 'view',
        headline: '标普下调 NVDA 信用评级，家庭抄底现金也不多',
        reason:
          '他在 12 月 22 日盘后节目里把标普下调英伟达信用评级列为头条，同题还指出美国家庭手里可用于抄底的现金不多，节目另点名 INTC、AVGO、AMZN 并更新 CTA 仓位观察。',
        caveat:
          '标题是事件陈述，没有给出评级下调的幅度与理由、价位或失效条件；INTC、AVGO、AMZN 只是同题点名，不等于分别下了判断。据标题提炼，未看正片。',
        source: '视野环球财经',
        published: '12/22（美东盘后视频）',
        note: '原片：https://www.youtube.com/watch?v=vdzxXEctjqA',
      },
      {
        id: 'nvda-selina-6',
        blogger: 'Selina聊美股',
        stance: 'bearish',
        horizon: 'short',
        kind: 'view',
        headline: '出口管制再收紧，AI 硬件继续承压',
        reason:
          '她在 12 月 22 日直播里把科技股再度抛售归因于出口管制法案通过、AI 芯片出口限制进一步收紧，点名 NVDA、AMD 等 AI 硬件股承压，并把纳指是否跌到 24300 点列为观察问题。',
        caveat:
          '24300 是她提出的问题不是结论；简介没有给出 NVDA 的价位、止跌确认信号或放弃看空的触发条件。据标题与简介提炼，未看正片。',
        source: 'Selina聊美股',
        published: '12/22（美股直播）',
        note: '原片：https://www.youtube.com/watch?v=6xT86NJRbYU',
      },
    ],
  },
  {
    symbol: 'MP',
    label: '稀土',
    views: [
      {
        id: 'mp-selina-1',
        blogger: 'Selina聊美股',
        stance: 'cautious',
        horizon: 'short',
        kind: 'view',
        headline: 'MP 受益于稀土反制逆势走强，但先分清事件驱动还是新主线',
        reason:
          '她在同一场直播里指出，中国商务部释放反制信号后市场开始交易稀土供应链风险，MP Materials 在科技股抛售中逆势走强，是她当期重点拆解的稀土标的。',
        caveat:
          '这轮上涨是短期事件驱动还是新一轮交易主线，她在简介里仍是提问，没有给出买入结论、价位或判断失效的具体信号。据标题与简介提炼，未看正片。',
        source: 'Selina聊美股',
        published: '12/22（美股直播）',
        note: '原片：https://www.youtube.com/watch?v=6xT86NJRbYU',
      },
    ],
  },
];

/* ---------------- 2026-12-24 批次（水位线 2026-12-23）----------------
   9 源全抓成功（HTTP 200）。新条目 8 条：阳光财经 1、视野环球财经 1、
   NaNa说美股 1、Selina聊美股 1、Kova YouTube 2、老王不只三分钟 2；
   Kova Substack（最新 12/22，已入库）、投资TALK君（最新 12/8）、
   Money or Life（最新 12/23 凌晨，已在昨日批评估）无新内容。
   入库 3 条观点。
   未入库：阳光财经 1 条（「AI负责卷，人负责睡」为口号，无标的、
   倾向与期限，简介为会员推广）；NaNa说美股 1 条（「一路山歌向山顶爬」
   为口号，无标的与期限）；Kova YouTube 2 条（同日两场直播，标题只有
   日期、简介只有链接，无标的与倾向）；老王不只三分钟 2 条
   （IC 设计被下修、南电/景硕/台燿跌什么均为提问，简介为会员说明与
   标签，未给本人明确结论与期限）。 */
const BATCH_2026_12_24: SymbolViewGroup[] = [
  {
    symbol: 'SPX',
    label: '大盘',
    views: [
      {
        id: 'spx-shiye-8',
        blogger: '视野环球财经',
        stance: 'bullish',
        horizon: 'short',
        kind: 'view',
        headline: '圣诞行情周期正式开启，CTA 小突破助买',
        reason:
          '他在 12 月 23 日盘后节目里把年末圣诞行情定性为周期正式开启，理由是 CTA 出现小突破、形成助买力量，并披露自己计划内要加仓一只（标题未点名）。',
        caveat:
          '标题没有给出突破的点位、失效条件，也没点名要加仓哪只，简介为会员说明；这是短期节奏判断，不等于长期转多。据标题提炼，未看正片。',
        source: '视野环球财经',
        published: '12/23（美东盘后视频）',
        note: '原片：https://www.youtube.com/watch?v=Y03b4IQbPWs',
      },
      {
        id: 'spx-selina-3',
        blogger: 'Selina聊美股',
        stance: 'cautious',
        horizon: 'short',
        kind: 'view',
        headline: '美股三大隐患：出口监管、数据中心兑现、智能体冲击旧商业模式',
        reason:
          '她在 12 月 23 日直播里把当前风险拆成三条：AI 芯片出口监管趋严、数据中心建设与资本支出能否兑现不确定、AI 智能体加速进化冲击传统行业商业模式，市场因此震荡、科技股分化。',
        caveat:
          '简介没有给出指数点位、止跌确认信号或放弃谨慎的触发条件；她同时认为有一条投资主线没有改变（见同批 OKTA），不是全面看空。据标题与简介提炼，未看正片。',
        source: 'Selina聊美股',
        published: '12/23（美股直播）',
        note: '原片：https://www.youtube.com/watch?v=qoMhL9eVrNg',
      },
    ],
  },
  {
    symbol: 'OKTA',
    label: '身份认证',
    views: [
      {
        id: 'okta-selina-1',
        blogger: 'Selina聊美股',
        stance: 'bullish',
        horizon: 'long',
        kind: 'view',
        headline: '大盘有隐患，OKTA 反而受益：身份与权限管理成智能体落地瓶颈',
        reason:
          '她在同一场直播里指出，随着 Anthropic 与 OpenAI 的大模型能力提升，身份认证、权限管理和网络安全正在成为 AI 规模化落地的重要瓶颈，OKTA 是她点名反而受益的标的，并与 NET、PANW、CRWD 一起拆解受益逻辑。',
        caveat:
          '简介没有给出 OKTA 的估值、价位、付费订单证据或判断失效信号；「下一轮投资主线」是方向判断，安全需求上升不等于订单一定落到这家。据标题与简介提炼，未看正片。',
        source: 'Selina聊美股',
        published: '12/23（美股直播）',
        note: '原片：https://www.youtube.com/watch?v=qoMhL9eVrNg',
      },
    ],
  },
];

/* ---------------- 2026-12-25 批次（水位线 2026-12-24）----------------
   9 源全抓成功（HTTP 200）。新条目 4 条：阳光财经 1、Selina聊美股 1、
   Kova YouTube 1、老王不只三分钟 1；Kova Substack（最新 12/23 GMT，
   已入库）、视野环球财经、NaNa说美股、投资TALK君、Money or Life
   无水位线之后的新条目。
   入库 1 条观点（Selina 12/24 直播，OKTA 主线延续昨日判断）。
   未入库：阳光财经 1 条（「2027必买ETF」标题未点名任何 ETF，
   简介为会员与券商推广，无标的可落）；Kova YouTube 1 条
   （12/24 直播标题只有日期与圣诞快乐，简介只有链接）；
   老王不只三分钟 1 条（跌 40% 硬扛为泛风险教育短片，
   未点名标的、未给期限）。 */
const BATCH_2026_12_25: SymbolViewGroup[] = [
  {
    symbol: 'OKTA',
    label: '身份认证',
    views: [
      {
        id: 'okta-selina-2',
        blogger: 'Selina聊美股',
        stance: 'bullish',
        horizon: 'long',
        kind: 'view',
        headline: '节后提前布局两条主线，OKTA 仍在名单上',
        reason:
          '她在 12 月 24 日直播里把节后方向收窄到网络安全与 AI 应用两条线：智能体走进企业流程后，身份识别、权限管理和安全治理会变成绕不开的一环，OKTA 是她点名看机会的身份管理标的；另一条线是 AI 应用与物理 AI。',
        caveat:
          '这是昨日同一判断的延续，不是新证据；简介仍未给出 OKTA 的估值、价位、订单证据或判断失效信号，「提前布局」是方向表态，不等于节后一定走强。据标题与简介提炼，未看正片。',
        source: 'Selina聊美股',
        published: '12/24（美股直播）',
        note: '原片：https://www.youtube.com/watch?v=oUiR6OXTX-I',
      },
    ],
  },
];

/* ---------------- 2026-12-30 批次（水位线 2026-12-25）----------------
   9 源全抓成功（HTTP 200，源间随机停 5–15 秒，无 429/5xx）。
   水位线之后、且 12/28 与 12/29 两期未评估过的新条目 9 条：
   阳光财经 1、视野环球财经 1、NaNa说美股 1、Selina聊美股 1、
   Money or Life 1、Kova YouTube 1、老王不只三分钟 3；
   Kova Substack（最新 12/26，已在前两期评估）、投资TALK君
   （最新 12/8）无新条目。入库 2 条观点。
   未入库：阳光财经 1 条（机构交叉推荐 8 只股未点名，简介为会员
   与券商推广）；视野环球财经 1 条（散户行为统计与养老金再平衡
   为事实陈述，无标的与明确倾向）；NaNa说美股 1 条（「它俩」
   未点名，简介为推广）；Kova YouTube 1 条（直播标题只有日期
   与新年问候，简介只有链接）；老王不只三分钟 3 条（基本面
   提问、台积电法说提问、台股股王股后话题，均未给本人明确
   结论与期限）。 */
const BATCH_2026_12_30: SymbolViewGroup[] = [
  {
    symbol: 'OKTA',
    label: '身份认证',
    views: [
      {
        id: 'okta-selina-3',
        blogger: 'Selina聊美股',
        stance: 'bullish',
        horizon: 'long',
        kind: 'view',
        headline: '银行安全事件频发，OKTA 逆势走强仍是她的主线名单',
        reason:
          '她在 12 月 29 日直播里把多家银行接连披露的网络安全事件与 OKTA 的相对强势摆在一起看：智能体在企业里用得越多，谁能访问什么、能执行什么就越要先管住，身份核验、权限划分与数据保护因此成为绕不开的一环，OKTA 是她点名拆解上涨逻辑的标的，并与 CRWD、PANW、NET 做同赛道比较。',
        caveat:
          '这是 12 月 23、24 日同一判断的延续，新增的只是银行安全事件这一背景；简介仍未给出 OKTA 的估值、价位、付费订单证据或判断失效信号。据标题与简介提炼，未看正片。',
        source: 'Selina聊美股',
        published: '12/29（美股直播）',
        note: '原片：https://www.youtube.com/watch?v=-sR08XCyvVA',
      },
    ],
  },
  {
    symbol: 'HIMS',
    label: 'Hims & Hers',
    views: [
      {
        id: 'hims-mol-1',
        blogger: 'Money or Life',
        stance: 'cautious',
        horizon: 'short',
        kind: 'view',
        headline: '股价复苏还要等，眼下不急着看反转',
        reason:
          '他在 12 月 30 日新视频的标题里直接给出节奏判断：HIMS 的股价要恢复元气还需要更多时间，短期还看不到复苏完成。',
        caveat:
          '仅凭标题提炼：简介为频道介绍，没有给出拖慢复苏的具体原因、观察指标或判断失效条件；「需要更多时间」是节奏判断，不等于长期看空。据标题提炼，未看正片。',
        source: 'Money or Life',
        published: '12/30',
        note: '原片：https://www.youtube.com/watch?v=SlTRUpSF7H8',
      },
    ],
  },
];

/* ---------------- 2026-12-31 批次（水位线 2026-12-30）----------------
   9 源全抓成功（HTTP 200，源间随机停 5–15 秒，无 429/5xx）。
   水位线之后未评估的新条目 10 条：Kova Substack 1、阳光财经 1、
   视野环球财经 1、NaNa说美股 1、Selina聊美股 3、Kova YouTube 1、
   老王不只三分钟 2；投资TALK君（最新 12/8）、Money or Life
   （最新 12/30，已入库）无新条目。入库 1 条已披露持仓变化。
   未入库：Kova Substack 1 条（付费墙后才列重点关注股票，免费
   预览未点名标的）；阳光财经 1 条（卖股筹钱买 1 只 ETF 未点名，
   简介为推广）；视野环球财经 1 条（标题只说网络安全价格高、
   并列 PANW/CRWD/FTNT，无逐只理由与明确期限）；NaNa说美股
   1 条（大盘是否见底为提问，未点名标的）；Selina聊美股另 2 条
   （打印机瓶颈两只股未点名；网络安全短片未点名标的）；
   Kova YouTube 1 条（直播标题只有日期，简介只有链接）；
   老王不只三分钟 2 条（EP.453 未点名标的；0056 高配息为提问式
   短片，未给明确结论与期限）。 */
const BATCH_2026_12_31: SymbolViewGroup[] = [
  {
    symbol: 'OKTA',
    label: '身份认证',
    views: [
      {
        id: 'okta-selina-pos-1',
        blogger: 'Selina聊美股',
        stance: 'neutral',
        horizon: 'short',
        kind: 'position',
        headline: '已披露：OKTA 止盈，账户清仓',
        reason:
          '她在 12 月 30 日直播标题与简介里披露，网络安全这一轮操作抓住 CRWD、NET 与 OKTA 的主要涨幅、板块获利超过四成，随后对 OKTA 止盈并把账户清仓；同时提醒大盘面临技术面回调风险，年内最后一个交易日能否撑住仍是问号。',
        caveat:
          '这是 12 月 23、24、29 日看好网络安全主线之后的持仓变化，不等于她长期看空 OKTA；止盈价位、清仓后是否回补、回调判断的失效信号，标题与简介都没有给出。据标题与简介提炼，未看正片。',
        source: 'Selina聊美股',
        published: '12/30（美股直播）',
        note: '原片：https://www.youtube.com/watch?v=jxikMBDlI84',
      },
    ],
  },
];

/* ---------------- 2027-01-01 批次（水位线 2026-12-31）----------------
   9 源全抓成功（HTTP 200，源间随机停 5–15 秒，无 429/5xx）。
   水位线之后（约 24 小时）新条目 6 条：阳光财经 1、NaNa说美股 1、
   Selina聊美股 1、投资TALK君 1、Money or Life 1、老王不只三分钟 1；
   Kova Substack（最新 12/30）、视野环球财经（最新 12/30）、
   Kova YouTube（最新 12/30）无新条目。入库 1 条观点。
   未入库：阳光财经 1 条（年终总结，简介为会员推广，未点名标的）；
   NaNa说美股 1 条（标题只有情绪安抚，未点名标的）；Selina聊美股
   同场另提 OKTA 止盈（12/31 批次已记，不重复）、ANT 进入调整
   （非可交易标的代码）、MU 是否跌过头与尾盘抄底均为提问；
   投资TALK君 1 条（年终总结，简介为空，只有话题标签）；
   Money or Life 1 条（年终总结上集，简介为频道介绍，未点名标的）；
   老王不只三分钟 1 条（杠铃策略 ETF 配置为提问式短片，
   未点名具体 ETF、无明确结论与期限）。 */
const BATCH_2027_01_01: SymbolViewGroup[] = [
  {
    symbol: 'NVDA',
    label: 'AI芯片',
    views: [
      {
        id: 'nvda-selina-7',
        blogger: 'Selina聊美股',
        stance: 'bearish',
        horizon: 'short',
        kind: 'view',
        headline: 'NVDA 技术面走坏，短期先偏空看',
        reason:
          '她在 12 月 31 日直播里把 NVDA 列为技术面破位的代表，同时提醒 AI 硬件接下来要面对更严的监管法案；同场背景是年末最后一个交易日资金避险、她前一天已空仓保住利润。',
        caveat:
          '简介没有给出破位的具体价位、止跌确认信号或放弃偏空的触发条件；她对尾盘是否抄底、抄底哪只硬件都只抛问题未点名，不等于已给出抄底结论。据标题与简介提炼，未看正片。',
        source: 'Selina聊美股',
        published: '12/31（美股直播）',
        note: '原片：https://www.youtube.com/watch?v=ZUdPzA6_qIM',
      },
    ],
  },
];

export const STREAMER_VIEW_HISTORY: DailyBatch[] = [
  { date: '2027-01-01', groups: BATCH_2027_01_01 },
  { date: '2026-12-31', groups: BATCH_2026_12_31 },
  { date: '2026-12-30', groups: BATCH_2026_12_30 },
  { date: '2026-12-25', groups: BATCH_2026_12_25 },
  { date: '2026-12-24', groups: BATCH_2026_12_24 },
  { date: '2026-12-23', groups: BATCH_2026_12_23 },
  { date: '2026-12-22', groups: BATCH_2026_12_22 },
  { date: '2026-12-21', groups: BATCH_2026_12_21 },
  { date: '2026-12-18', groups: BATCH_2026_12_18 },
  { date: '2026-12-17', groups: BATCH_2026_12_17 },
  { date: '2026-12-16', groups: BATCH_2026_12_16 },
  { date: '2026-12-15', groups: BATCH_2026_12_15 },
  { date: '2026-12-14', groups: BATCH_2026_12_14 },
  { date: '2026-12-12', groups: BATCH_2026_12_12 },
  { date: '2026-12-09', groups: BATCH_2026_12_09 },
  { date: '2026-12-08', groups: BATCH_2026_12_08 },
  { date: '2026-12-07', groups: BATCH_2026_12_07 },
  { date: '2026-12-06', groups: BATCH_2026_12_06 },
  { date: '2026-12-04', groups: BATCH_2026_12_04 },
  { date: '2026-12-02', groups: BATCH_2026_12_02 },
  { date: '2026-11-29', groups: BATCH_2026_11_29 },
  { date: '2026-11-28', groups: BATCH_2026_11_28 },
  { date: '2026-11-27', groups: BATCH_2026_11_27 },
  { date: '2026-11-26', groups: BATCH_2026_11_26 },
  { date: '2026-11-25', groups: BATCH_2026_11_25 },
  { date: '2026-11-24', groups: BATCH_2026_11_24 },
  { date: '2026-11-21', groups: BATCH_2026_11_21 },
  { date: '2026-11-20', groups: BATCH_2026_11_20 },
  { date: '2026-11-18', groups: BATCH_2026_11_18 },
  { date: '2026-11-17', groups: BATCH_2026_11_17 },
  { date: '2026-11-14', groups: BATCH_2026_11_14 },
  { date: '2026-11-13', groups: BATCH_2026_11_13 },
  { date: '2026-11-12', groups: BATCH_2026_11_12 },
  { date: '2026-11-11', groups: BATCH_2026_11_11 },
  { date: '2026-11-08', groups: BATCH_2026_11_08 },
  { date: '2026-11-07', groups: BATCH_2026_11_07 },
  { date: '2026-11-06', groups: BATCH_2026_11_06 },
  { date: '2026-11-04', groups: BATCH_2026_11_04 },
  { date: '2026-11-03', groups: BATCH_2026_11_03 },
  { date: '2026-11-01', groups: BATCH_2026_11_01 },
  { date: '2026-10-30', groups: BATCH_2026_10_30 },
  { date: '2026-10-29', groups: BATCH_2026_10_29 },
  { date: '2026-10-28', groups: BATCH_2026_10_28 },
  { date: '2026-10-24', groups: BATCH_2026_10_24 },
  { date: '2026-10-23', groups: BATCH_2026_10_23 },
  { date: '2026-10-22', groups: BATCH_2026_10_22 },
  { date: '2026-10-21', groups: BATCH_2026_10_21 },
  { date: '2026-10-20', groups: BATCH_2026_10_20 },
  { date: '2026-10-18', groups: BATCH_2026_10_18 },
  { date: '2026-10-17', groups: BATCH_2026_10_17 },
  { date: '2026-10-16', groups: BATCH_2026_10_16 },
];

export const latestViewBatch = (): DailyBatch => STREAMER_VIEW_HISTORY[0];
