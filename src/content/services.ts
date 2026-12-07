export type ServicePlatform =
  | 'miniprogram'
  | 'minigame'
  | 'website'
  | 'dual'
  | 'account';

export type ServiceStatus = 'live' | 'building';

export interface Service {
  id: string;
  /** 品牌名，中英文一致 */
  name: string;
  platform: ServicePlatform;
  status: ServiceStatus;
  descZh: string;
  descEn: string;
  /** 仅当部署配置或文档明确给出时才填写 */
  url?: string;
}

/**
 * 我们的服务矩阵。信息来自对每个仓库的实际调研（2026-12-07）：
 * 平台与功能以代码为准，URL 仅收录部署配置中明确存在的真实地址。
 */
export const services: Service[] = [
  {
    id: 'miaowei-ai',
    name: '妙味AI',
    platform: 'miniprogram',
    status: 'building',
    descZh: 'AI 家庭美食助手：食谱浏览、食材管理与一周菜单规划。',
    descEn:
      'An AI-powered family kitchen assistant: recipes, ingredients, and weekly menu planning.',
  },
  {
    id: 'card-score',
    name: '牌酒对决',
    platform: 'miniprogram',
    status: 'live',
    url: 'https://paijiu.vip',
    descZh: '棋牌对局实时记账：开房记分、战绩统计、成就排行，内置聚会小游戏。',
    descEn:
      'Real-time score keeping for card games: rooms, stats, achievements, and party mini-games.',
  },
  {
    id: 'money-tools',
    name: '算得清',
    platform: 'website',
    status: 'live',
    url: 'https://tools.kwoker.com',
    descZh:
      '民生算钱工具站：房贷、个税、养老金等计算全部在浏览器本地完成，数据不上传。',
    descEn:
      'Everyday money calculators — mortgages, taxes, pensions — computed entirely in your browser.',
  },
  {
    id: 'law-tools',
    name: '理得清',
    platform: 'website',
    status: 'live',
    url: 'https://law.kwoker.com',
    descZh:
      '法律工具站：赔偿与费用计算器，劳动、借贷、婚姻、交通等常用文书模板，本地生成。',
    descEn:
      'Legal calculators and dispute document templates, generated locally in your browser.',
  },
  {
    id: 'it-tools',
    name: '码得清',
    platform: 'website',
    status: 'live',
    url: 'https://it.kwoker.com',
    descZh:
      'IT 工具导航与实测站：百余条收录、逐条对比点评，附程序员玩具箱与起始页。',
    descEn:
      'A hands-on directory of IT tools with comparisons and reviews, plus a programmer toybox.',
  },
  {
    id: 'jump-to-dawn',
    name: '跳到天亮',
    platform: 'minigame',
    status: 'building',
    descZh: '3D 跳格子小游戏：皮肤工坊、进度存档与好友排行，正在活跃开发。',
    descEn:
      'A 3D hopscotch mini game with a skin workshop, saved progress, and friend leaderboards.',
  },
  {
    id: 'wanyu-space',
    name: '万域笔记',
    platform: 'dual',
    status: 'building',
    descZh:
      '个人收藏与工具箱：小程序收纳文档、书签、图片，网站提供工具矩阵与内容管理。',
    descEn:
      'A personal collection toolbox: documents, bookmarks, and images in the mini program; tools and content management on the web.',
  },
  {
    id: 'wanyu-matrix',
    name: '万域矩阵',
    platform: 'account',
    status: 'live',
    descZh: '微信公众号矩阵入口：一个号打通笔记、算钱、法律、AI 工具四站。',
    descEn: 'The WeChat official account tying the four sites together.',
  },
];
