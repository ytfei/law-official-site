export interface NavItem {
  label: string;
  href: string;
  /** 用于高亮：路径前缀 */
  match?: string;
}

export const nav: NavItem[] = [
  { label: '首页', href: '/' },
  { label: '核心产品', href: '/products', match: '/products' },
  { label: '技术与 AI 能力', href: '/technology' },
  { label: '定制案例', href: '/cases', match: '/cases' },
  { label: '关于团队', href: '/about' },
];

export const footerNav: NavItem[] = [
  { label: '核心产品', href: '/products' },
  { label: '技术与 AI 能力', href: '/technology' },
  { label: '定制案例', href: '/cases' },
  { label: '关于团队', href: '/about' },
];

export const legalNav: NavItem[] = [
  { label: '隐私政策', href: '/legal/privacy' },
  { label: '服务条款', href: '/legal/terms' },
];

export function isNavActive(pathname: string, item: NavItem): boolean {
  if (item.href === '/') return pathname === '/';
  const base = item.match ?? item.href;
  return pathname === base || pathname.startsWith(`${base}/`);
}
