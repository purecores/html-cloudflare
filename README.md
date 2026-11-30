# 知识库

把仓库里的 HTML 知识库发布成一个静态站点：首页只列出每个知识库，点进去就是它自己的 `index.html`。没有阅读器外壳、没有检索索引，也没有需要维护的元数据。

当前收录：

- **电机知识库**（`motor-kb/`）：20 卷 + 总览，另附符号总表、代号总表与代号改动说明
- **BHS HQ 横切机**（`HQ-KB/`）：45 篇 + 总览
- **EPLAN 绘图知识库**（`EPLAN-KB/`）：22 篇 + 总览
- **RS 原纸架电气**（`RS-KB/`）：16 个专题页 + 总览，33 张真实图纸截图

## 本地运行

需要 Node.js 22.12 或更新版本。

```powershell
npm install
npm run dev
```

打开 `http://localhost:4173`。改动 `site/`、`kbs.json` 或任一知识库目录后会自动重新构建，刷新浏览器即可看到。

只生成静态文件：

```powershell
npm run build
```

产物在 `dist/`：首页、404、`assets/`，以及每个知识库完整的 HTML 文件与资源。

## 目录结构

```text
.
├─ site/                 站点外壳
│  ├─ index.html         首页模板（<!--kb:...--> 占位符由构建替换）
│  ├─ 404.html
│  ├─ _headers
│  └─ assets/           app.css、图标（ICO / PNG / maskable）
├─ scripts/
│  ├─ build.mjs          扫描 kbs.json，复制知识库，生成首页与 404
│  └─ serve.mjs          本地预览 + 自动重建
├─ motor-kb/             知识库 HTML 与资源
├─ HQ-KB/
├─ EPLAN-KB/
├─ RS-KB/                RS 原纸架电气，assets/drawings 为图纸截图
├─ design/               图标源文件 airjelly-color.png
├─ kbs.json              知识库清单
├─ worker.js             Worker 入口，只把请求转给静态资源
├─ wrangler.jsonc        Cloudflare Workers 配置
├─ dist/                 构建产物（不提交）
└─ node_modules/
```

## 添加一个知识库

1. 在仓库根目录新建一个文件夹，例如 `NEW-One/`，把 HTML 页面放进去。建议有一个 `index.html` 作为总览，其他页面用 `01-`、`02-` 前缀排序。页面之间的相对链接原样保留，图片等资源放在页面旁边或子目录里即可。

2. 在 `kbs.json` 的 `kbs` 数组里加一项，最少只需要两行：

   ```json
   {
     "source": "NEW-One",
     "title": "新知识库"
   }
   ```

3. 运行 `npm run dev` 或 `npm run build` 检查。

可选的字段：

| 字段 | 作用 |
| --- | --- |
| `slug` | 网址里的目录名，只能用小写字母、数字和连字符。不填时由 `title` 生成。 |
| `subtitle` | 标题下方的短说明。不填时取页面 `<meta name="description">`。 |
| `description` | 首页卡片上的一段简介。不填时取页面 `<meta name="description">`。 |
| `topics` | 首页显示的关键词，最多 5 个。不填时取页面里的 `<h2>`。 |
| `unit` | 计数单位，如“卷 / 篇 / 章”，默认“篇”。 |
| `order` | 首页排序，数字越小越靠前。 |
| `status` | 填 `"planned"` 显示一张“筹备中”的卡片，目录可以暂时不存在。 |

`kbs.json` 顶部的 `site.title`、`site.description`、`site.repo` 控制站点名称、简介和 GitHub 链接。

### 主页数和更新时间

主页数不填，构建时数知识库根目录下的 HTML 文件（`index.html` 不算）。更新时间取该目录最后一次 Git 提交日期；没有提交记录时退回到文件修改时间。

### 筹备中的知识库

```json
{ "source": "NEXT-One", "title": "下一套知识库", "status": "planned" }
```

卡片会显示“筹备中”，不生成链接。目录建好后删掉 `status` 即可。

## 更新知识库内容

这些知识页由 `answer-me-with-html` 技能从 Markdown 源稿生成。源稿留在知识库目录里，但不随站点发布：

