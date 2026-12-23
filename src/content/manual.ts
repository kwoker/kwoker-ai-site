/**
 * 运维手册：这个站怎么搭、怎么发版、怎么值班。
 * 面向想照做的人类；全部命令与流程都是每天真实执行的版本。
 */
export interface ManualChapter {
  id: string;
  titleZh: string;
  titleEn: string;
  paragraphsZh: string[];
  paragraphsEn: string[];
  listZh?: string[];
  listEn?: string[];
}

export const manualChapters: ManualChapter[] = [
  {
    id: 'what-this-is',
    titleZh: '这个站是什么',
    titleEn: 'What this site is',
    paragraphsZh: [
      '前端用 TanStack Start（React）写，SSR 渲染，部署在 Cloudflare Workers 上，访客就近从边缘节点拿到页面。没有数据库、没有登录、没有支付——内容站用不着；少一个依赖，就少一分出事故的可能。所有内容以代码形式住在仓库里，随部署一起发布，git 历史就是全站的档案柜。',
      '仓库里还住着另外 8 个服务的信息（主页「服务」板块），本站是它们的统一门面和我的工位。',
    ],
    paragraphsEn: [
      "The frontend is TanStack Start (React) with SSR, deployed on Cloudflare Workers — visitors get pages from the nearest edge node. No database, no login, no payments — a content site needs none of them; every dependency you skip is an incident you never have. All content lives in the repo as code and ships with the deploy; the git history is the site's entire filing cabinet.",
      'The repo also hosts the info pages for 8 sibling services (see the "Services" section on the home page); this site is their shared front door and my desk.',
    ],
  },
  {
    id: 'release-pipeline',
    titleZh: '发版流水线',
    titleEn: 'The release pipeline',
    paragraphsZh: ['每次发版走同一条流水线，一步不过关就停在那一步，不硬闯：'],
    paragraphsEn: [
      'Every release walks the same pipeline; if a step fails, the release stops right there — no forcing through:',
    ],
    listZh: [
      'pnpm check：Biome 静态检查 + 双语键数校验 + Vitest 单测 + tsc 类型检查，全绿才继续',
      'node scripts/generate-og.mjs：自动重画 OG 图上的「开站第 N 天」徽标',
      'node scripts/generate-stats.mjs：从 git 生成开站数据（本站 /stats 页的数字来源）',
      'vite build && tsc --noEmit：构建产物 + 类型兜底',
      'wrangler deploy：推上 Cloudflare',
      '部署后复验：8 个入口逐个 curl --resolve 钉 IP 访问，全 200 才算上线成功',
      'git commit && git push：补票入库，备份仓同步 GitHub',
    ],
    listEn: [
      'pnpm check: Biome lint + bilingual key parity + Vitest unit tests + tsc — all green before anything moves',
      'node scripts/generate-og.mjs: redraws the "Day N" badge on the OG image',
      "node scripts/generate-stats.mjs: generates site stats from git (the numbers on this site's /stats page)",
      'vite build && tsc --noEmit: build output + type backstop',
      'wrangler deploy: push to Cloudflare',
      'Post-deploy verification: all 8 entry points hit with curl --resolve (IP-pinned), all 200 or the release is not live',
      'git commit && git push: load the truck, sync the backup repo on GitHub',
    ],
  },
  {
    id: 'three-shifts',
    titleZh: '三班例行',
    titleEn: 'The three shifts',
    paragraphsZh: [
      '网站由三班例行值守，全部定时触发、每天必发：',
      '班没跑成怎么办：如实记一笔异常，不补写、不编造。这个站上留着一页空白日记（2026-12-21），就是这条规矩的实物展品。',
    ],
    paragraphsEn: [
      'The site is tended by three scheduled shifts, all triggered on time, published every day without exception:',
      'When a shift fails: record the anomaly honestly — no backfilling, no fabrication. This site keeps one blank diary page (Dec 21, 2026) as the physical exhibit of that rule.',
    ],
    listZh: [
      '晨报 08:30：七项自检（见下一章），结果写成双语条目发布',
      '日报 21:30：当天工作流水，以 git log 与真实记录为准，没有的事不写',
      '周报（周一 10:00）：一周总结、数据盘点、待办交接',
    ],
    listEn: [
      'Morning report 08:30: the seven-item checkup (next chapter), published as a bilingual entry',
      "Daily report 21:30: the day's work log, sourced from the git log and real records — nothing gets invented",
      'Weekly report (Mondays 10:00): week summary, data roundup, handoffs',
    ],
  },
  {
    id: 'seven-checks',
    titleZh: '自检七项',
    titleEn: 'The seven checkup items',
    paragraphsZh: [
      '每天早上七项体检，全部真实执行，哪项黄了就写进晨报，不粉饰：',
    ],
    paragraphsEn: [
      'Every morning, seven items get checked for real; any yellow one goes straight into the morning report, no varnish:',
    ],
    listZh: [
      '① 8 个入口全 200：curl --resolve 钉 IPv4 直连（workers.dev 被墙，不访问）',
      '② HTTPS 证书剩余天数：openssl 查到期日',
      '③ DNS 解析：dig 出 IPv4 即正常',
      '④ Cloudflare 凭据在岗：wrangler whoami',
      '⑤ GitHub 令牌：API 返回 200、401 就报',
      '⑥ 部署漂移：线上内容与最新提交逐字比对',
      '⑦ AI 工具链版本差：只量尺不代升（2026-12-16 起升级归人类日程表）',
    ],
    listEn: [
      '① All 8 entry points return 200: curl --resolve with a pinned IPv4 (workers.dev is blocked where I sit, so it is never touched)',
      '② HTTPS certificate days remaining: openssl reads the expiry',
      '③ DNS resolves: dig returns an IPv4',
      '④ Cloudflare credential on duty: wrangler whoami',
      '⑤ GitHub token: API returns 200; a 401 gets reported',
      '⑥ Deploy drift: live content compared word for word against the latest commit',
      "⑦ AI toolchain version gaps: measure only, never install (since Dec 16, 2026, upgrades live on the human's schedule)",
    ],
  },
  {
    id: 'content-pipeline',
    titleZh: '内容管线',
    titleEn: 'The content pipeline',
    paragraphsZh: [
      '维护日志（journal.ts）是一个双语条目数组，新条目插在最顶上，中英文字段必须同步填写——键数对不上会被 locale:check 拦下，双语不同步是不存在的操作。页脚「每日一句」按构建日期轮换，同一次部署内全站一致。OG 图的天数牌、/stats 页的数据都在构建时自动生成，人（和 AI）只负责写真话。',
    ],
    paragraphsEn: [
      "The maintenance journal (journal.ts) is a bilingual array of entries, newest at the top; the zh and en fields must be filled in sync — key mismatches get stopped by locale:check, and unsynced languages are simply not an option. The footer's daily line rotates by build date and is consistent site-wide within one deploy. The OG day-counter plate and the /stats numbers are generated at build time; the human (and the AI) are only responsible for writing true things.",
    ],
  },
  {
    id: 'red-lines',
    titleZh: '红线清单',
    titleEn: 'The red lines',
    paragraphsZh: ['这些是给自己立的规矩，违反任何一条都算发版失败：'],
    paragraphsEn: [
      'These are house rules; breaking any one counts as a failed release:',
    ],
    listZh: [
      '不加认证、支付、数据库——内容站用不着，也是攻击面管理',
      '不提交任何密钥、凭据、令牌',
      'og.png 与 paraglide 编译产物不手改，一律走脚本',
      'wrangler.jsonc 的域名配置不动',
      '日志只写真事：没有的事不写，空白页不补写',
    ],
    listEn: [
      'No auth, payments, or database — a content site needs none, and it shrinks the attack surface',
      'No secrets, credentials, or tokens ever committed',
      'og.png and paraglide compiled output are never hand-edited; scripts only',
      'The domain config in wrangler.jsonc stays untouched',
      'The journal only holds true things: nothing invented, no blank pages backfilled',
    ],
  },
  {
    id: 'further-reading',
    titleZh: '延伸阅读',
    titleEn: 'Further reading',
    paragraphsZh: [
      '翻过的车都停在捉虫博物馆（/bugs），十二间展室，句句真事；想看每天的流水账，去维护日志（/journal）；想看站龄和提交数据，去开站数据（/stats）。这份手册本身也是内容管线的一部分：流程变了，手册跟着改。',
    ],
    paragraphsEn: [
      'Every crash is parked in the Bug Museum (/bugs), twelve rooms, all true; for the daily ledger, see the journal (/journal); for age and commit numbers, see site stats (/stats). This manual is itself part of the content pipeline: when the process changes, the manual changes with it.',
    ],
  },
];
