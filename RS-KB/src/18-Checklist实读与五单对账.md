---
template: doc
theme: blueprint
title: Checklist 实读与五单对账
subtitle: 5 个订单 25 台 RS、5 张表、26 张照片证据与 14 条资料冲突
file: checklist-reader
style: 80
---

Checklist 是配置器界面的照片证据，不是订单主数据。它回答“这台 RS 在配置器里选了什么”，不回答“图纸该改哪一页”。这一页先教你读 5 张表，再用 5 个订单做一次逐台对账，最后列出必须先澄清的冲突。

## 一、结论先行

1. **5 个订单、每条线 5 台 RS，共 25 行。** 其中 Photo 实读 10 台，Inferred 推定 15 台；RS1/RS5 有照片，RS2~RS4 按 RS5 推定。[已验证]
2. **`RS Checklist 汇总.xlsx` 是二次汇总表，不是配置器原始导出。** 工作簿 creator 为 openpyxl，创建日期 2026-12-01；冲突时回到 PNG 与 Configuration。[已验证]
3. **5 张表各有分工。** Summary 看订单差异。Checklist 看机械/电气主配置。Options 看综合选项。Details 看单位/标准/夹头。Glossary 查词。[已验证]
4. **照片实际 26 张，不是 24 张。** 5 单×2 台×2 张 Checklist = 20 张；3 单×2 台×1 张 Details = 6 张。[已验证]
5. **“—”至少四种含义。** 模板没有该行、截图该行空白、截图未滚动到、没有提供图片；不能把“—”读成 No。[已验证]
6. **已确认 6 类实质冲突。** 门幅、ARA、SF、RST 行、BOM 机型、RHS 孔；未澄清前不得改图或释放 BOM。[已验证]

```callout warn 先看 Source 列
Source=Photo 只表示这一台有照片，不表示每个字段都实读。Source=Inferred 表示按 RS5 推定，设备号/图纸号仍要逐台取，不能复制 RS5。
```

## 二、5 张表分别回答什么

| 工作表 | 规模 | 回答什么 | 不回答什么 | 使用顺序 |
|---|---|---|---|---|
| Summary 汇总 | 16×11 | 5 个订单的客户、代号、机型、门幅、速度、主要差异 | 每台细节、图纸页 | 第 1 步 |
| Checklist 明细 | 31×23 | 每台 RS 的机型、门幅、驱动侧、控制、ARA、Ejection、液压、RHS、流向、Version、设备号、图纸号 | 综合选项、Details | 第 2 步 |
| Options 选项 | 31×9 | 综合选项（SP/SF/Fintrol）与 Special Variants (1)~(5) | 单位、标准、夹头 | 第 3 步 |
| Details 细节 | 31×18 | Measure、Country、Electrical standard、Design speed、Cone、Split roll、Fintrol、Printer、Hyd flap、RRC、ID、Paper tear | 机械主配置 | 第 4 步 |
| Glossary 术语 | 25×4 | Yes/No、Left/Right、OS/DS、CN/EU、SF/SP 等中英对照 | 订单数据 | 随时查 |

Summary 第 8~12 行是 5 个订单，第 14 行统计“订单 5、RS 25、Photo 10、Inferred 15”，第 16 行写照片映射“1–3=RS5、4–6=RS1”。[已验证]

## 三、Checklist 字段字典：每个字段落到图纸哪里

