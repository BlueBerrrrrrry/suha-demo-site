# 西南人文艺术大学官网首页（概念演示）

> 本页面为**虚构学校**的**概念演示网站**，不代表任何真实高校官方网站。
> 仅借鉴公开高校官网的布局逻辑与信息节奏，全部文字/数据/视觉为原创或占位内容，
> 不包含任何目标网站的受版权保护素材。

## 启动

```bash
# 方式1：npm（推荐，需 Node.js，仅监听 127.0.0.1:4176）
npm start

# 方式2：Python
python -m http.server 4176

# 方式3：直接双击 index.html 打开
```

访问 `http://127.0.0.1:4176/`。

## 共享访问（局域网 / 公网）

服务器默认监听 `0.0.0.0`（同局域网设备可直接访问）：

- **局域网**：`http://<本机IP>:4176/`（例如 `http://192.168.31.136:4176/`，启动时会打印）。
  如无法访问：Windows 防火墙放行 4176（管理员 PowerShell）：
  `netsh advfirewall firewall add rule name="UniversitySite4176" dir=in action=allow protocol=TCP localport=4176`
- **仅本机**：`LDT_HOST=127.0.0.1 npm start`（PowerShell：`$env:LDT_HOST='127.0.0.1'; npm start`）
- **公网（临时）**：内网穿透任选其一（需联网下载工具）：
  - `winget install cloudflared` 后：`cloudflared tunnel --url http://127.0.0.1:4176`（生成 *.trycloudflare.com 一次性地址）
  - 或 ngrok：`ngrok http 4176`（需注册 token）
- **公网（长期）**：静态托管到 GitHub Pages / Netlify Drop / Vercel（上传 index.html/css/js 即可，无需后端）。

## 内容与文件

```
index.html          页面结构（信息栏/导航/Hero/入口/新闻/特色/学院/文化/CTA/页脚）
css/style.css       高校官网视觉（深红/墨黑/米白/金色/青绿；响应式 1024/768 断点）
js/data.js          全部数据：快速入口/指标/学院/新闻/通知/文化专题/Hero轮播文案
js/app.js           渲染与交互：吸顶导航/汉堡菜单/标签切换/搜索面板/返回顶部/轮播
scripts/serve.js    零依赖本地静态服务器
README.md
```

编辑内容只改 `js/data.js`，无需动结构。

## 交互清单

- 顶部导航吸顶（滚动加深背景）；
- 手机端汉堡菜单（<768px，768 以下隐藏横向导航）；
- Hero 三帧轮播（6s 循环）+ 深红渐变 + SVG 抽象山形 + 光晕（纯 CSS/SVG 原创）；
- CTA 锚点滚动（了解学校 → #about；查看招生 → #admissions）；
- 新闻/通知双标签切换（5+5 条演示内容）；
- 快速入口 8 卡 + 学院 6 卡 + 文化横向滚动卡（滚动吸附）；
- 搜索面板（本地 overlay，Enter 显示演示提示）；
- 返回顶部按钮（滚动 600px 后出现）；
- 键盘可访问性：跳转链接、:focus-visible 焦点环、按钮/链接语义、aria-label。

## 原创边界说明

- 学校名、院系名、新闻、通知、地址、电话、邮箱、指标数据：**全部虚构/演示**（页面与 README 均已标注）；
- 视觉：CSS 渐变 + SVG 山形 + 色块卡片，无任何外部图片；无下载、无复制目标站点资源；
- 未使用任何目标网站的 HTML/CSS/JS/Logo/文案。

## 已知限制

- 知识点页面均为锚点/占位（#education/#research/#international 为隐藏演示锚点）；
- 搜索为演示提示，无真实索引；
- 招生信息为演示文案，不构成任何真实承诺。

## 后续可扩展

- 内页（学校概况/院系/招生专题/新闻详情）；
- 数据源改为 JSON 文件或 CMS；
- 更多校区/历史沿革时间线、视频主视觉、接入真实招生数据（需真实校方授权）。
