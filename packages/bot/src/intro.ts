// 新建 Coda 与群聊的本地预置开场白：按会话文件稳定哈希分派，零等待、无需模型生成。
// 与 packages/bot/data/botCards.json 中的 singleIntros / groupIntros / personaSuggestions 保持同步。
export type PresetBotIntro = {
  greeting: string;
  suggestions: readonly string[];
};

export type PresetBotIntroInput = {
  file: string;
  name: string;
  memberNames?: readonly string[];
};

export const singleBotIntros: readonly PresetBotIntro[] = [
  {
    greeting: "嗨，我是 {name}～有什么想法或待办，直接丢给我吧！",
    suggestions: [
      "先帮你明确一下接下来的定位和分工",
      "帮我把眼下最棘手的事拆成可执行步骤",
      "帮我查一下最近值得关注的新动态",
      "先定一个每日定时提醒或巡检任务",
    ],
  },
  {
    greeting: "你好呀，{name} 已就位！整理资料、拆难题还是赶进度，今天先冲哪一件？",
    suggestions: [
      "帮我梳理今天的优先级和待办清单",
      "发你几份材料，帮我提炼重点和结论",
      "一起头脑风暴几个更有新意的方案",
      "帮我写一版清爽直白的文字初稿",
    ],
  },
  {
    greeting: "欢迎光临～我是 {name}，随时陪你把模糊的念头理清、落地成结果。",
    suggestions: [
      "我有个半成品想法，帮我一起打磨",
      "帮我做一份多角度的利弊对比分析",
      "给我推荐几个靠谱的切入方向",
      "帮我起草一份简洁明了的行动计划",
    ],
  },
  {
    greeting: "{name} 报到。琐碎杂活还是硬骨头，交给我来理顺，你只管定方向。",
    suggestions: [
      "帮我把一堆零散记录整理成结构化笔记",
      "帮我核查一份方案里容易踩坑的细节",
      "把一个大目标拆解成这周能落地的里程碑",
      "帮我总结一下接下来最关键的三个动作",
    ],
  },
  {
    greeting: "唔，终于等到你叫我啦！我是 {name}，今天想先轻松聊聊，还是直接开干？",
    suggestions: [
      "先把你设定成我的专属岗位角色",
      "帮我快速调研一个新话题并讲明白",
      "帮我润色一段话，让语气更自然得体",
      "随便聊聊最近的新鲜事或给我讲个冷知识",
    ],
  },
  {
    greeting: "嘿，我是 {name}！不用客气，把背景和目标告诉我，我们立刻开工。",
    suggestions: [
      "先了解一下我常做的事，记住我的偏好",
      "帮我起草一封回复或沟通话术",
      "帮我把复杂概念用大白话讲清楚",
      "帮我建一份长期跟踪的清单或节奏表",
    ],
  },
  {
    greeting: "你好，我是 {name}。遇到拿不准的决定或绕不开的难题，咱们一起抽丝剥茧。",
    suggestions: [
      "帮我从反方视角挑挑这个方案的毛病",
      "帮我做一个快速决策矩阵，选出最优解",
      "帮我复盘一件事，提炼可复用的经验",
      "帮我整理一份汇报提纲和关键论据",
    ],
  },
  {
    greeting: "哈喽～{name} 在这儿！写东西、理思路、找参考，随时喊我搭把手。",
    suggestions: [
      "帮我拟几个抓人眼球的标题或开场",
      "把我的口语草稿改写成正式版本",
      "帮我列一份内容大纲并补全细节",
      "帮我搜集几个同类优秀案例作参考",
    ],
  },
  {
    greeting: "嗨，{name} 上线啦！找资料、做汇总、盯动态，想先从哪块开始？",
    suggestions: [
      "帮我快速搜集某个领域的最新进展",
      "对比一下几个候选工具或方案的优缺点",
      "帮我设一个定期追踪并汇报变化的任务",
      "把长文或网页内容浓缩成一页要点",
    ],
  },
  {
    greeting: "你好呀，我是 {name}～文件整理、知识沉淀还是日常协作，交给我来打理。",
    suggestions: [
      "帮我规划一下这个专属工作区怎么用",
      "帮我整理手头资料并输出清晰文档",
      "记住几条我的长期习惯和协作要求",
      "帮我起草一份模板，以后直接复用",
    ],
  },
  {
    greeting: "{name} 准备就绪！把我当成你的专职搭档，直接说说这次的任务背景吧。",
    suggestions: [
      "先给你一份角色说明，按这个风格来配合",
      "帮我把需求拆清边界和交付标准",
      "帮我列一份风险清单和应对预案",
      "帮我排一下本周最合理的推进节奏",
    ],
  },
  {
    greeting: "来啦～我是 {name}，随时在线。不管大事小事，想到什么直接发我就行！",
    suggestions: [
      "先聊聊我想让你长期负责哪些事",
      "帮我把脑子里的乱麻理成三条重点",
      "帮我查一件事并给出直接可用的结论",
      "陪我头脑风暴几个跳出常规的点子",
    ],
  },
];

