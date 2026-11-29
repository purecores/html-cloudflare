---
template: doc
theme: blueprint
title: 01 · 项目输入与配置画像
subtitle: 先回答“这单要画什么”，再打开 EPLAN
source: Checklist 汇总 · SV/20553680-越南 · BOM/20553680.xlsx · HQ-PDF/AZARIA
---
画图从读输入开始。配置读错，后面每一页都会错。本库用 AZARIA 做主线，因为它同时具备 SV、BOM、3401、7 张 Checklist 截图和 228 页彩色图纸。

## A 为什么选 AZARIA
| 理由 | 证据 |
|---|---|
| 数据最全 | SV 7 张截图 + 3401.xlsx + BOM 1676 行 + 彩色图 228 页 + 黑白图 234 页 |
| 平台成熟 | SQ-M+ 单刀，Beckhoff 全线，13501 柜组 |
| 选配典型 | 含 SPD 拼接、WEV 排废、JAM 卡纸；激光待确认 |
| 有对照 | ANWEN 同机型无 SPD；DALIAH 双刀 HQ-M |
| 有培训答案 | HQ-KB 实战任务 01/02 以 AZARIA 为基线 |
| 冲突已记录 | 激光、主传动冷却等差异有书面结论 |

## B 配置画像
```kv cols=2
* 项目: AZARIA
* 订单: 20553680
* 客户: Cheng Loong Ninh Binh Limited
* 地点: Hà Tĩnh, Vietnam
* 机型: SQ-M+
* 图纸页数: 228（彩色）/ 234（黑白）
* 结构: 单刀 Simplex
* 幅宽: 2800 mm
* 操作侧: Left（LHD）
* 主传动: 2×112 kW 同步
* 刀梁: CFK 1800
* 柜冷: air cooled
* 电气标准: CN
* 控制平台: Beckhoff
* 选配: SPD / WEV / JAM（激光待确认）
* 特殊变体: 300 mpm、Dry-End 线槽、附加废料车
```

## C 15 项配置与图纸影响
| # | Checklist 字段 | AZARIA 值 | 画图影响 |
|---|---|---|---|
| 1 | Machine Type | SQ-M+ | 单刀骨架、228 页彩色图、13501 柜组 |
| 2 | Control | Beckhoff | PLC、安全、总线整套 |
| 3 | Working Width | 2800 | 机架、刀梁、电缆长度 |
| 4 | Drive side | Left | LHD，布置图方向 |
| 5 | Placement | 1 | 一个横切单元 |
| 6 | Main Drive | 2×112 kW 同步 | 驱动模块、进线、水冷或风冷 |
| 7 | Main drive cooling | liquid cooled | 冷却回路、Chiller、监测 |
| 8 | Knife Bar | CFK 1800 | 惯量、功率余量 |
| 9 | Frame | Simplex | 与 Placement 互相印证 |
| 10 | Infeed / outfeed | Twin-roll 进料 / EP 自动 / Outfeed station / Load control | IO 点、阀、电机 |
| 11 | Cabinet cooling | air cooled | SCC 页、风扇或空调 |
| 12 | Waste evacuation | HQ-1 | WEV 页 |
| 13 | Splice / Laser / CMC | SPD Yes / Laser 空 / CMC No | SPD 页；VEL 页存在但激光缺 BOM |
| 14 | Electrical standard | CN | 名称牌、变压器、线色 |
| 15 | Special Variants | 300 mpm、线槽、废料车 | 逐条评估，常改电气 |

> Checklist 只给配置，不给页号。页号在第 06 章的页表里。

```callout warn 激光测速三方不一致，画图前必须确认
| 来源 | 值 |
|---|---|
| Checklist AK19 | 空 |
| Details BH19 | Wheel + Laser |
| 图纸 | VEL 701–721 存在 |
| BOM | 无激光系统 851212540 |

ANWEN 的 BOM 有这一行，AZARIA 没有。先书面确认纸幅测速方案，再决定加或删 VEL 页。
```

## D 两个对照项目
| 维度 | AZARIA | ANWEN | DALIAH |
|---|---|---|---|
| 订单 | 20553680 | 20543109 | 20539256 |
| 机型 | SQ-M+ | SQ-M+ | HQ-M |
| 结构 | 单刀 | 单刀 | 双刀 |
| 幅宽 | 2800 | 3350 | 2500 |
| 主传动 | 2×112 kW | 2×112 kW | 2×45 kW/刀 |
| 选配 | SPD/WEV/JAM（激光待确认） | VEL/WEV | — |
| 页数 | 228（彩）/234（黑白） | 233 | 336 |
| 用途 | 主线 | 无 SPD 对照 | 双刀对照 |

> ANWEN 与 AZARIA 只差拼接检测，用来看“选配页”边界。DALIAH 用来看 `==HQ1` / `==HQ2` 双套结构。

## E 输入文件清单
| 文件 | 位置 | 用途 |
|---|---|---|
| Checklist 汇总 | HQ横切项目Checklist汇总.xlsx | 15 项配置 |
| SV 截图 | SV/20553680-越南/1–7.png | 需求原文 |
| 3401 | SV/20553680-越南/3401.xlsx | SAP BOM 导出 |
| 项目 BOM | BOM/20553680.xlsx | 1676 行、20 列、E/I 子树 310 行、211 个唯一物料号 |
| 图纸 PDF（黑白） | HQ-PDF/AZARIA-20553680-越南-SQ-M+.pdf | 234 页，页名、页号、图框、完整报表 |
| 图纸 PDF（彩色） | AZARIA-20553680.pdf | 228 页，器件、端子、线色、页级解剖 |
| IO 表 | HQ IO_Beckhoff_Matrix_V3.3.xlsx | 模块与地址 |
| 模板 | Tem-Color-PDF | 图框与颜色 |

> 彩色版 228 页，黑白版 234 页。差别在报表：彩色版 WRE 6 页、CON 71 页；黑白版 WRE 8 页、CON 75 页。电路页（WDA 99 页）与 PLCV、LAY 相同。页级解剖与附录页表以彩色版为准；完整报表用黑白版。

## F 画图前 10 问
| # | 问题 | 答案来源 |
|---|---|---|
| 1 | 单刀还是双刀 | Frame / Placement |
| 2 | 哪个柜号组 | 机型家族与代际 |
| 3 | 主传动功率与数量 | Main Drive |
| 4 | 刀梁材质与惯量 | Knife Bar |
| 5 | 进出料形式 | Infeed / outfeed |
| 6 | 排废套数 | Waste evacuation |
| 7 | 拼接、激光、CMC 有无 | 选配字段 |
| 8 | 电气标准 | Electrical standard |
| 9 | 柜冷方式 | Cabinet cooling |
| 10 | 特殊变体 | Special Variants |

> 10 问有任一答不出，先回 Checklist 或 SV，不要打开 EPLAN。

## 导航
[知识库首页](index.html) · [下一页：02 图纸骨架 →](02-skeleton.html)
