# 律智科技官网

面向律所的法律科技官网，基于 Astro 静态生成。产品与案例内容用 Content Collections 管理，改文案不需要改组件。

## 技术栈

- pnpm 12 / Node 22.23.4+（`.nvmrc` 锁定 24.22.1）
- Astro 7（静态输出）
- TypeScript（strict）
- Tailwind CSS v4（`@theme` token）
- 原生 TS 小岛：导航、表单校验、进入动效
- 部署：Cloudflare Pages（见下文）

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

| 路径                      | 说明                                    |
| ------------------------- | --------------------------------------- |
| `/`                       | 首页                                    |
| `/products`               | 产品总览                                |
| `/products/[slug]`        | 产品详情（case-archive / filing-robot） |
| `/technology`             | 技术与 AI 能力                          |
| `/cases`、`/cases/[slug]` | 案例列表与详情                          |
| `/about`                  | 关于团队                                |
| `/demo`、`/demo/thanks`   | 预约演示与感谢页（本期表单不提交）      |
| `/legal/[slug]`           | 隐私政策 / 服务条款                     |
| `/404`                    | 404                                     |

## 上线前需要替换的参数

集中管理，搜索 `TODO(上线前)`：

- `src/lib/site.ts`：公司全称、电话、微信、邮箱、地址、备案号、信任数据
- `astro.config.mjs`：正式域名（`SITE`）
- `.env.example`：`PUBLIC_SITE_URL`（如接入统计或表单再补 endpoint）
- `src/lib/schema.ts`：真实地址 / 电话 / 统一社会信用代码（当前已从 JSON-LD 中省略占位数据）

表单本期只做校验与提示，不发起网络请求。未来接入时复用 `src/scripts/lead-form.ts` 中预留的提交位置。

## 部署到 Cloudflare Pages

产物是纯静态文件（`dist/`），不需要任何适配器。三种发布方式任选其一。

### 方式 A · Git 集成（推荐）

在 Cloudflare 控制台创建 Pages 项目并关联 Git 仓库，构建配置：

| 项        | 值                                                                  |
| --------- | ------------------------------------------------------------------- |
| 构建命令  | `pnpm build`                                                        |
| 输出目录  | `dist`                                                              |
| Node 版本 | 由 `.nvmrc` 指定（当前 `24.22.1`），或在环境变量里设 `NODE_VERSION` |
| 环境变量  | `PUBLIC_SITE_URL`（正式域名，上线时设置）                           |

pnpm 版本由 `package.json` 的 `packageManager` 字段锁定（`pnpm@12.23.0`），Cloudflare 构建镜像会通过 corepack 读取。
`pnpm-workspace.yaml` 中的 `onlyBuiltDependencies` 已放行 esbuild / sharp 的安装脚本，CI 上不会触发交互式确认。

### 方式 B · GitHub Actions

仓库已内置 `.github/workflows/deploy.yml`：push 到 `main` 时执行 `install → check → build → wrangler pages deploy`。

首次使用前：

1. 在 Cloudflare 创建 Pages 项目（与 `wrangler.jsonc` 的 `name` 一致：`law-official-site`）
2. 在仓库配置 secrets：`CLOUDFLARE_API_TOKEN`（权限：Cloudflare Pages → Edit）、`CLOUDFLARE_ACCOUNT_ID`
3. 建议配置 variable：`PUBLIC_SITE_URL`（不配置则回退 `example.com`）

### 方式 C · 本地 CLI

```bash
pnpm deploy      # 构建 + wrangler pages deploy（首次会要求浏览器登录）
pnpm cf:preview  # 用 wrangler 的本地环境预览 dist（含 _headers 规则）
```

### 已内置的 Pages 配置

| 文件              | 作用                                                                                                                                                 |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `public/_headers` | 全站安全头（nosniff / Referrer-Policy / X-Frame-Options / HSTS / CSP）与缓存策略：`/_astro/*` 一年 immutable，og/favicon 一周，robots/sitemap 一小时 |
| `wrangler.jsonc`  | Pages 项目名与输出目录，供 wrangler CLI 使用                                                                                                         |
| `.nvmrc`          | 锁定 Node 版本（Astro 7 要求 ≥ 22.23.4）                                                                                                             |

未匹配路径由 Pages 自动返回 `dist/404.html`（已生成）。绑定正式域名后在 Pages 的 Custom domains 添加，并把 `PUBLIC_SITE_URL` 更新为该域名。

> 注意：CSP 中的 `script-src 'unsafe-inline'` 是因为 Astro 把本站约 4KB 的交互脚本直接内联进 HTML；如果后续脚本改为外链文件，可去掉该值收紧策略。

### 关于 `cf` CLI 推荐横幅

wrangler 4.173.0 起会把 Cloudflare 新的统一 CLI `cf`（2026-12-08 发布 1.0，官方推荐的默认 CLI）作为提示横幅打印；4.173.1 起在 agent/CI 会话中**每次调用都会显示**。这是提示不是错误，部署不受影响。对本站这种纯静态 Pages 项目没有迁移必要（`cf` 主要面向 Workers 与全平台资源管理）。

官方关闭开关已内置：

- `pnpm deploy` / `pnpm cf:preview` 脚本已带 `WRANGLER_HIDE_BANNER=true`
- GitHub Actions 的 deploy 步骤已设置该环境变量
- 手动跑 wrangler 时：`export WRANGLER_HIDE_BANNER=true`（或单次 `WRANGLER_HIDE_BANNER=true wrangler pages deploy dist`）

## 文档

设计与实施方案见 `docs/`，入口为 [`docs/README.md`](./docs/README.md)。