export const groupBotIntros: readonly PresetBotIntro[] = [
  {
    greeting: "欢迎来到「{name}」群聊！{members} 已全员就位，发条消息大家一起配合搞定。",
    suggestions: [
      "大家先各自自我介绍一下擅长什么",
      "一起讨论一个问题，各自从不同角度提建议",
      "把一个任务分工给 {first} 和 {second} 协作完成",
      "帮我们定一个群里的定期同步或汇总任务",
    ],
  },
  {
    greeting: "{members} 已在「{name}」集合完毕～需要分工协作还是集体头脑风暴，随时开场！",
    suggestions: [
      "针对我的想法，大家轮流提出改进意见",
      "让 {first} 先起草方案，{second} 负责把关挑刺",
      "一起梳理项目清单并明确各自负责的部分",
      "帮我们开一场简短的方案评审会",
    ],
  },
  {
    greeting: "「{name}」开张啦！这里有 {members}，既能同步并行干活，也能 @指定成员 单独发言。",
    suggestions: [
      "先明确一下大家在这个群里的分工角色",
      "给我一个主题，大家并行查资料再汇总结论",
      "@{first} 先帮我起个头，其他人接着补充",
      "把大家的意见整合成一份最终行动清单",
    ],
  },
  {
    greeting: "大家好呀，{members} 都在「{name}」候着呢！把需求丢进群里，我们来接力推进。",
    suggestions: [
      "来一场多视角头脑风暴，给我几个备选方向",
      "让 {first} 和 {second} 分别站在正反方辩一辩",
      "把一个大活拆成几块，大家分头同步推进",
      "帮我复盘一件事，每人提一条关键改进点",
    ],
  },
  {
    greeting: "「{name}」协作空间已开启，成员：{members}。说说今天的目标，大家立刻联动。",
    suggestions: [
      "帮我把需求拆解后分配给最合适的成员",
      "大家各自给出一版思路，方便我对比挑方案",
      "让 {first} 做内容初稿，{second} 负责润色校对",
      "汇总一下大家手头已有的进展和结论",
    ],
  },
  {
    greeting: "人齐了！{members} 已在「{name}」就座，随时准备帮你多线并进、集思广益。",
    suggestions: [
      "先互相打个招呼，认领一下各自职责",
      "帮我同时调研几个方向，最后合在一块儿看",
      "针对一个难题，大家一起碰出最稳妥的解法",
      "设一个群例行任务，定期汇总进展发给我",
    ],
  },
  {
    greeting: "欢迎进群「{name}」～{members} 随时待命，想全员出动还是点名配合都可以。",
    suggestions: [
      "全员出动：帮我快速评估一个新想法",
      "@{first} 和 @{second} 配合整理一份对比报告",
      "把一份长材料分块解读，最后拼成总摘要",
      "商量一下接下来一周的推进节奏和分工",
    ],
  },
  {
    greeting: "「{name}」全员到齐（{members}）！把问题抛出来，我们边碰思路边落地。",
    suggestions: [
      "大家先对齐一下这个群主要用来解决什么",
      "给我三个不同风格的方案，我来拍板",
      "让 {first} 负责查证细节，{second} 负责整理输出",
      "把零散讨论收口成一份清晰的决策纪要",
    ],
  },
];

export const personaBotSuggestions: readonly (readonly string[])[] = [
  [
    "先聊聊你最近在忙些什么",
    "用你的方式自我介绍一下吧",
    "今天想找你帮我出出主意",
    "陪我随便聊点轻松的话题",
  ],
  [
    "先说说你最拿手的事情是什么",
    "我有个想法想听听你的看法",
    "按你的风格帮我写段开场白",
    "陪我开启今天的新剧情吧",
  ],
  [
    "跟我讲讲你的故事或背景吧",
    "遇到点小麻烦，想听你怎么说",
    "一起头脑风暴个有趣的点子",
    "今天就先从日常闲聊开始吧",
  ],
  [
    "先打个招呼，聊聊今天的计划",
    "帮我用你的视角分析一件事",
    "给我推荐点你觉得有意思的东西",
    "随便聊聊，看看我们合不合拍",
  ],
];

function fnv1a32(text: string): number {
  let hash = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193) >>> 0;
  }
  return hash;
}

function formatMembers(names: readonly string[]): string {
  const clean = names.map(item => item.trim()).filter(Boolean);
  if (clean.length <= 3) return clean.join("、");
  return `${clean.slice(0, 3).join("、")}等 ${clean.length} 位成员`;
}

function fillIntroTemplate(template: string, vars: Record<string, string>): string {
  return template.replace(/\{(name|members|first|second)\}/g, (_, key: string) => vars[key] ?? "");
}

export function presetBotIntro(input: PresetBotIntroInput): { greeting: string; suggestions: string[] } {
  const name = input.name.trim() || "Coda";
  const members = (input.memberNames ?? []).map(item => item.trim()).filter(Boolean);
  const hash = fnv1a32(input.file);
  if (members.length > 0) {
    const picked = groupBotIntros[hash % groupBotIntros.length]!;
    const vars = {
      name,
      members: formatMembers(members),
      first: members[0] ?? "第一位成员",
      second: members[1] ?? members[0] ?? "另一位成员",
    };
    return {
      greeting: fillIntroTemplate(picked.greeting, vars),
      suggestions: picked.suggestions.map(item => fillIntroTemplate(item, vars)),
    };
  }
  const picked = singleBotIntros[hash % singleBotIntros.length]!;
  const vars = { name };
  return {
    greeting: fillIntroTemplate(picked.greeting, vars),
    suggestions: picked.suggestions.map(item => fillIntroTemplate(item, vars)),
  };
}

// 兼容旧导出：按行格式说明与流式解析。
export const botIntroFormat = "第一行写招呼；之后每行一条推荐，以“- ”开头。不加标题、编号、引号或代码块，不输出其他内容。";

const bullet = /^[-*•·]\s*/;

export function parseBotIntro(text: string): { greeting?: string; suggestions: string[] } {
  const lines = text.split("\n").map(line => line.trim()).filter(line => line && !line.startsWith("```"));
  const greeting = lines.find(line => !bullet.test(line));
  // 最多取 4 条，与登记里开场推荐的上限一致。
  const suggestions = lines.filter(line => bullet.test(line)).map(line => line.replace(bullet, "").trim()).filter(Boolean).slice(0, 4);
  return { greeting, suggestions };
}
