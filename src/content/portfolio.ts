export const locales = ["zh", "en"] as const;
export type Locale = (typeof locales)[number];
export type Route = { params: Promise<{ locale: Locale }> };
export const siteName = "张雪滢 · Camille";
export const tools = [
  "Figma",
  "Photoshop",
  "Illustrator",
  "Processing",
  "Codex",
  "Trae",
  "dsh",
] as const;

export const copy = {
  zh: {
    work: "作品",
    about: "关于",
    theme: "切换深浅色",
    skip: "跳至正文",
    menu: "菜单",
    intro: "我关注 AI 产品与交互体验。",
    view: "看作品",
    tools: "创作工具",
    unlock: "滑动或点击进入",
    brand: "ZHANG Xueying",
    firstProject: "向下浏览屏纸",
    back: "返回作品",
    full: "完整介绍",
    read: "查看作品",
    home: "回到首页",
    original: "屏纸 · 中文原作",
    education: "江南大学设计学硕士在读，本科主修服装设计。",
    focus:
      "我关心人们在做决定时需要什么信息，以及 AI 应该在什么时候把选择权交还给人。",
    practice:
      "在蔚来数字产品与全栈技术 GTM 实习期间，我参与了用户洞察、竞品研究和产品上市支持。",
    experience: "实习经历",
    topics: "关注方向",
    more: "相关作品",
    code: "查看项目代码",
    next: "下一个作品",
    lab: "创作实验",
    skipIntro: "跳过开场",
  },
  en: {
    work: "Work",
    about: "About",
    theme: "Toggle color theme",
    skip: "Skip to content",
    menu: "Menu",
    intro: "I focus on AI products and interaction experiences.",
    view: "View work",
    tools: "Tools",
    unlock: "Slide or click to enter",
    brand: "Camille Zhang",
    firstProject: "Scroll to ScreenPaper",
    back: "Back to work",
    full: "More about me",
    read: "View project",
    home: "Back to top",
    original: "ScreenPaper · Chinese original",
    education:
      "I’m a master’s student in design at Jiangnan University, with an undergraduate background in fashion design.",
    focus:
      "I’m interested in what information people need to make decisions and when AI should hand control back to them.",
    practice:
      "During my GTM internship in digital products and full-stack technology at NIO, I worked on user insights, competitive research and product launch support.",
    experience: "Experience",
    topics: "Interests",
    more: "Related work",
    code: "View source on GitHub",
    next: "Next project",
    lab: "Experiments",
    skipIntro: "Skip intro",
  },
};

type Entry = {
  title: string;
  category: string;
  summary: string;
  sections: [string, string][];
};
type Project = { slug: string; area: "work" | "lab"; url?: string } & Record<
  Locale,
  Entry
>;

export const projects: Project[] = [
  {
    slug: "screenpaper",
    area: "work",
    zh: {
      title: "屏纸",
      category: "竞赛项目 · 方案原型",
      summary: "让 AI 辅助批改纸质作业，把异常和难以判断的答案留给老师复核。",
      sections: [],
    },
    en: {
      title: "ScreenPaper",
      category: "Competition · Prototype",
      summary:
        "AI-assisted grading for paper assignments, with ambiguous answers and exceptions sent back to teachers for review.",
      sections: [],
    },
  },
  {
    slug: "journey",
    area: "work",
    zh: {
      title: "智能座舱",
      category: "自主概念 · 进行中",
      summary: "在驾驶过程中，智能助手什么时候该主动提醒，什么时候该保持安静？",
      sections: [
        [
          "Journey 的出发点",
          "我想从驾驶者的注意力出发，探索车内 AI 助手与中控界面如何配合。这是个人概念设计，与企业实习项目无关。",
        ],
        [
          "主动性的边界",
          "下一步会拆解具体驾驶场景，比较提示时机、交互流程和打断成本，再做可用性评估。方案尚未验证。",
        ],
      ],
    },
    en: {
      title: "AI cockpit",
      category: "Personal concept · In progress",
      summary:
        "When should an in-car assistant speak up, and when should it stay quiet?",
      sections: [
        [
          "The idea behind Journey",
          "I’m exploring how the assistant and the dashboard might work together while respecting the driver’s attention. This is a personal concept independent of my internship.",
        ],
        [
          "When to intervene",
          "My next step is to map driving scenarios, compare the timing and cost of interruptions, then test usability. The concept hasn’t been evaluated yet.",
        ],
      ],
    },
  },
  {
    slug: "fitcheck",
    area: "work",
    zh: {
      title: "FitCheck",
      category: "自主概念 · 进行中",
      summary: "从服装设计的视角，探索怎样帮消费者判断一件衣服是否适合自己。",
      sections: [
        [
          "从选衣开始",
          "同一件衣服，每个人判断「适合」的理由都不一样。我想了解消费者在挑选服装时最难做出判断的环节。",
        ],
        [
          "待研究的问题",
          "哪些信息能帮助人做选择？哪些偏好需要由本人决定？目前还在界定需求，具体功能与评估方法尚未确定。",
        ],
      ],
    },
    en: {
      title: "FitCheck",
      category: "Personal concept · In progress",
      summary:
        "Drawing on fashion design to explore how people decide whether a garment suits them.",
      sections: [
        [
          "Choosing what to wear",
          "People have different reasons for feeling a garment is right for them. I want to understand which decisions are hardest when shopping for clothes.",
        ],
        [
          "Open questions",
          "What information helps people choose? Which preferences should be left to the wearer? I’m still defining the need, features and evaluation criteria.",
        ],
      ],
    },
  },
  {
    slug: "zhihu",
    area: "lab",
    url: "https://github.com/afine907/zhihu-exploration-card",
    zh: {
      title: "知乎探索卡",
      category: "黑客松 · 团队项目",
      summary: "用一张可以分享的卡片，呈现内容探索的结果。",
      sections: [
        [
          "我的分工",
          "我参与了 AI 辅助内容生成、提示词调优和分享卡片设计。项目由团队共同完成。",
        ],
      ],
    },
    en: {
      title: "Zhihu Exploration Card",
      category: "Hackathon · Team project",
      summary: "Turning content discoveries into a shareable card.",
      sections: [
        [
          "My contribution",
          "I worked with the team on AI-assisted writing, prompt refinement and the design of the share cards.",
        ],
      ],
    },
  },
  {
    slug: "aigc",
    area: "lab",
    zh: {
      title: "AIGC 影像",
      category: "创作实验",
      summary: "探索生成式影像中，脚本、分镜与画面之间的关系。",
      sections: [
        [
          "创作记录",
          "关注文字如何转化为连续的镜头。影像与制作记录将在素材授权确认后公开。",
        ],
      ],
    },
    en: {
      title: "AI filmmaking",
      category: "Creative experiment",
      summary:
        "Exploring how scripts and storyboards translate into AI-generated moving images.",
      sections: [
        [
          "Process",
          "My focus is the transition from written ideas to a sequence of shots. Footage and process notes await clearance for publication.",
        ],
      ],
    },
  },
];
export function projectPath(locale: Locale, project: Project) {
  return `/${locale}/${project.area}/${project.slug}/`;
}
