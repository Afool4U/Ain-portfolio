# Portfolio PRD v1.0

## 1. 产品定位
一个以案例证明能力的中英双语个人网站。目标访客：HR、产品/设计负责人、研发合作者。15 秒看懂身份与核心方向；2 分钟进入相关案例；深入浏览能找到决策依据、真实贡献及验证结果。非个人博客，不追求复杂互动超过内容可读性。

## 2. 信息架构
- 首页 /zh 与 /en：首页 Hero、三大 Selected Work、实验项目、关于我入口、问答入口。
- /[locale]/work/screenpaper：屏纸，AI 人机协同作业批改，竞赛设计项目。
- /[locale]/work/journey：智能座舱 AI 助手/HMI，自主概念设计，待完善。
- /[locale]/work/fitcheck：服装/消费决策 AI 产品概念，待完善。
- /[locale]/lab/zhihu：知乎探索卡，黑客松团队项目，GitHub 外链。
- /[locale]/lab/aigc：AIGC 影像创作，待补真实媒体。
- /[locale]/about：学历、行业实践、能力、职业方向；经审核才显示联系方式及简历。
- 问答面板全站可打开，不阻断阅读。

## 3. 核心体验
首页标题「张雪滢 · Camille」，简明定位为 AI Product & Experience Design；主按钮浏览作品，次按钮 About。三大项目用不同构图、真实内容图和明确状态，避免五张同质化卡片。案件详情：一句话问题→背景与角色→研究证据→关键决策/取舍→交互方案→验证与局限→下一步。允许分块内容、图、视频、图表、可交互 demo，不能制造假交互或虚假数据。

鼠标互动：Hero 的微弱光照随指针移动、卡片细微位移；支持触屏与键盘，减弱动态时完全关闭。深浅色切换记住选择；初访固定浅色而非跟随系统。语言切换保持当前对应页面、锚点尽量保留；文案完整双语，不只翻译菜单。

## 4. AI 问答 V1
名称 Ask Camille。显示“本地作品集问答演示，非实时 AI”。提供四个建议问题（擅长什么、屏纸做了什么、座舱经验、如何联系）；只引用公开内容，匹配不到答复不编造并引导查看作品。空白、输入过长、无匹配、关闭面板均有处理。禁止调用付费 API。

## 5. 验收
- 360/768/1440px 页面不溢出；所有导航、项目跳转、语言和主题一致；刷新不丢偏好。
- 三大项目都有独立页面；未完成项目显示诚实的进度状态，无死链接。
- 首屏无重型 3D 或视频自动下载；图片响应式、延迟加载、固定宽高。
- 键盘可操作，焦点明显，前景对比达 WCAG AA 目标；减少动态偏好可用。
- FAQ 至少四类有答案、未知问题回退；网络面板无模型调用；无凭据及内部资料。
- lint/typecheck/build 成功，记录测试结果；公开发布需本人复核。

## 6. 视觉与交互参考（待 Camille 筛选）
当前为候选参考，不代表最终视觉验收。用户明确喜欢 Yash 的交互趣味，但不喜欢其整体风格；视觉目标仍为银白科技感、高级简约、高质感、原创双主题，默认浅色。

| 参考 | 网站 | GitHub | 借鉴方向 |
|---|---|---|---|
| Yash | https://yashb.xyz/ | 未确认 | 用户指定的互动趣味参考；搜索工具未能直接读取站点，不复刻视觉 |
| React Bits Portfolio | https://rbp-portfolio.vercel.app/ | https://github.com/DavidHDev/rbp-portfolio | 黑白克制、流体 shader、磁吸交互、项目卡片、胶囊导航 |
| Hamish Williams | https://hamishw.com/ | https://github.com/HamishMW/portfolio | 设计师+开发者表达、项目叙事、原型与动效 |
| Arsalan Kaleem | https://arsalankaleem.github.io/portfolio/ | https://github.com/ArsalanKaleem/portfolio | 大字排版、项目叠层滚动、磁吸鼠标、双主题（站点直访尚未验证） |
| wwew.tech | https://wwew.tech/ | https://github.com/wwewtech/wwew.tech | 全息材质、光泽文字、流体鼠标、双语实现（站点直访尚未验证） |
| Naresh Khatri | https://nareshkhatri.dev/ | https://github.com/Naresh-Khatri/3d-portfolio | 可玩式技能展示、3D 键盘、细节彩蛋 |
| Aditya Sai | https://aditya-sai.vercel.app/ | https://github.com/Aditya-Sai-19/PERSONAL-PORTFOLIO | 玻璃导航与 AI 产品型科技氛围 |

仅提炼构图、动态层级、动效原理与交互结构；不照搬专有视觉、文案、模型、图片或品牌识别。候选来自 GitHub README 及站点公开信息，具体观感由 Camille 实际打开筛选。后续将确认的参考明确分为「整体风格」「交互」「案例展示」。建议做一个原创可玩性模块（例如光学玻璃物体受鼠标影响，或关于我中的可拖动技能组件），但仅作为增强，不阻挡阅读和移动端体验，不强制加载、不自动播放音频。WebGL 如采用应延迟加载并支持静态回退；首页允许精致交互，不堆砌动画。

### 补充：交互设计细节参考
- Rauno Freiberg — https://rauno.me/ ，GitHub 个人主页 https://github.com/raunofreiberg 。借鉴精细微交互、克制留白，以及对交互设计能力的呈现。
- Emil Kowalski — https://emilkowal.ski/ ，参考其 https://emilkowal.ski/ 的动效文章及 https://animations.dev/ 的交互思路；不强制增加动效。以上为设计工程师的公开网站，非完整源码模板。
