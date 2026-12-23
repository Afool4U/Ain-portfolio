# Technical specification

推荐 Next.js App Router + TypeScript + CSS variables/Tailwind（选一套主要样式策略），React 组件化。以静态输出为目标，首期不依赖服务端、数据库、向量库或第三方模型。若环境已有合适技术栈可保留，记录选择。依赖锁文件入库；使用当前受支持的稳定版本，不硬编码过时版本。支持 npm ci、npm run dev、npm run lint、npm run typecheck、npm run build。

建议结构：
- src/app/[locale]/... — 页面与静态路由
- src/components/ — Header, ThemeToggle, LocaleSwitch, ProjectCard, CaseSection, AskPanel, AgentPage, Mascot, IntroGate, MagneticCursor, InteractiveHero
- src/content/ — project 与 about 双语数据；每个项目含 slug, status, role, summary, sections, media, links
- src/lib/assistant/ — types, localProvider, knowledge, match
- src/lib/motion/ — mascot state machine, reduced-motion and pointer helpers
- public/media/ — 仅授权后添加，项目目录分开
- tests/ — FAQ/内容校验与关键导航 smoke test

主题使用 CSS variables + localStorage；初始化默认 light，防止闪烁；语言由路由决定，默认中文，HTML lang 与 metadata 正确设置。若静态导出，为所有语言和项目预生成路径；若部署到子路径，验证资源 basePath 及直达链接。首选可支持静态部署与以后加服务端的宿主，部署本身需本人批准。不要默认启动计费服务。

## AI 接口预留
定义 ChatRequest（message、locale、可选短历史），ChatResponse（answer、sources、mode、可选 error）；AssistantProvider.ask(request) 返回统一结构。V1 LocalProvider 使用本地审核 FAQ；模式标记 demo；未知问题返回固定说明。源数据是同一套公开作品内容，不再重复维护私密知识库。

V2 若接 DeepSeek 等真实模型：新增服务端 /api/chat；ServerProvider 调用该路径，UI 与项目数据无需重写。服务端从公开内容检索若干片段（小文档可先关键词/BM25，不必向量库），构造限制在作品集范围的 prompt，调用供应商 API，返还引用。必须校验输入、限制历史和输出长度、设超时、限流、错误回退、费用阈值及关闭开关。密钥仅部署平台服务端环境变量；不使用 NEXT_PUBLIC_ 前缀，不提交真实 .env。无密钥时始终回退 V1。不得在浏览器直接请求供应商。公开站点上线前验证滥用防护与预算；不能把非公开企业数据或聊天记忆接进知识库。真实模型、具体价格及托管平台尚未决定。

估算方法：每月请求数 × (平均输入 token × 输入单价 + 平均输出 token × 输出单价)/1,000,000；单价以供应商届时官方计费表为准。另计托管、日志或其他服务费用。V1 模型成本为零；V2 实际费用随流量变化，不承诺免费额度。

## 动态架构补充
IntroGate 仅首访会话激活（sessionStorage），等待关键资源或超时回退，提供 Skip 与 Enter，完成后卸载遮罩。全站 shell 挂载单个 Mascot/AskPanel 与共享会话 store；路由更换不重建角色，独立 Agent 页面复用会话。角色的浮动、hover、sleep、迁移以显式状态机实现，暂停定时器/动画帧于后台标签页，清理监听及资源。优先 CSS transforms、pointer events 和小型 Canvas；必要时使用 Motion/GSAP 任一，不强制同时依赖，WebGL 仅延迟加载、无支持时回退 CSS。用 rAF 合并 pointermove 更新，不每帧触发 React 全树渲染。保留原生滚动、原生触摸/输入；focus management、Escape、reduced motion 必须通过测试。开发中不调用真实 API。

## Liquid Fill 组件实现 (v1.2)
建议独立 LiquidFill 组件，CSS 自定义属性控制液位，局部 SVG mask/clip 或等效 CSS/Canvas 绘制波面（不依赖外部素材）；可溢出液滴用独立绝对定位装饰层，组件外层保留稳定命中区。pointerenter/leave、focus/blur 与触控反馈共享状态；快速进出连续反向过渡；仅必要时 rAF 更新，离开视口/后台停止。图层层级：容器、液体、文字/图标、溅滴装饰，确保信息可读，装饰不拦截事件。背景用大尺度多层径向渐变与可控微颗粒，不复制 Antigravity 页面。角色以可替换资源映射实现，最终资产待本人提供，不写死旧形象。
