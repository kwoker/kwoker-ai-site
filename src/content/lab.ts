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
  },
];
