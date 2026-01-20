
import { NewsCategory, NewsItem, MarketData } from './types';

export const MOCK_MARKET: MarketData = {
  gold: { price: 542.8, change: "+0.32%" }, 
  forex: { rate: 7.2412, change: "-0.12%" },
  stocks: [
    { name: "沪深300", price: "3892", change: "+0.1%" },
    { name: "恒生指数", price: "18230", change: "-0.5%" },
    { name: "上证指数", price: "3245", change: "+0.15%" }
  ]
};

export const NEWS_DATA: NewsItem[] = [
  {
    id: 'f1',
    category: NewsCategory.FINANCE,
    title: "IMF 上调 2026 全球增长预期",
    summary: "IMF 最新报告显示，全球经济韧性超出预期，特别是在 AI 生产力解放的背景下...",
    content: "国际货币基金组织（IMF）在最新的经济展望中，将 2026 年全球经济增长预期上调了 0.2 个百分点。这一变动主要源于美欧关税威胁后的供应链重组速度快于预期，以及生成式 AI 技术在各行各业的初步渗透带来了生产力增益。",
    tags: ["宏观", "IMF", "经济增长"],
    timestamp: "10:30 AM"
  },
  {
    id: 'f2',
    category: NewsCategory.FINANCE,
    title: "央行独立性辩论升级",
    summary: "多名官员发声支持当前决策框架，防止政治因素干扰货币政策稳定性...",
    content: "随着新一轮经济数据的发布，关于央行独立性的讨论再次成为金融圈焦点。市场普遍认为，保持央行的独立决策能力是遏制通胀长期预期的核心支柱。",
    tags: ["宏观", "金融政策"],
    timestamp: "11:00 AM"
  },
  {
    id: 'fa1',
    category: NewsCategory.FASHION,
    title: "奢侈品牌 2026 数字化转型研报",
    summary: "LVMH 与 Kering 集团加码虚拟试穿与 AI 定制化设计...",
    content: "时尚巨头正通过 AIGC 技术缩短从秀场到柜台的周期。最新行业调研显示，AI 驱动的个性化推荐系统将奢侈品线上转化率提升了 22%。",
    tags: ["奢侈品", "时尚科技"],
    timestamp: "02:15 PM"
  },
  {
    id: 'fa2',
    category: NewsCategory.FASHION,
    title: "上海设计周 2026 趋势发布",
    summary: "可持续面料与中国传统手工艺的结合成为焦点...",
    content: "本届上海设计周重点展示了‘生物降解面料’在高级成衣中的应用。多位本土设计师通过解构旗袍等传统元素，向世界展示了中国设计的自信。",
    tags: ["设计周", "国潮"],
    timestamp: "03:45 PM"
  },
  {
    id: 'sp1',
    category: NewsCategory.SPORTS,
    title: "郑钦文 2026 赛季展望：冲击大满贯之巅",
    summary: "随着体能储备的进一步优化，中国网球一姐将在澳网开启登顶之旅...",
    content: "进入 2026 赛季，郑钦文的技战术打法更加成熟。其发球时速平均提升了 5km/h，展现了顶级球员的心理素质。",
    tags: ["网球", "郑钦文"],
    timestamp: "09:00 AM"
  },
  {
    id: 'sp2',
    category: NewsCategory.SPORTS,
    title: "网球装备科技革命：碳纤维中底技术",
    summary: "顶级品牌发布新一代网球鞋，主打零感负重...",
    content: "最新一代网球专业装备开始引入航空级碳纤维复合材料，旨在为球员提供更强的抗扭保护和起步爆发力。",
    tags: ["网球装备", "科技体育"],
    timestamp: "11:30 AM"
  },
  {
    id: 't1',
    category: NewsCategory.TECH,
    title: "OpenAI 2026 硬件首秀细节流出",
    summary: "据悉该硬件将深度集成 o3 模型，主打无屏语音交互...",
    content: "供应链消息指出，OpenAI 的首款自研硬件设备已进入原型测试阶段。该设备摒弃了传统智能手机的屏幕操作逻辑。",
    tags: ["OpenAI", "硬件"],
    timestamp: "09:15 AM"
  },
  {
    id: 't2',
    category: NewsCategory.TECH,
    title: "“月之暗面”完成新一轮融资",
    summary: "国内大模型独角兽估值再度攀升，Kimi 生态将大幅更新...",
    content: "国内头部大模型公司‘月之暗面’近日确认完成新一轮战略融资，估值已跻身全球领先 AI 实验室梯队。",
    tags: ["大模型", "融资"],
    timestamp: "10:45 AM"
  },
  {
    id: 'g1',
    category: NewsCategory.GLOBAL,
    title: "中企出海东南亚 3.0：从制造到品牌",
    summary: "2026年首季数据：研发投入占比同比提升15%...",
    content: "随着全球供应链版图重构，中国企业出海正从单纯的产能转移转向品牌化与技术输出。",
    tags: ["出海", "东南亚"],
    timestamp: "07:50 AM"
  },
  {
    id: 'g2',
    category: NewsCategory.GLOBAL,
    title: "拉美市场成跨境电商新红利区",
    summary: "Temu 与 TikTok Shop 持续加码拉美物流体系...",
    content: "最新行业报告显示，拉美地区在线购物渗透率增速位居全球首位。中国跨境巨头正在巴西、墨西哥等地建立大型分拣中心。",
    tags: ["拉美市场", "跨境电商"],
    timestamp: "08:15 AM"
  },
  {
    id: 's1',
    category: NewsCategory.SHANGHAI,
    title: "浦东国资百亿运营平台正式启动",
    summary: "驱动硬核科技产业链集成，支持临港片区研发...",
    content: "上海浦东新区近日宣布组建百亿级国资运营平台，旨在通过‘投招联动’模式，引导社会资本流向先导产业。",
    tags: ["上海", "浦东"],
    timestamp: "08:30 AM"
  },
  {
    id: 's2',
    category: NewsCategory.SHANGHAI,
    title: "上海“丝路电商”合作建设加速",
    summary: "跨境贸易通关效率提升，物流服务商迎来增长...",
    content: "上海正在加速推进‘丝路电商’合作先行区建设，通过数字化清关流程大幅降低了本地中小企业出口成本。",
    tags: ["丝路电商", "跨境贸易"],
    timestamp: "09:50 AM"
  },
  {
    id: 'l1',
    category: NewsCategory.LIFESTYLE,
    title: "“抗炎饮食”在都市精英中风靡",
    summary: "低升糖饮食配合高抗氧化成分提升办公效能...",
    content: "功能医学领域的最新进展表明，减少加工食品摄入不仅能改善身体机能，还能显著增强脑部认知专注力。",
    tags: ["健康生活", "功能医学"],
    timestamp: "07:20 AM"
  },
  {
    id: 'l2',
    category: NewsCategory.LIFESTYLE,
    title: "叙事疗法：AI 辅助心理愈疗",
    summary: "AI 分析日记记录提供情绪疏导建议，成为第一道防线...",
    content: "在心理健康领域，AI 的应用正从单纯的识别转向辅助干预。通过结合叙事疗法，智能助理能够引导用户缓解焦虑。",
    tags: ["心理健康", "AI"],
    timestamp: "08:00 AM"
  },
  {
    id: 'ga1',
    category: NewsCategory.GAMING,
    title: "国产 3A 游戏《山海奇谭》定档 2026",
    summary: "实机演示效果惊艳，虚幻 6 引擎打造极致东方美学...",
    content: "备受关注的国产 3A 大作《山海奇谭》今日正式宣布定档。该作品采用最新的虚幻 6 引擎，其光影追踪技术与场景破坏系统达到了世界一流水准。",
    tags: ["国产游戏", "3A大作", "虚幻6"],
    timestamp: "04:30 PM"
  },
  {
    id: 'ga2',
    category: NewsCategory.GAMING,
    title: "Switch 2 独占阵容曝光：重塑社交游戏",
    summary: "任天堂财报显示研发费用创新高，多款 IP 续作护航...",
    content: "业内爆料人透露，任天堂次世代主机将主打‘虚实交互’社交体验。多款经典 IP 的续作将作为护航大作，旨在进一步拓宽非核心玩家群体。",
    tags: ["任天堂", "Switch 2", "主机游戏"],
    timestamp: "05:15 PM"
  }
];
