# 张雪滢 · Camille | Portfolio

个人作品集网站，面向 AI 产品、体验设计、智能硬件及数字产品岗位。当前为第一阶段视觉预览，尚未发布。

## 本地预览

使用 Node.js 22.13+ 和 npm，在仓库根目录执行：

```sh
npm ci
npm run dev
```

访问 [中文首页](http://127.0.0.1:3000/zh/) 或 [英文首页](http://127.0.0.1:3000/en/)。根路径首次默认中文浅色，之后读取浏览器偏好。若出现文件监听上限错误，可用 `WATCHPACK_POLLING=1500 npm run dev`。

- 首访可点击、按 Enter 或向右拖动解锁，Esc 可跳过。同一标签页内不重复播放。减少动态时直接进入首页。
- 鼠标划过 Ain 时局部透出光场。点击中央点阵箭头直达首件作品。切到后台会暂停动效，系统开启减少动态效果时保留静态标题和箭头。用鼠标悬停按钮或 Tab 聚焦可查看液面效果。About me 直达个人介绍。
- 在 `src/content/portfolio.ts` 维护项目、状态和双语文案。未提供的媒体使用中性灰底。字体由本地 npm 依赖提供。
- 视觉确认后再接入技能键盘、三段 3D 交互、Lab 横向浏览、角色和本地问答。素材编辑与 ZIP 往返属于第三阶段。

## 屏纸原作预览

只允许作者导入自己确认可信的 HTML。文档可运行脚本、读写同源存储、访问父页面和下载文件。扩展名与大小检查不能验证内容安全。不要使用第三方 HTML，不要对外开放开发服务器。

```sh
npm run import:screenpaper -- "屏纸-261223.html"
```

支持非空、至多 64 MiB 的普通 HTML 文件。输入文件保持原样。每次导入都会在被 Git 忽略的 `private/` 下保留独立副本并更新当前版本。刷新 [屏纸详情](http://127.0.0.1:3000/zh/work/screenpaper/) 即可在独立文档中检查原排版与编辑功能。可再次导入原作导出的副本。不要把源文件放进 `public/` 或提交进 Git。

未导入时，详情保留返回入口与灰底。英文入口标明中文原作。`npm run build` 会检查并移除静态导出产生的空路由文件，确保原作地址返回 404。

## 检查与静态输出

```sh
npm run lint
npm run typecheck
npm run build
npx playwright install chromium
npm test
```

测试会单独启动回环地址上的开发服务器，使用端口 3100。静态站点位于 `out/`，按站点根路径生成。可用 `python3 -m http.server 8080 --bind 127.0.0.1 --directory out` 验证深层链接。不要直接双击 HTML 文件。

## 阅读顺序
- [AGENTS.md](AGENTS.md)：协作规则与开发指令
- [PRD.md](PRD.md)：产品范围与验收标准
- [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md)：视觉和交互规范
- [TECH_SPEC.md](TECH_SPEC.md)：技术结构与后续 AI 接入
- [CONTENT_GUIDE.md](CONTENT_GUIDE.md)：内容源、状态和发布边界
- [TASKS.md](TASKS.md)：开发任务及验收流程

V1 采用静态内容与本地问答演示，无付费模型调用；默认浅色，支持深色及中英切换。开发完成后由本人审核再部署公开站点。仓库公开不代表所有设计素材有公开授权。
