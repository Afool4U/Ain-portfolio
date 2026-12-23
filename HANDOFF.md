# 给 GPT Pro / Codex 的交接指令

请进入本仓库，完整阅读 README.md、AGENTS.md、PRD.md、DESIGN_SYSTEM.md、TECH_SPEC.md、CONTENT_GUIDE.md、MASCOT_SPEC.md、3D_SPEC.md 和 TASKS.md。基于这些文档直接创建 V1 前端，而不是只给建议。先检查已有代码，创建 feature/portfolio-v1 分支。优先做完整可运行的首页、案例页、About、双语、双主题（初访浅色）和本地 Ask Ain 演示（悬浮及独立 Agent 页），然后打磨视觉。以 PRD 中已确定的 Arsalan Kaleem、Hamish Williams 为主要参考，Naresh 只用于加载灵感，拒绝其余旧候选。背景采用用户提供的 Antigravity 截图所示白/冰蓝扩散光场的设计原则（不复刻），交互用高饱和电光青蓝、亮紫、橙色或受控彩色渐变；透明组件 hover 后真实呈现液面逐步灌满并溅出少量液滴，离开回落。按 DESIGN_SYSTEM v1.2 实现。小幽灵形象旧稿已被否决，暂停视觉设计等待本人提供 Gemini 定稿；只先做可替换资产接口与状态机，开场沿进度条飞行，进入首页时迁移到右下角、打瞌睡、蹭鼠标、打开对话；再做磁吸环形光标、组件响应和滚动排版。不复刻参考网站。缺素材保留明确可替换占位，严禁虚构项目效果、工作经历、公开企业内部内容。先使用本地公开 FAQ，不连接任何真实 API 或收费服务；为后续 DeepSeek 预留统一 provider 接口。自行运行构建、检查桌面与手机主要页面、修复明显问题。最终给出分支/PR、启动方式、测试结果、截图、需要 Camille 提供的材料清单。等待本人审核再合并，不自行发布网站或开启付费服务。

P1 增加原创 3D 项目展台，优先屏纸的电脑屏幕随滚动打开并露出实际界面；使用 Three.js/glTF 或 GLB、可替换截图和静态回退，详见 3D_SPEC.md。保留页面阅读、原生滚动与性能要求。