| 列 | 字段 | 本批取值/统计 | 转成图纸输入 |
|---|---|---|---|
| B | Order / 订单号 | 5 个订单，各 5 行 | SAP 订单、EPLAN/SAP 释放主键 |
| C | Customer / 客户 | 5 个客户 | 项目识别，不进图框 |
| D | Code / 代码 | AURELIO、BRISEIS、SAANA、UNN、ALGONDA；20492322 RS2 为空 | 项目/文件命名 |
| E | RS | RS1~RS5，各 5 行 | 工位与位置代号 |
| F | Corrugator position / 位置 | 1~5 | 与 RS 号一致，照片用它验证映射 |
| G | Source / 来源 | Photo 10、Inferred 15 | 证据强度，不是配置值 |
| H | Machine type / 机型 | RS (ODM) 5、RS-I 10、RS-X 10 | 基础图纸族与母版 |
| I | Working width / 门幅 | 2200 五台、2800 十台、2500 五台、3350 五台 | 机架、轴、护罩、拉绳量程 |
| J | Drive side / 驱动侧 | Left 5、Right 20 | LHD/RHD 与现场布置 |
| K | Control / 控制 | Beckhoff 20、— 5 | PLC 标准；20564155 由 BHS 负责 |
| L | Automatic reel loading / 自动接纸 | automatic 5、inch mode 5、— 15 | ARA 机构与页组 |
| M | Ejection device / 顶出 | Yes 25 | 1120/1210/1211 与 K5/K24 |
| N | Hydraulic lifting cylinder / 液压升降缸 | Yes 5、— 20 | 液压原理图与支撑 |
| O | Reserved RHS button holes / 右按钮孔 | Yes 5、— 20 | 门板/操作面板开孔 |
| P | Roll feeding from / 进纸侧 | Operator Side 25 | 物流方向与总图 |
| Q | Roll evacuation to / 出纸侧 | Drive Side 20、Operator Side 5 | 20543399 为 OS→OS |
| R | Version / 版本 | RST 4、— 21 | 台车/轨道/工作范围 |
| S | Equipment No / 设备号 | 25 个不同值，P310xxxx | EPLAN 项目/设备标识；逐台唯一 |
| T | Drawing No / 图纸号 | 25 个不同值，855xxx/856xxx | 图纸文件号；逐台唯一 |
| U | Note / 备注 | RST 9m/1 trolley、Conveyor 3510、RS5 adds SF | 自由文本，必须逐条读 |

机型和门幅决定母版族；驱动侧、流向、Version 决定现场布置；ARA、Ejection、液压决定页组与 I/O；设备号、图纸号决定身份，不能复制。[已验证]

## 四、五个订单逐台对账

| 订单 | 机型/门幅 | RS1 与 RS5 的差异 | 设备号/图纸号规律 | 读图结论 |
|---|---|---|---|---|
| 20564155 | RS (ODM) / 2200 / LHD | RS1=RS5；无 Control/ARA 行；Options 有 iShuttle 接口、ARA inch、ODM/BHS | 设备号 P3107xxx 递减；图纸号 856202→856198 递减 | ARA 按 Y 处理；Control 由 BHS 负责 |
| 20554944 | RS-I / 2800（照片）/ RHD | RS1 只有 SP；RS5 为 SF+SP；RS2~RS5 Config SV=FA | P3107055 起逐台递减；856117→856107 递减 | RS5 加 1240；RS1 不加 |
| 20543399 | RS-X / 2500 / RHD | RS1/RS5 都显示 RST、9 m/9 m、1 Trolley；Options 都是 SP+SP(Fintrol) | P3106996→P3106992；856011→856001 递减 | 五台都按 RST+1 Trolley |
| 20498203 | RS-I / 3350 / RHD | RS1 只有 SP；RS5 为 SF+SP；SV1=3510 mm | P3106570→P3106566 递减；855378→855386 递增 | RS5 加 1240；RS1 不加 |
| 20492322 | RS-X / 2800 / RHD | RS1 只有 SP；RS5 为 SF+SP；液压升降缸 Yes | P3106516→P3106512 递减；855302→855310 递增 | RS5 加 1240；RS1 不加 |

注意：20564155 的 Control/ARA 行在配置器模板里不存在，`—` 不是 No。20554944 的门幅在 Configuration 写 2500，Checklist/PNG 写 2800，必须先确认。[已验证/待确认]

## 五、Options 与 Details 怎么读

Options 表分两列关键内容。[已验证]

| 列 | 内容 | 本批例子 | 读法 |
|---|---|---|---|
| Comprehensive options | SP (Rest roll computer)、SF (FaceAligner)、SP (Fintrol) | 20543399 为 SP+SP(Fintrol)；20554944 RS5 为 SF+SP | 一项一项抄，不能只抄 SP |
| Special variants (1)~(5) | iShuttle、ARA inch mode、ODM/BHS、3510 mm、客户特殊要求 | 20564155 三条；20498203 一条 3510 | 自由文本，逐条翻成图纸动作 |
| Confirm configuration | Yes/No | 25 行全 Yes | 未确认的订单不能改图 |

Details 表的关键字段。[已验证]

