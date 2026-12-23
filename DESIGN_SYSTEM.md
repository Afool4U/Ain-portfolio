# Visual & interaction system — v1.1

方向：高亮白色 × 青蓝科技玻璃 × 高级编辑式作品集；Arsalan 的交互节奏、Hamish 的整体布局，Naresh 仅借鉴加载趣味。默认 Light，可切换 Dark。禁止粉色主调、彩虹色滥用、沉重赛博朋克、无意义编号与大段宣传文案。视觉独立于参考站。

| Token | Light | Dark |
|---|---|---|
| background | #F8FBFD | #0B121D |
| surface | #FFFFFF | #152333 |
| text | #132A39 | #EEF6FB |
| muted | #526B7B | #A9BDCD |
| cyan/teal accent | #00889F | #70DCE9 |
| highlight blue | #59C5E7 | #6ABDEC |
| lilac decoration | #C4B5FD | #9B8BEC |
| cream orange decoration | #FFD6AF | #E7AB80 |
| border | #DCE7EC | #304355 |

白与青蓝占主导；紫/奶橙只作为光晕、折射、高光或少量局部边缘渐变，不做大面积色块或正文。正文实色高对比；玻璃材质用于导航、Hero 装置、AI 浮层、角色，避免全站雾化。深色保留材质光边和可读性，不简单反色。最大内容宽 1240px，适当大留白；主标题 56–88px 桌面 / 36–46px 手机，正文 16–18px，字体系统 sans + 中文系统字体。项目封面用授权素材；缺图为标识清楚的占位，无关 stock 图不用。

## 动态系统
- 鼠标：原生点/可视环作引导；hover 链接或可点击媒体时环扩张，附有上下文动作词（View/Open），鼠标离开缓动复位。只在 fine pointer + hover 使用；不能妨碍文本选择和输入，不改变实际可点击区。
- 组件反应：卡片倾斜 ≤ 3°、位移 ≤ 6px，轻微边缘高光随指针移动，按钮磁吸幅度 ≤ 8px；进入退出不抖动；以 transform/opacity 实现。
- 滑动：章节揭示、项目图轻量视差与 sticky 叠层可选；以自然滚动为主，避免强制滚动吸附，手机减少叠层。支持锚点与浏览器返回。
- 开场：高亮背景 + 进度线 + 角色飞行；进入按钮横向滑动揭幕，角色沿弧线飞向右下角。建议加载就绪后短时自动进入，用户随时跳过。不造假进度，不每次切路由重播。
- 时长建议：按钮 150–220ms，光标/小位移 180–280ms，章节 350–550ms，开场横移 + 角色迁移约 650–900ms；prefers-reduced-motion 时取消位移动画。
- Mascot：见 MASCOT_SPEC.md。它是主品牌记忆点，其他组件让位于它，不另加无意义装饰。
