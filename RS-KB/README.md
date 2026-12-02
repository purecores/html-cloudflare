# RS 原纸架电气知识库

面向**刚接手 RS 原纸架日常订单处理与 EPLAN 图纸更改**的电气工程专业应届毕业生。

打开 [`index.html`](index.html) 开始阅读。

## 结构

- `index.html` — 知识库首页：按处境导航、30/90 天路线、12 个必记数字
- `01`~`21` 共 21 个专题页（HTML，单文件，图纸截图已内嵌，可离线打开）
- `src/` — 每页的 Markdown 源稿；改内容改这里，再重新渲染
- `assets/drawings/` — 33 张真实图纸页截图（150 dpi）+ 3 张 Checklist 配置器实拍
- `BUILD-SPEC.md` — 编写规范、共享事实卡（含 2026-12 修订）、图片与链接路径约定
- `CHANGELOG.md` — 2026-12 优化记录：新增页、P0 修正、数据快照与证据报告索引
- `build-all.py` — 一次渲染全部页面并输出统计
- `check-src.py` — 检查源稿中的跨页链接与图片是否存在

## 页面清单

| 页 | 主题 |
|---|---|
| 01 | 原纸架总览与瓦线定位 |
| 02 | 术语与中英对照（含订单/释放术语） |
| 03 | 机型配置与功能矩阵 |
| 04 | 电气系统总览 |
| 05 | 图纸体系与报表解读 |
| 06 | 原理图逐页精读（31 张真实图纸页） |
| 07 | IO 点表完全解读 |
| 08 | 传感器执行器与液压控制 |
| 09 | DEX 接口与互联电缆 |
| 10 | 安全回路与 STO |
| 11 | 订单处理全流程 |
| 12 | 母版选择与改图 SOP |
| 13 | BOM 核对与料号陷阱 |
| 14 | 项目案例库 |
| 15 | 常见错误与现场排故（79 个勘误 ID） |
| 16 | 速查卡与学习路径 |
| 17 | **SV 与订单配置解码（新增）** |
| 18 | **Checklist 实读与五单对账（新增）** |
| 19 | **VC 变体矩阵与母版选择（新增）** |
| 20 | **SV 到 EPLAN 改图矩阵（新增）** |
| 21 | **ILC 释放 BOM 与交付验收（新增）** |

合计约 33.7 万 Markdown 字符、22 个 HTML、约 360 张表格、36 张图片。

## 数据快照

- PDF：175 份 EPLAN P8 2025 图纸，35 个订单，29,023 页；单台 95~218 页。
- 配置表：`RS-X configuration list (version 5).xlsx`，`Configuration` 826 行×31 列，825 个数据行、674 个机器行、148 个订单；RS1~RS5 651 行、146 个订单。
- BOM：10 份 SAP BOM；文件 1=Item 000801，文件 2=Item 002201。
- Checklist：5 个订单、25 台 RS；Photo 10、Inferred 15；26 张 PNG。
- VC：44 个订单文件夹；`RS-X_VC All` 244 个物料行，`RS-X-Beckhoff` 127 个物料行。
- IO：`BECKHOFF_RS IO_V1_3.xlsx`，DI 87 点、DO 54 个唯一通道、AI 20 通道。
- EPLAN/SAP：`Parts list creation with EPLAN.docx`，ILC 六步释放 BOM。

## 重新渲染

在 `RS-KB` 目录执行：

```powershell
python -I build-all.py
```

渲染单页：

```powershell
node "C:/Users/33492/.claude/skills/magpie-skills/.skills/answer-me-with-html/scripts/am.mjs" render "src/17-SV与订单配置解码.md" -o "17-SV与订单配置解码.html" --no-open
```

检查跨页链接与图片：

```powershell
python -I check-src.py
```

## 使用约定

- 页码引用统一写「结构标识符 + 页名 +（项目 PDF p.xx）」，不写“第几页”。
- 证据标注：`[已验证]` / `[推断]` / `[待确认]`。
- 知识库不替代项目正式图纸、SAP BOM 和变更单；安全回路改动按项目风险评价执行。
- 安全相关页面（10、15、20、21）已按图面与 IO 点表校正：`XES` 不切 302K1 供电，切安全 IO 电源与单机驱动；`1200` 每只按钮两个 NO 触点；1101 的 X1101 现场端子为 7/8/9/10。
- 新增页 17~21 把 `Configuration → Checklist → VC → BOM → PDF` 五源对账串成一条线；资料冲突先停，不静默选值。
