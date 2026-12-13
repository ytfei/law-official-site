# 律智科技官网

面向律所的法律科技官网，基于 Astro 静态生成。产品与案例内容用 Content Collections 管理，改文案不需要改组件。

## 技术栈

- pnpm 12 / Node 20+
- Astro 5（`output: static`）
- TypeScript（strict）
- Tailwind CSS v4（`@theme` token）
- 原生 TS 小岛：导航、表单校验、进入动效

## 本地开发

```bash
pnpm install
pnpm dev        # http://localhost:4321
pnpm check      # TypeScript / Astro 诊断
pnpm build      # 产物输出到 dist/
pnpm preview    # 本地预览构建产物
```

首次安装如提示 `ERR_PNPM_IGNORED_BUILDS`，执行 `pnpm approve-builds esbuild sharp`。

## 目录

```
src/
├── components/
│   ├── layout/      Header / Footer / Section / Container / PageHero
│   ├── sections/    首页与页面级区块（Hero / 产品矩阵 / 案例 / 表单 …）
│   ├── mock/        HTML/CSS 绘制的界面示意图
│   └── ui/          Button / Icon / Badge / Breadcrumb
├── content/
│   ├── products/    产品 frontmatter + 正文
│   ├── cases/       案例 frontmatter + Markdown 正文
│   └── legal/       隐私政策、服务条款
├── layouts/         Base / Page / Legal
├── lib/             site.ts（站点参数）/ nav / seo / schema
├── pages/           路由
├── scripts/         header / lead-form / reveal
└── styles/          tokens.css（色彩、字号、按钮、表单、动效）
```

## 路由

| 路径 | 说明 |
| --- | --- |
| `/` | 首页 |
| `/products` | 产品总览 |
| `/products/[slug]` | 产品详情（case-archive / filing-robot） |
| `/technology` | 技术与 AI 能力 |
| `/cases`、`/cases/[slug]` | 案例列表与详情 |
| `/about` | 关于团队 |
| `/demo`、`/demo/thanks` | 预约演示与感谢页（本期表单不提交） |
| `/legal/[slug]` | 隐私政策 / 服务条款 |
| `/404` | 404 |

## 上线前需要替换的参数

集中管理，搜索 `TODO(上线前)`：

- `src/lib/site.ts`：公司全称、电话、微信、邮箱、地址、备案号、信任数据
- `astro.config.mjs`：正式域名（`SITE`）
- `.env.example`：`PUBLIC_SITE_URL`（如接入统计或表单再补 endpoint）
- `src/lib/schema.ts`：真实地址 / 电话 / 统一社会信用代码（当前已从 JSON-LD 中省略占位数据）

表单本期只做校验与提示，不发起网络请求。未来接入时复用 `src/scripts/lead-form.ts` 中预留的提交位置。

## 文档

设计与实施方案见 `docs/`，入口为 [`docs/README.md`](./docs/README.md)。