- `motor-kb/src/`：24 份 Markdown，`index.md`、`01-math-em.md` … `20-reference.md`，以及 `symbols.md`、`codes.md`、`codes-changes.md`
- `HQ-KB/drafts/`：46 份 Markdown，`00-index.md` 对应 `index.html`
- `EPLAN-KB/drafts/`：28 份 Markdown，`index.md` 对应 `index.html`
- `RS-KB/src/`：17 份 Markdown，`index.md` 对应 `index.html`；`build-all.py` 可一次重渲染全部页面，`check-src.py` 检查跨页链接与图片

更新一页的流程：

1. 改对应的 Markdown 源稿。
2. 用 `answer-me-with-html` 技能重新生成该页，用 `-o` 直接写到知识库目录，文件名与源稿同名：

   ```text
   am render HQ-KB/drafts/01-hq-overview.md -o HQ-KB/01-hq-overview.html
   ```

   `HQ-KB/drafts/00-index.md` 对应 `HQ-KB/index.html`。在 Claude Code 里也可以直接说“用 answer-me-with-html 重新生成 HQ-KB/drafts/01-hq-overview.md，输出到 HQ-KB/01-hq-overview.html”。

3. 运行 `npm run build`。

也可以跳过源稿，直接把重新生成的 HTML 覆盖到知识库目录里的同名文件。构建不读 Markdown，没有索引或元数据需要同步，首页的篇数、简介和更新时间都会重新读取。

构建只发布 HTML 和旁边的资源。以下内容不会复制到 `dist/`：

- `src/`、`drafts/`、`node_modules/`、`.git/`
- 名字以下划线开头或包含 `backup` 的目录

`training/` 里的 PDF、CSV、Markdown 等下载资料会原样发布。

## 部署到 Cloudflare

推荐用 Workers Builds 连接 GitHub 仓库，之后每次推送都会自动构建发布。

这个 Worker 已经连接了 `purecores/html-cloudflare`，生产分支 `main`。连接信息记在这里：

- **Build command**：`npm ci --include=dev && npm run build`
- **Deploy command**：`npx wrangler deploy`
- **Root directory**：`/`
- Worker 名称必须和 `wrangler.jsonc` 里的 `name` 一致：`html-cloudflare`

重新连接或换仓库时：打开该 Worker 的 **设置 → 构建 → Git 存储库 → 连接**，选仓库、分支并填上表里的命令。连接后推送任意提交到 `main` 就会触发构建；**部署** 标签里能看到每次构建的来源和状态。

> Workers Builds 只给带脚本的 Worker 提供 Git 触发器。本站是静态资源，`worker.js` 只把所有请求转给 `env.ASSETS`，作用就是让 Worker 具备脚本入口，不能删。

如果控制台提示「此项目已与您的 Git 帐户断开连接」或「提取 GitHub 用户或组织详细信息时出错」，说明 Cloudflare 的 GitHub App 授权失效了。到 GitHub 的 **Settings → Applications → Installed GitHub Apps → Cloudflare Workers and Pages → Configure** 确认它仍然安装、且包含本仓库，然后回到控制台重新连接。这个页面可能需要重新输入 GitHub 密码。

不想用 Git 构建时，也可以在本机直接部署：

```powershell
npx wrangler login
npm run deploy
```

## 实现说明

- **构建**：`scripts/build.mjs` 读 `kbs.json`，扫描每个知识库（主页数、标题、简介、关键词、更新时间），用 `site/index.html` 的占位符生成首页，再把 `site/` 和知识库目录复制到 `dist/`。
- **页面原样发布**：知识库 HTML 不做改写，各自的样式、脚本和 CSP 保持原样。首页与知识库之间是普通链接，没有 iframe。
- **图标**：源文件是 `design/airjelly-color.png`（640×640，透明背景）。`site/assets/` 里放好 favicon.ico、32px、192px、512px、Apple touch icon 和 maskable 版本；换图标时替换这些 PNG，或按同样尺寸从新源图导出。
- **安全头**：`site/_headers` 设置 `X-Content-Type-Options: nosniff`、`X-Frame-Options: SAMEORIGIN` 等响应头。
- **本地服务**：`scripts/serve.mjs` 是一个小的静态服务器，遇到 PDF/CSV 等下载文件会带上正确的 MIME 和 `Content-Disposition`。

## 常用命令

```powershell
npm run dev      # 本地预览，修改后自动构建
npm run build    # 生成 dist/
npm run deploy   # 构建并部署到 Cloudflare
```
