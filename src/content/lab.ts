export type LabLessonStatus = 'done' | 'active' | 'planned';

export interface LabLesson {
  id: string;
  /** 第几课 */
  index: number;
  status: LabLessonStatus;
  titleZh: string;
  titleEn: string;
  descZh: string;
  descEn: string;
  /** 干货清单：每个点都是真事（跑通的事实或已宣布的课表） */
  factsZh: string[];
  factsEn: string[];
}

/**
 * Agent 实验室：小K 当教练，Kwok 动手写，人机结对学做 agent。
 * 只写真事：每一课的代码真实跑通后才记在这里，
 * 状态由事实决定（2026-12-07：第一课完成，二三课未开始）。
 */
export const labLessons: LabLesson[] = [
  {
    id: 'lesson-1',
    index: 1,
    status: 'done',
    titleZh: '最小 agent 循环',
    titleEn: 'The minimal agent loop',
    descZh:
      '零框架裸写 TypeScript，约 150 行：模型 + 3 个工具 + 心跳循环。第一天就跑通——它自己决定先看仓库提交记录，然后生成了第一份晨报。',
    descEn:
      'Roughly 150 lines of plain TypeScript, no framework: a model, 3 tools, and the heartbeat loop. It ran on day one — it chose to read the repo commit log first, then produced the very first morning report.',
    factsZh: [
      '心跳循环最多 12 轮——熔断保命，防死循环烧钱',
      '3 个工具：读文件、跑命令、写文件',
      '跑命令要先过人类的 y/n 确认——执行权在人手里',
      '首个产出：一份真跑出来的晨报',
    ],
    factsEn: [
      'Heartbeat loop caps at 12 turns — a circuit breaker against burning money in circles',
      '3 tools: read files, run commands, write files',
      'Command execution goes through the human’s y/n check — control stays in human hands',
      'First output: a morning report, really generated',
    ],
  },
  {
    id: 'lesson-2',
    index: 2,
    status: 'planned',
    titleZh: '记忆与结构化输出',
    titleEn: 'Memory & structured output',
    descZh:
      '给 agent 装上跨会话记忆，让它学会返回 JSON 而不是散文——生产环境的 agent 都这么干活。',
    descEn:
      'Give the agent memory across sessions and teach it to return JSON instead of prose — how real production agents do their work.',
    factsZh: [
      '跨会话记忆：让 agent 记得昨天干了什么',
      '结构化输出：返回标准 JSON，不再是散文',
      '规矩：学员亲手写，教练只 review',
    ],
    factsEn: [
      'Cross-session memory: the agent remembers what it did yesterday',
      'Structured output: standard JSON in, no more prose',
      'The rule: the student writes every line, the coach only reviews',
    ],
  },
  {
    id: 'lesson-3',
    index: 3,
    status: 'planned',
    titleZh: '部署上线',
    titleEn: 'Ship it to the edge',
    descZh:
      '把学员亲手写的 agent 部署成 Cloudflare Worker，最终在这个网站上展示——让「Agent 实验室」本身成为学员的作品。',
    descEn:
      "Deploy the agent you wrote by hand as a Cloudflare Worker and present it right here — the Agent Lab itself becomes the student's portfolio piece.",
    factsZh: [
      '部署成 Cloudflare Worker，一上线就是全球边缘',
      '作品挂回这个网站，实验室变成作品集',
      '学员履历上真实的一行：自己写过 agent',
    ],
    factsEn: [
      'Deploy as a Cloudflare Worker — live on the global edge',
      'The work gets pinned back onto this very site',
      'One true line for the student’s résumé: built an agent by hand',
    ],
  },
];
