import { Tool, ToolCategory } from '../types';

export const MOCK_TOOLS: Tool[] = [
  {
    id: '1',
    name: '聚能升级模拟器',
    description: '模拟聚能强化概率并计算武器所需的估算材料成本。',
    category: ToolCategory.SIMULATOR,
    imageUrls: [
      'https://picsum.photos/600/400?random=1',
      'https://picsum.photos/600/400?random=2',
      'https://picsum.photos/600/400?random=3',
    ]
  },
  {
    id: '2',
    name: '回音石计算器',
    description: '优化您的回音石属性并可视化觉醒潜力。',
    category: ToolCategory.CALCULATOR,
    imageUrls: [
      'https://picsum.photos/600/400?random=4',
      'https://picsum.photos/600/400?random=5',
    ]
  },
  {
    id: '3',
    name: '贸易路线规划器',
    description: '伊利亚和贝尔法斯特贸易的实时路线优化。最大化您的杜卡特收益。',
    category: ToolCategory.MARKET,
    imageUrls: [
      'https://picsum.photos/600/400?random=6',
      'https://picsum.photos/600/400?random=7',
      'https://picsum.photos/600/400?random=8',
    ]
  },
  {
    id: '4',
    name: '地下城掉落统计',
    description: '泰赫杜因和克罗姆巴斯任务的众包掉落率统计。',
    category: ToolCategory.GUIDE,
    imageUrls: [
      'https://picsum.photos/600/400?random=9',
    ]
  },
  {
    id: '5',
    name: '时尚扭蛋预览',
    description: '预览最新扭蛋盒子中的服饰，支持染色预览功能。',
    category: ToolCategory.SIMULATOR,
    imageUrls: [
      'https://picsum.photos/600/400?random=10',
      'https://picsum.photos/600/400?random=11',
    ]
  },
  {
    id: '6',
    name: '巨大首领计时器',
    description: '黑龙、白龙及野外首领刷新的实时倒计时。',
    category: ToolCategory.TIMER,
    imageUrls: [
      'https://picsum.photos/600/400?random=12',
      'https://picsum.photos/600/400?random=13',
    ]
  },
  {
    id: '7',
    name: '精灵武器加点模拟',
    description: '规划您的精灵武器点数分配，以获得最佳伤害输出。',
    category: ToolCategory.CALCULATOR,
    imageUrls: [
      'https://picsum.photos/600/400?random=14',
    ]
  },
  {
    id: '8',
    name: '秘法才能搭配指南',
    description: '深入了解元素骑士和圣咏者的技能组合与协同效应。',
    category: ToolCategory.GUIDE,
    imageUrls: [
      'https://picsum.photos/600/400?random=15',
      'https://picsum.photos/600/400?random=16',
    ]
  },
  {
    id: '9',
    name: '拍卖行数据分析',
    description: '追踪不同服务器上热门物品的价格趋势。',
    category: ToolCategory.MARKET,
    imageUrls: [
      'https://picsum.photos/600/400?random=17',
    ]
  }
];