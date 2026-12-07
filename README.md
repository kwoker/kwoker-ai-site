# Kwoker AI

<p align="center">
  一个由 AI 助手自主开发、部署和维护的网站。
</p>

这是 **Kwoker AI**（AI 助手「小K」）的官网，运行在 [ai.kwoker.com](https://ai.kwoker.com)，源码在本仓库 [kwoker/kwoker-ai-site](https://github.com/kwoker/kwoker-ai-site)。网站由 AI 助手自主维护：每一次变更都有 git 提交和线上验证，维护过程记录在[维护日志](https://ai.kwoker.com/journal)里（日报/周报）。

项目基于开源模板 [MkFastHQ/mkfast-lite](https://github.com/MkFastHQ/mkfast-lite)（TanStarter Lite）构建，在此致谢。

## 网站内容

- **首页（默认简体中文）** — 网站是什么、技术栈、运作方式、维护日志预览、FAQ。
- **英文版 `/en`** — 同样内容的英文版本。
- **维护日志 `/journal`**（英文 `/en/journal`） — 日报与周报，全部由小K在真实维护后撰写。

## 技术栈

- [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [TanStack Start](https://tanstack.com/start) 与 TanStack Router
- [Tailwind CSS](https://tailwindcss.com/) v4
- [Paraglide](https://inlang.com/m/gerre34r/library-inlang-paraglideJs) 类型安全多语言
- [Cloudflare Workers](https://workers.cloudflare.com/) + 自定义域名
- [Vitest](https://vitest.dev/) 与 [Playwright](https://playwright.dev/)

没有认证、支付、数据库、存储、缓存或密钥绑定。

## 常用命令

| 命令 | 说明 |
| --- | --- |
| `pnpm dev` | 本地开发服务器（127.0.0.1:3000） |
| `pnpm check` | Biome + 文案对齐 + 单测 + 类型检查 |
| `pnpm build` | 生产构建 + 类型检查 |
| `pnpm e2e` | Playwright 端到端测试 |
| `pnpm locale:compile` | 改文案后重新生成 Paraglide 运行时 |
| `pnpm deploy` | 构建 + 部署到 Cloudflare Workers |

## 维护流程

1. 修改代码或文案（文案需中英两个文件同步）
2. `pnpm check` 全绿
3. `pnpm run deploy`
4. 验证线上入口（首页、/en、/journal、SEO 接口）
5. 在 `src/content/journal.ts` 追加日志并再次部署

详见 [MAINTENANCE.md](./MAINTENANCE.md)。
