/**
 * 站点级配置。
 * 所有对外展示的真实信息集中在这里，上线前逐项替换（搜索 TODO）。
 */
export const site = {
  name: '律智科技',
  // TODO(上线前): 公司主体全称
  legalName: '律智科技（待补充公司全称）',
  tagline: '法律科技研发团队 · AI & Agent Skills',
  description:
    '律智科技专注律师服务，用大模型与 Agent Skills 打造从案卷要素提取、批量文书生成到自动批量立案的全流程效率工具，帮助律所降本增效。',
  // TODO(上线前): 正式域名，与 .env 的 PUBLIC_SITE_URL / astro.config.mjs 保持一致
  url: import.meta.env.PUBLIC_SITE_URL || 'https://www.example.com',
  lang: 'zh-CN',

  // TODO(上线前): 真实联系方式
  phone: '138 0000 0000',
  phoneHref: 'tel:13800000000',
  wechat: '138 0000 0000',
  email: 'contact@example.com',
  address: '（待补充办公地址）',
  workHours: '工作日 9:00–19:00',

  // TODO(上线前): ICP 备案号；未备案可置空字符串
  icp: '京ICP备 000000 号',
  icpUrl: 'https://beian.miit.gov.cn/',

  // TODO(上线前): 数字需业务确认出处，否则改为定性表述
  stats: [
    { value: '12+', label: '律所团队' },
    { value: '8', label: '省市法院立案规则' },
    { value: '70%', label: '批量立案效率提升' },
  ],
} as const;

export type Site = typeof site;