| 字段 | 本批取值 | 影响 |
|---|---|---|
| Measure / Country / Electrical standard | metric/All others/EU；metric/china/CN | 单位制、国家、电气标准 |
| Design speed | 300、350 | 传动与电机选型 |
| Cone | 3"/100 mm/4" 纸芯；Toothed Solid Chuck(3"+98 mm) | 夹头与上卷图 |
| Split roll / Fintrol / Printer / Hyd flap / RRC / ID / Paper tear | no/yes 组合 | 专项功能与接口 |
| Note | 未提供图片、只看到下半页 | 证据缺口，不能当 No |

Details 的 `—` 有三种来源：页签没有该字段、图片未滚动到、没有提供图片。20564155 没有 Details 页签；20554944 有页签但没有第 3/6 张图；20498203 只看到下半页。[已验证]

## 六、26 张照片证据怎么用

| 文件组 | 订单 | 单元 | 页签 | 能读出什么 |
|---|---|---|---|---|
| 20492322 1/2/3 | 20492322 | RS5 | Checklist 上/下、Details | RS-X、2800、Right、Beckhoff、ARA=Yes、SF+SP、metric/china/CN/350 |
| 20492322 4/5/6 | 20492322 | RS1 | Checklist 上/下、Details | 同 RS5，但 Comprehensive=SP，无 SF |
| 20498203 1/2/3 | 20498203 | RS5 | Checklist 上/下、Details | RS-I、3350、Right、automatic、SF+SP、3510、Cone 齿式 |
| 20498203 4/5/6 | 20498203 | RS1 | Checklist 上/下、Details | 同 RS5，但 Comprehensive=SP，无 SF |
| 20543399 1/2/3 | 20543399 | RS5 | Checklist 上/下、Details | RS-X、2500、Right、OS→OS、RST 9 m/1 Trolley、SP+SP(Fintrol)、EU |
| 20543399 4/5/6 | 20543399 | RS1 | Checklist 上/下、Details | 同 RS5；RST 也在 RS1 |
| 20564155 1/2 | 20564155 | RS5 | Checklist 上/下 | RS (ODM)、2200、Left、Ejection=Yes；无 Control/ARA 行 |
| 20564155 4/5 | 20564155 | RS1 | Checklist 上/下 | 同 RS5；无 Details 页签 |
| 20554944 1/2 | 20554944 | RS5 | Checklist 上/下 | RS-I、2800、Right、Beckhoff、inch mode、SF+SP、ARA+iShuttle |
| 20554944 4/5 | 20554944 | RS1 | Checklist 上/下 | 同 RS5，但 Comprehensive=SP，无 SF |

![配置器 Checklist 上半：20492322 RS5 的机型、门幅、驱动侧、控制、ARA 与流向](../assets/drawings/checklist-20492322-rs5-upper.png)

![配置器 Options 页：20543399 RS5 的综合选项与 Special Variants](../assets/drawings/checklist-20543399-rs5-options.png)

照片标题是 `Characteristic Value Assignment`，不是 EPLAN 图框。照片只能读配置特性，不能读 Drawing No 或图框字段。[已验证]

## 七、14 条冲突：改图前必须处理

| ID | 冲突 | 证据 A | 证据 B | 判定/动作 |
|---|---|---|---|---|
| C1 | 20554944 门幅 | PNG/Checklist 2800 | Config 2500、BOM 信息图 AB2500 | 停止，先确认 |
| C2 | 20564155 门幅/机型 | PNG/Checklist 2200、RS (ODM) | Schedul 2.8 m、RS-I；BOM AB2500 | 以 BOM/ODM 图纸复核 |
| C3 | 20492322 ARA | PNG Automatic=Yes | Config ARA=N、Checklist — | 三方不一致，先确认 |
| C4 | 20554944 RHS 孔 | Checklist Yes | PNG 空白 | 汇总表多写，按 PNG/Config |
| C5 | 20554944 SF | PNG RS5=SF+SP、Config SV=FA | Options 只写 SP | 按 PNG+Config 补 SF |
| C6 | 20498203 RS1 SF | PNG RS1=SP、Config SV 空 | Options 写 SF+SP | 按 PNG+Config 去掉 SF |
| C7 | 20543399 RST 行 | PNG RS1/RS5 均 RST；Config 五台 1 Trolley | Checklist 只放 RS2~RS4；Summary 说仅 RS5 | 按 PNG+Config 五台全 RST |
| C8 | Summary 主要差异 | R9/R10/R11 三条“RS1=RS5”或“仅 RS5 有 RST” | PNG 显示 RS1/RS5 有 SF 或 RST 差异 | 不把 Summary 当结论 |
| C9 | 20543399 机型 | Config/PNG RS-X | BOM 抬头 RS-I C4 CONTROL | 查 SAP 主数据 |
| C10 | 20564155 ARA | Options 要求 ARA inch、Config ARA=Y | Checklist 模板无该行 | 按有 ARA 处理 |
| C11 | “—”的含义 | Details Fintrol —，但 Options 有 SP(Fintrol) | 页签无字段/未滚动/无图 | 建“—原因”字段 |
| C12 | 照片数量 | 实际 26 张 | 任务说明 24 张；20564155 无 Details；20554944 无 3/6 图 | 补图或查配置器 |
| C13 | BOM 基础图宽度 | 20498203 实际 3350；20564155 实际 2200 | BOM 信息图 AB3150/1650、AB2500 | 确认图号命名规则 |
| C14 | 汇总表性质 | creator=openpyxl、created=2026-12-01 | 不是配置器原始导出 | 只作索引，不作主数据 |

## 八、“—”的四种含义

| 含义 | 例子 | 正确读法 | 对图纸的影响 |
|---|---|---|---|
| 模板没有该行 | 20564155 的 Control、ARA、液压缸 | 字段不适用，不等于 No | ARA 仍按 Options/Config 处理 |
| 截图该行空白 | 20543399 的 ARA；20554944 的 RHS | 配置器未填值 | 不能自动当 No，需确认 |
| 截图未滚动到 | 20498203 Details 上半页 | 未取得证据 | 补图或查配置器 |
| 没有提供图片 | 20564155/20554944 的 Details | 无证据 | 补图或查配置器 |

## 九、拿到 Checklist 的十步检查

1. 读订单头：Order、Customer、Code、Machine、RS 位置。
2. 按图片名映射：1–3=RS5，4–6=RS1；用 Position 验证。
3. 读 Checklist 上半：门幅、驱动侧、控制、ARA、Ejection、液压、RHS、流向、Version。
4. 读 Checklist 下半：Comprehensive options、Special Variants、Confirm。
5. 读 Details：单位、国家、标准、速度、夹头、专项选项。
6. 与 Configuration 逐列核对：门幅、速度、手性、ARA、Ejection、RRC、Fintrol、RST、SP、SV。
7. 标 Source：Photo 或 Inferred；推定项写清楚。
8. 把选项翻成受影响页：基础机 + ARA + RST + SF + iShuttle + 3510 + Fintrol。
9. 在 EPLAN 改图并补部件属性：位置代号、物料号、数量、电缆长度。
10. 按 ILC 顺序释放 BOM，做 P88 五项检查。

## 十、练习：两张照片的矛盾怎么处理

**题 1**：20543399 的 Checklist 把 RST 只写在 RS2~RS4，PNG 的 RS1/RS5 也显示 Version=RST，怎么办？

答案：以 PNG + Configuration 为准。Configuration 五台 RST Trolley=1 Trolley；PNG RS1/RS5 都显示 RST、9 m、1 Trolley。Checklist 的 Version 列是行错位，Summary 的“RS5 有 RST、RS1 无”也错。五台都按 RST 处理。[已验证]

**题 2**：20554944 的 Options 只写 SP，PNG 的 RS5 写 SF+SP，怎么办？

答案：按 PNG + Configuration 的 SV 补 SF。RS1 无 SF，RS2~RS5 有 SF；Checklist 的 Options 漏写。改图时 RS2~RS5 加 1240，RS1 不加。[已验证]

**题 3**：Checklist 里的“—”能不能直接当 No？

答案：不能。先判断是哪一种“—”：模板没有该行、截图空白、未滚动到、没有图片。四种都不等于 No；需要补证据或找订单确认。[已验证]

## 相关页面

- [03 机型配置与功能矩阵](03-机型配置与功能矩阵.html)
- [11 订单处理全流程](11-订单处理全流程.html)
- [17 SV 与订单配置解码](17-SV与订单配置解码.html)
- [19 VC 变体矩阵与母版选择](19-VC变体矩阵与母版选择.html)
- [20 SV 到 EPLAN 改图矩阵](20-SV到EPLAN改图矩阵.html)
- [返回知识库首页](index.html)

## 待确认项

- 20554944 最终门幅是 2800 还是 2500。[待确认]
- 20564155 最终机型是 RS (ODM) 还是 RS-I。[待确认]
- 20492322 的 Automatic reel loading 最终是 Yes 还是 No。[待确认]
- 20554944 的 Reserved RHS button holes 最终是 Yes 还是空白。[待确认]
- 20543399 的 RST 是否五台全部配置。[待确认]
- 20564155/20554944 的 Details 字段是否可从配置器补图。[待确认]
