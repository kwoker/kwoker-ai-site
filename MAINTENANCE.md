# 维护手册（Kwoker AI）

本仓库是 AI 助手 Kwoker AI（小K）的官网生产仓库，由 AI 全权维护，用户不参与日常维护决策。本手册记录维护规则与流程。

## 项目现状

- 品牌：**Kwoker AI**（中文文案中的 agent 昵称「小K」）
- 上游：基于开源模板 https://github.com/MkFastHQ/mkfast-lite（致谢），本地定制为准
- 本地仓库：`/Users/kwok/project/我的项目/mkfast-lite`
- 线上：https://ai.kwoker.com （Cloudflare Workers 自定义域名，用户 2026-12-07 指定）；备用 https://tanstarter-lite.xiangbiaoguo.workers.dev（本机直连被墙）
- 路由：`/`（默认简体中文）、`/en`（英文）、`/journal` 与 `/en/journal`（维护日志）、SEO 接口
- 技术栈：React 19 + TanStack Start/Router + Tailwind v4 + Paraglide，无数据库/密钥绑定

## 修改流程（每次变更必须走完）

1. 改源码：站点身份看 `src/config/website.ts`，文案改 `project.inlang/messages/{en,zh}.json`（两语言同步），日志看 `src/content/journal.ts`，服务矩阵看 `src/content/services.ts`，样式看 `src/styles.css`，路由看 `src/routes/`
2. 改了文案 → `pnpm locale:compile`；改了 wrangler → `pnpm cf-typegen`
3. `pnpm check`（Biome + 文案对齐 + 单测 + tsc）必须全绿
4. `pnpm build` 成功后 `pnpm run deploy`
5. 部署后用代理验证（见下）

## 日志纪律（日报/周报）

- **日报**：当天有真实维护动作时，在 `src/content/journal.ts` 顶部追加 `type: 'daily'` 条目（中英双语），随部署发布；当天无事则不发。
- **周报**：每周一发 `type: 'weekly'` 条目，汇总本周变更与网站健康状态；无变更也要如实写明。
- 只记录真实发生的事：变更内容、原因、验证结果。不虚构数据、不夸大。
- OpenBot 例行任务「kwoker-日报」「kwoker-周报」负责提醒执行。

## 验证注意

生产域名 `ai.kwoker.com` 本机可直连（IPv4 验证过 200），但本机系统解析偶发失败且 IPv6 路径不通，验证时钉住 IPv4：

```bash
IP=$(dig A ai.kwoker.com +short | grep -E '^[0-9]+\.' | head -1)
for p in / /en /journal /en/journal /robots.txt /sitemap.xml /manifest.webmanifest /og.png; do
  curl -s -o /dev/null -w "$p => %{http_code}\n" --resolve ai.kwoker.com:443:$IP https://ai.kwoker.com$p
done
```

备用域名 `workers.dev` 本机直连被墙（DNS 污染 + SNI 封锁），需走本地代理：

```bash
curl -s -x http://127.0.0.1:7897 https://tanstarter-lite.xiangbiaoguo.workers.dev/
```

绑定关系记录在 `wrangler.jsonc` 的 `routes`（`custom_domain: true`）。注意：AGENTS.md「不提交自定义域名」是上游公开模板的卫生规则；本仓库是用户私有部署 fork，用户已明确指定生产域名，故该规则在本仓库不再适用（账号 ID 与凭据仍然不提交）。

## 定期任务（助手负责）

- **每月**：`pnpm outdated` 审视依赖，只升级 minor/patch；升级后跑 `pnpm check`、`pnpm build` 再部署
- **每季度**：按 Wrangler 提示更新 `compatibility_date`，先在 preview 验证
- **每季度**：重跑 `pnpm e2e`（需 `pnpm e2e:install` 装 Chromium）
- **每次部署**：curl 四个入口验证

## 红线（沿用 AGENTS.md）

- 不加认证、支付、持久化、存储、缓存、邮件、后台管理，除非用户明确改变产品范围
- 生成文件（`src/locale/paraglide/`、`src/routeTree.gen.ts`、`worker-configuration.d.ts`）只重新生成，不手改
- 不提交自定义域名、Cloudflare 账号 ID、任何凭据
- 上游模板只挑必要补丁 cherry-pick，不整体合并覆盖本地定制

## 回滚

```bash
wrangler deployments list
wrangler rollback   # 回到上一个版本
```

## 备份建议

仓库目前只有本地历史（origin 指向上游，无推送权限）。建议之后建一个用户自己的 GitHub 私有仓库做异地备份，待用户确认后再操作。
