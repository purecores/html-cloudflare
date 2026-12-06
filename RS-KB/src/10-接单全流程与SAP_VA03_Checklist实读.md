---
template: doc
theme: blueprint
title: 接单全流程与 SAP VA03、Checklist 实读
subtitle: 顺号主线总控、SAP Cockpit *31* 巡检、ODM 空点铁律、VA03 单机与整线核查、五单 Checklist 实读及唯一冲突表 C1~C14
file: order-intake-checklist
style: 80
---

接单改图成败不在画线速度，而在开工顺序。设计输入没核清就复制母版，后面每一步都会大面积返工。本页建立全库唯一顺号做单主线（10 → 16），讲透做单步 1（SAP Cockpit 与 `VA03` 查单）和步 2（五单 Checklist 实读与唯一冲突表 C1~C14）。

## 一、结论先行与顺号做单主线

```flow LR
(SAP 新单提醒) -> [10 接单查 VA03 与 Checklist] -> [11 解码 Config 31列与 SV] -> [12 筛 VC 与选母版] -> [13 查四落点矩阵] -> [14 EPLAN 改图 SOP] -> [15 对账双模式 BOM] -> [16 ILC 释放终验] -> (放行交付)
```

```timeline
*步 1~2 | 10 页（本页） | SAP Cockpit *31* 巡检、ODM 判定、VA03 核查与 Checklist 原图对账
步 3 | 11 页 | 录入 Configuration 31 列、查标黄列 U~AC、判接纸机 PLC、解码 73 值 SV
步 4 | 12 页 | 筛 RS-X-Beckhoff 128 行 S 号、避 5 处模板 Bug、两级选母版与 MP31 归并
步 5 | 13 页 | 对照 10 大高频场景，锁定页/元件/IO/端子/电缆四落点
步 6 | 14 页 | EPLAN P8 2025 八步改图、国内合并出图 4 条硬改法与报表刷新
步 7 | 15 页 | 区分 VC S 号与 ILC 双模式 BOM、折叠假差异、拦截真硬件缺漏
步 8 | 16 页 | 执行 ILC 六步释放、过终验放行清单、完成归档交付
```

1. **每天先查 SAP Cockpit**：进 `20310 / Orders` 模糊滤 `*31*`，盯紧 `delay` 与 `Latest finish`。[已验证]
2. **ODM 默认空点**：原纸架 ODM 默认直接空点 `0110`/`0120` 工序，收到专会或邮件才放单。[已验证]
3. **另开 `VA03` 双看**：同时核查单机 `MM31` 与整线 `MU30`，SV 必须查单机与顶部两处入口。[已验证]
4. **Checklist 原图优先**：`RS Checklist 汇总.xlsx` 属二次整理，冲突时一律以 SAP 原始 PNG 为准。[已验证]
5. **撤销旧 C3 误判**：复核 `20492322` 原图确认 `Automatic reel loading` 栏空白，五方一致零冲突。[已验证]
6. **五台 Item 严格倒序**：`RS1=002201`、`RS2=002001`、`RS3=001501`、`RS4=001301`、`RS5=000801`。[已验证]

## 二、步 1：SAP 每日巡检与 ODM 空点铁律

每天上班首要动作是打开 SAP 的 **`BHS Engineering Cockpit`**（口称 `SUMA`）。部分新单进系统时剩余交期极短，例如南宁慧盈 `20577407` 进列表时 `delay` 已显示 `2-`（仅剩 2 天）。[已验证]

![SAP Cockpit 每日巡检：20310 / Orders 模糊筛选 *31*，同屏识别 20577407（剩 2 天）与印度 ODM 20579334（视频帧实拍）](../assets/drawings/vid-01-sap-cockpit-filter31.png)

### 2.1 Cockpit 查单与提速 5 步

1. 进入 `Reports → Quotation and Order Processing → 20310 / Orders`。[已验证]
2. 界面卡顿时点击顶部 `User settings`，删除无关软件或程序查询节点提速。[已验证]
3. 在筛选栏输入 **`*31*`**（前后必须加星号）执行模糊查询。[已验证]
4. 识别归属物料：`MM31` 为原纸架主机，`MP31` 为地轨，含 `31` 均归本岗。[已验证]
5. 按 `delay` 和 `Latest finish` 排序，交期不足 3 天立即向领导核实放单策略。[已验证]

### 2.2 五大机型分工与 ODM 空点红线

| 机型代号 | 控制平台 | 职责归属 | 实操动作与警示 |
|---|---|---|---|
| **`RS-I`** | Beckhoff（C4） | **本岗负责** | 主力在制机型；若点开 SAP 见 **`Control = TIA`**（教训：`20557654`），立即找领导确认！ |
| **`RS-X`** | Lenze（伦茨） | **本岗负责** | 老 EU 与独立控制器居多，须核对配套接纸机与老液压站配置 |
| **`RS-A`** | Siemens（TIA） | **德国总部 + 汪工** | 德方出图与清单，**汪工**放程序；车间来问直接转汪工 |
| **`RS-M`** | 德国老机型 | **德国总部 + 汪工** | 现极少见，车间来找一律转汪工对接 |
| **`RS-ODM`** | 外购/定制 | **默认空点结束** | 向右拖动列表，直接将 **`0110`/`0120` 工序空点完成**（如印度 `20579334`） |

```callout err ODM 例外反例：防漏放单
原纸架 ODM 默认不放图不放清单，但**收到专门会议或邮件通知时必须正常放单**。典型反例是南通千禧多（`20564155` / `AURELIO`）：虽为 ODM 机型，但经通知由本岗放单，最终出了 `856198~856201` 全套图纸与 BOM。[已验证]
```

## 三、`VA03` 单机 `MM31` 与整线 `MU30` 联合核查

不要只从 Cockpit 双击进配置界面，因为那样只能看到单台原纸架。正确做法是**另开事务码 `VA03`**，输入销售订单号，在左侧 `Configuration Structure` 树中自由切换顶层 `MU30` 与 5 台 `MG31RS → MM31`。[已验证]

![VA03 左侧配置树：订单 20577407 下 MU30 与 5 台 MG31RS（MM31T08V01）层级同屏对照（视频帧实拍）](../assets/drawings/vid-10-sap-20577407-cv.png)

### 3.1 单机 `Checklist` 上下半页逐区核查

在 `VA03` 配置页中，**黑色字、空白或 `No` 均表示未选配**，蓝色字或 `Yes` 表示已启用。[已验证]

![VA03 单机上半页：20577407 MM31T08V01 显示 RS-I、3350mm、right、Beckhoff、Ejection=Yes 与 for 3rd party（视频帧实拍）](../assets/drawings/vid-02-va03-basic-3350.png)

![VA03 单机下半页：REEL - SUPPLY、REEL - RETURN、CORRUGATOR OPTIONS（SF 与 SP RRC）及单机 SPECIAL 入口（视频帧实拍）](../assets/drawings/vid-03-va03-rst-fa-rrc.png)

| `VA03` 分区 | 必查字段 | 判读口径与避坑提示 |
|---|---|---|
| `BASIC MACHINE` | `Machine Type`、`Working Width`、`Control` | `RS-I` 与 `RS-X` 关键差异在拉绳；**3150/3350mm 必用 1250mm 拉绳**；见 `TIA` 立即停手确认 [已验证] |
| `OPTIONS` | `Automatic reel loading`、`Ejection Device`、`Reserved button holes for RHS` | 配 ARA 才加高度 `1100` 与卷径 `1102`；`for 3rd party` 默认给 BHS 标准面板，有正式邮件才改板 [已验证] |
| `REEL - SUPPLY` | `Version (RST)`、`Trolley`、`Hydraulic flap`、`Single side roll pusher` | 机械拆 `2201`+`2202`，**电气不拆分**：BOM 全放 `2201`，图纸合一并挂齐 RS+RST 的 P 号 [已验证] |
| `REEL - RETURN` | `REEL - RETURN` | 回纸小车（`\|MOP`）纯手动、无编码器，有此项只增加一个地轨驱动与互锁接触器 [已验证] |
| `CORRUGATOR OPTIONS` | `SF (FaceAligner)`、`SP (Rest roll computer)` | **`SF` 写了才有**；**`SP RRC` 虽列选配栏实为接纸机标配**，原纸架每单必配 [已验证] |
| `SPECIAL` | 单机 `Special Variants (1)` + 顶部 **`Special Variants` 按钮** | **两处都必须查！** 老项目单机与整线 SV 不自动同步，部分变更仅挂整线 `Information` [已验证] |

![整线 SV 入口：顶部按钮进入 Special Options Display Mode，查到 20577407 大轴到路轨中心 1305mm 改为 1755mm（视频帧实拍）](../assets/drawings/vid-04-sap-sv-display.png)

### 3.2 整线顶层 `MU30 → Corrugator` 必看项

切到顶层 `MU30` 核对整线边界。**国外项目 `Single Conductor Label` 全要；国内“乐赢”系客户初期即使写 `No`，后期也会改 `Yes`，开工前必须提前预警。**[已验证]

![顶层整线 MU30：核查 Single Conductor Label、400V/50Hz/TN-S、进出纸方向与油漆色号（视频帧实拍）](../assets/drawings/vid-05-mu30-line-label.png)

| `MU30` 字段 | 常见取值 | 对原纸架电气的真实影响 |
|---|---|---|
| `Version Wet-End` | `Duplex`（5 台 RS）/ `Simplex`（3 台 RS） | 决定整线原纸架总台数与出图数量 [已验证] |
| `Electrical standard` | `CN`（含亚太）/ `EU` / `UL` | 核心标准判据，不凭国家猜测，直接以此字段为准 [已验证] |
| **`Single Conductor Label`** | `Yes` / `No` | 单芯线线标；**国外必有，国内“乐赢”系客户必加** [已验证] |
| `Voltage` / `Frequency` | `400V/50Hz`、`380V/50Hz`、`480V/60Hz` | 非 `480V` 影响较小；`480V/60Hz UL` 须切换整套 UL 器件与 AWG 线规 [已验证] |
| `Design Speed` / `Drive side` / `Climatization` / 进出纸方向 | `300~350 m/min`、`RHD`/`LHD`、`Air-cooled`、`OS`/`DS` | **不影响原纸架原理图位号与电气逻辑**，仅同步更新封面与机械布置 [已验证] |

## 四、接单 15 问与五台身份倒序矩阵

口头交接零散易漏，接单必须将信息固化为书面《接单 15 问》并标明来源。任何一项未冻结，不得进入选母版与改图阶段。[已验证]

| # | 接单核对问题 | 决定落点 | 首选证据源 | 常见误判 |
|---:|---|---|---|---|
| 1 | 销售订单 SO、客户、地点、Code Word 是什么？ | 封面、图框、归档命名 | SAP 抬头与 `VA03` | 只记简称，遗漏 Code Word |
| 2 | 5 台图号、设备号（P 号）与工位如何对应？ | 逐台唯一身份与 P 号挂接 | `Configuration` 与 SAP 设备列表 | 五台混用 RS1 图号或倒序填反 |
| 3 | 机型是 `RS-I`、`RS-X`、`RS-A/M` 还是 `RS-ODM`？ | 职责分工、是否空点与拉绳选型 | `VA03` `BASIC MACHINE` | 见 `RS-I` 漏看 `Control=TIA` |
| 4 | 配套接纸机型号是什么？原纸架是否自放 PLC？ | 是否加 `=ROL/800` `-800T1` | 整线树 `MM32` 与总表 `AC` 列 | 仅凭 RS 型号误判 PLC 归属 |
| 5 | 电气标准（CN/老 EU/新 EU/UL）与电压频率？ | 主开关 `1Q1`、TwinSAFE、线规 | `MU30` `Electrical standard` | 未向领导确认老 CE 还是新 CE |
| 6 | 是否要求单芯线标（`Single Conductor Label`）？ | EPLAN 线号报表与车间印字 | `MU30` 与客户系别（乐赢） | 乐赢系初期见 `No` 漏留余量 |
| 7 | 门幅与手性（RHD/LHD）是多少？ | 1101 拉绳量程与 `&MAV` 镜像 | `VA03` + 机械 BOM 拉绳料号 | 3150/3350 误放 1000mm 拉绳 |
| 8 | ARA 是否启用？Semi ARA 还是 Full ARA？ | `105/1100/1101/1102/1220` 与扫描仪 | `VA03` `OPTIONS` + BOM | 把 Semi ARA 误画安全扫描仪 |
| 9 | RST 地轨形态是无、`iShuttle`、`1/2 Trolley` 还是 `BDS`？ | `=ROC`、`1140~1152`、`1300~1303` | `VA03` `MP31` 与总表 `Y` 列 | 把 `iShuttle` 当自产 `MP31` 地轨 |
| 10 | 哪些台配 `Face Aligner`（FA）？有无光耦升级？ | `1240`、`X1240` 与 `1130/1132` 8 光耦 | `VA03` `SF` + 总表 `SV` | 误以为 RS1 永远无 FA |
| 11 | 是否配 `Ejection`、`RRC`、`Fintrol`、`Reel return`？ | `1112/1113/1120` 与 `\|MOP` 页组 | `VA03` 与 `Details` 页签 | 漏删罕见的无 `RRC` 特殊单 |
| 12 | 操作面板是 `874`/`875`/`876` 还是定制板？ | `&LAY+0471x/34` 开孔与铝板料号 | `OPTIONS` `for 3rd party` + PM 邮件 | 无邮件却擅自给第三方改面板 |
| 13 | 单机 `SPECIAL` 与顶部 `Special Variants` 有何差异？ | 机械/电气接口边界与定制回路 | `VA03` 双入口 SV | 只看单机入口漏掉整线信息 |
| 14 | 本单走国内合并出图（2 份）还是国外独立图（5 份）？ | 位置号改 `X`、电缆标 `A/B/C`、Item 清空 | 项目区域与领导确认 | 国外错合并或国内漏挂 5 台 P 号 |
| 15 | 本单放 BOM 走 VC S 号模式还是 EPLAN ILC 模式？ | 交期排程、VC 筛行或 ILC 六步 | 交期 `delay` 与领导决策 | 2 天紧交期硬接 ILC 导致逾期 |
{table sort filter}

### 4.1 五台身份倒序矩阵（全库统一）

SAP Item 编号从双面机（RS1）往最外侧（RS5）严格递减，与台位号呈倒序关系。[已验证]

| 台位 | SAP 标准 Item | Lenze Item | RST (`MP31`) Item | 独立图位置号（电柜/操作箱/现场/接纸机） | 国内合并图位置号 | BOM 文件名惯例 |
|---|---:|---:|---:|---|---|---|
| **RS1** | `002201` | `002203` | `002202` | `+04511` / `+04711` / `+04001` / `+16511` | 单独出图（常无 FA） | `2.xlsx` |
| **RS2** | `002001` | `002003` | `002002` | `+04512` / `+04712` / `+04002` / `+16512` | **`+0451X` / `+0471X` / `+0400X`** | 归 `-2001-801` |
| **RS3** | `001501` | `001503` | `001502` | `+04513` / `+04713` / `+04003` / `+16513` | 同上（与 RS2~5 合图） | 归 `-2001-801` |
| **RS4** | `001301` | `001303` | `001302` | `+04514` / `+04714` / `+04004` / `+16514` | 同上（图框 `Item` 删空） | 归 `-2001-801` |
| **RS5** | `000801` | `000803` | `000802` | `+04515` / `+04715` / `+04005` / `+16515` | 同上（5 台 P 号全挂齐） | `1.xlsx` |

## 五、步 2：Checklist 五单 25 台实读与原图取证

SAP 配置器界面截图（标题为 `Characteristic Value Assignment`）是一手视觉证据。`RS Checklist 汇总.xlsx`（`openpyxl` 生成，日期 `2026-12-01`）仅是二次索引。全簿共 5 表（`Summary`/`Checklist`/`Options`/`Details`/`Glossary`），含 5 单 25 台（Photo 10、Inferred 15）与 26 张图（`1~3=RS5`、`4~6=RS1`）。[已验证]

```callout warn 撤销旧版 C3 误判：20492322 原图 ARA 实为空白
旧版资料曾声称 `20492322` 原图 `Automatic reel loading = Yes` 并标为冲突 C3。直接目视核对下方 `checklist-20492322-rs5-upper.png` 实证：**`Automatic reel loading` 栏完全空白**，`Yes` 位于其下一行 `Ejection Device` 与再下一行 `2. hydraulic lifting cylinder`。原误判系视觉串行 1 行所致，该项五方 100% 一致，零冲突！[已验证]
```

![五单原图实证 1（撤销 C3 铁证）：20492322 RS5 上半页显示 Automatic reel loading 为空白，Ejection 与 2. hydraulic lifting cylinder 为 Yes](../assets/drawings/checklist-20492322-rs5-upper.png)

![五单原图实证 2：20498203 RS5 上半页显示 RS-I、3350mm、Right、Beckhoff、Automatic reel loading=automatic](../assets/drawings/checklist-20498203-rs5-upper.png)

![五单原图实证 3：20543399 RS5 上半页显示 RS-X、2500mm、OS→OS、Version=RST、9m/9m、1 Trolley](../assets/drawings/checklist-20543399-rs5-upper.png)

![五单原图实证 4：20554944 RS5 下半页显示 SF (FaceAligner) + SP (Rest roll computer)，直接纠偏汇总表漏抄 SF](../assets/drawings/checklist-20554944-rs5-options.png)

![五单原图实证 5：20564155 RS5 上半页显示 RS (ODM)、2200mm、Left，无 Control 与 ARA 行（模板差异而非 No）](../assets/drawings/checklist-20564155-rs5-upper.png)

### 5.1 五单核心对账结论与关键同义字段

| 订单号 | 机型 / 门幅 / 手性 | RS1 vs RS5 原图差异 | 本次核查收口结论 |
|---|---|---|---|
| `20492322` | `RS-X` / 2800 / RHD | RS1 仅 `SP`；RS5 为 `SF+SP` | **C3 已撤销**：ARA 栏空白，与 Config/BOM/PDF 五方全一致 [已验证] |
| `20498203` | `RS-I` / 3350 / RHD | RS1 仅 `SP`；RS5 为 `SF+SP`，SV1=`3510` | **C6 纠偏汇总表**：RS1 无 SF，汇总表多抄 [已验证] |
| `20543399` | `RS-X` / 2500 / RHD（OS→OS） | RS1/RS5 全为 `RST 1 Trolley` + `Fintrol` | **C7/C8 纠偏汇总表**：5 台全配 RST；另存 Lenze vs Beckhoff 架构冲突（C9）[已验证] |
| `20554944` | `RS-I` / **原图 2800 vs Config 2500** / RHD | RS1 仅 `SP`；RS5 为 `SF+SP` + ARA inch | **C4/C5 纠偏汇总表**：RHS 实为空白（面板 `851165874`），RS5 有 SF；**门幅 C1 待澄清** [已验证] |
| `20564155` | `RS (ODM)` / 2200 / LHD | RS1=RS5；无 Control/ARA 行；SV 写 iShuttle+ARA | **ODM 特例放单**：无行不等于 No，按 Options 与 Config 执行 ARA+iShuttle [已验证] |

- **同义字段核销**：在 `Details` 页签中，RS-X 将 Fintrol 命名为 **`Paper tear control`**（`20543399`），RS-I 命名为 **`Fintrol`**（`20498203`），二者为同一功能。[已验证]
- **易混字段剥离**：`Checklist` 下的 `2. hydraulic lifting cylinder`（第二液压升降缸）与 `Details` 下的 `Hydraulic flap`（地轨液压翻板）完全不是同一字段。[已验证]
- **汇总表“—”的四种含义**：模板没有该行（`20564155`）、截图该行空白（`20554944` RHS）、截图未滚动到（`20498203` Details）、未提供该页签图（`20554944` Details）。四种均不能直接读作 `No`。[已验证]

## 六、全库唯一冲突处置表（C1~C14）

全库统一沿用 `C1~C14` 编号，所有页面引用冲突均以本表为准。遇到未收口（`OPEN`）红灯项，必须停线书面澄清后再改图。[已验证]

| 冲突 ID | 冲突对象 | 证据 A | 证据 B | 核查状态 | 标准处置动作 |
|---|---|---|---|---|---|
| **C1** | `20554944` 门幅 | PNG/Checklist `2800`；BOM 液压 `AB2800` | Config `2500`；BOM 信息图 `AB2500` | **OPEN（停线）** | 同一 BOM 内部亦自相矛盾，发邮件由项目经理最终拍板 [已验证] |
| **C2** | `20564155` 门幅/机型 | PNG/Checklist `2200`、`RS (ODM)` | 排产表 `2.8 m`、`RS-I`；BOM `AB2500` | **OPEN（复核）** | 按 ODM 实际放单图纸（`856198~856201`）与 BOM 核对门幅 [已验证] |
| **C3** | `20492322` ARA | 旧报告误认原图 `Automatic=Yes` | **原图实为空白**、Config `ARA=N`、BOM/PDF 无 ARA | **已撤销（零冲突）** | 视觉串行误判已彻底纠正，按五方一致 `ARA=N` 执行 [已验证] |
| **C4** | `20554944` RHS 孔 | 汇总表误抄 `Yes` | 原图空白、PDF 面板为标准 `851165874` | **已收口** | 汇总表抄录错误，以原图与 PDF 无预留孔为准 [已验证] |
| **C5** | `20554944` RS5 SF | 原图 `SF+SP`、Config RS2~5 SV=`FA` | 汇总表 `Options` 漏抄 SF 只写 `SP` | **已收口** | 汇总表漏抄，按原图+Config 为 RS2~5 补 FA（`1240`+8 光耦）[已验证] |
| **C6** | `20498203` RS1 SF | 原图 RS1 仅 `SP`、Config RS1 SV 空 | 汇总表 `Options` 多抄 `SF+SP` | **已收口** | 汇总表多抄，RS1 去掉 SF，仅 RS2~5 做 FA [已验证] |
| **C7** | `20543399` RST 行 | 原图 RS1/RS5 均 `1 Trolley`、PDF 全套 `2000~2181` | 汇总表错位仅填 RS2~4 | **已收口** | 汇总表行错位，五台全部按 `1 Trolley` 处理 [已验证] |
| **C8** | 汇总表 `Summary` 差异栏 | `Summary` 写“RS1=RS5”或“仅 RS5 有 RST” | 原图与 PDF 实证 RS1/RS5 存在 SF 或全配 RST | **已收口** | 禁止将 `Summary` 当作设计结论，只作检索目录 [已验证] |
| **C9** | `20543399` 机型与平台 | Config/PNG/PDF 为 `RS-X` + **Lenze EPM-S** | SAP BOM 抬头 `RS-I C4 CONTROL` + Beckhoff | **OPEN（停线）** | 典型中期跨架构切换，严禁套 Beckhoff 母版，先确认交付平台 [已验证] |
| **C10** | `20564155` ARA 缺失行 | Options 写 ARA inch、Config `ARA=Y` | ODM 配置器模板无 ARA/Control 行 | **已收口** | 模板无该行不等于 `No`，按 `ARA=Y` 与 BHS 放单要求执行 [已验证] |
| **C11** | `Details` 的 “—” 语义 | `20543399` Details Fintrol 为 “—” | RS-X 同义字段为 `Paper tear control = yes` | **已收口** | 区分机型同义字段名，并为 “—” 注明四类原因 [已验证] |
| **C12** | 照片数量与缺页 | 实有 26 张图（`20564155` 无 Details、`20554944` 缺图 3/6） | 早期交接误记 24 张 | **已收口** | 缺图字段回 `VA03` 在线补查，严禁凭空白猜 `No` [已验证] |
| **C13** | BOM 信息图宽度档 | 订单实际 `3350`（`20498203`）或 `2200`（`20564155`） | BOM 信息图写 `AB3150/1650` 或 `AB2500` | **OPEN（核对）** | 信息图档位归属机械标准系列，拉绳与支架按机械 BOM 核对 [已验证] |
| **C14** | `RS Checklist 汇总.xlsx` 定位 | `openpyxl` 人工整理产物，含 4 处抄录错 | 非 SAP 原生导出主数据 | **已收口** | 仅作辅助台账，任何冲突一律回溯 SAP `VA03` 或原始 PNG [已验证] |
{table sort filter}

## 七、协作通讯录与阶段门禁（G1~G2）

跨专业边界清晰，遇到问题直接找对接口人，避免在错误环节空转。[已验证]

| 协作对象 | 职责范围 | 典型咨询场景（何时找他） |
|---|---|---|
| **彭汉宇 / 潘汉宇** | 原纸架机械工程师（日常搭档） | 查拉绳框架（1000 vs 1250mm）、大轴到路轨距 SV（如 `20577407`）、老液压站有无防松传感器 |
| **沈工** | 整线机台间互联电缆负责人 | RS 与接纸机（SP）之间的跨机互联电缆放单与线长核对（机台内部跨柜电缆归本岗） |
| **汪工** | `RS-A`/`RS-M` 西门子 TIA 程序负责人 | 车间来问 `RS-A`/`RS-M` 电气或程序问题时直接转汪工对接德国总部 |
| **建哥** | 资深电气工程师 | 老 EU 疑难电路（如 `1104` PILZ 称重模块参数整定）与历史非标图纸咨询 |

### 阶段门禁自检（不通过禁止进入 11~12 页）

1. **G1（SAP 与分工冻结）**：完成 `*31*` 巡检、确认非空点 ODM、确认非 `TIA` 西门子单，交期明确。[已验证]
2. **G2（配置与冲突清零）**：完成 `VA03` 单机+整线核查、双入口 SV 检查及 Checklist 原图核对，无 `OPEN` 冲突。[已验证]

## 相关页面

- [01 原纸架总览与瓦线定位](01-原纸架总览与瓦线定位.html)
- [02 术语缩写与全库字典](02-术语缩写与全库字典.html)
- [11 Configuration 31 列与 SV 全量解码](11-Configuration_31列与SV全量解码.html)
- [12 VC 变体矩阵筛选与母版选择](12-VC变体矩阵筛选与母版选择.html)
- [14 EPLAN P8 2025 改图 SOP 与双单实战](14-EPLAN_P8_2025改图SOP与双单实战.html)
- [15 SAP BOM 双模式架构与料号避坑](15-SAP_BOM双模式架构与料号避坑.html)
- [16 ILC 六步释放与终验放行](16-ILC六步释放与终验放行.html)
- [18 勘误台账与现场排故](18-勘误台账与现场排故.html)
- [返回知识库首页](index.html)

## 待确认项

- 冲突 `C1`：无锡 `20554944` 最终门幅在 `2800`（Checklist/BOM 液压）与 `2500`（Config/BOM 信息图）之间需项目经理最终确认。[待确认]
- 冲突 `C2`：南通 `20564155` 在排产表写 `2.8 m / RS-I`、Checklist 写 `2200 / RS (ODM)`、BOM 写 `AB2500`，归档口径需复核。[待确认]
- 冲突 `C9`：伊拉克 `20543399` 存在 BOM（Beckhoff）与历史 PDF（Lenze EPM-S）中期切换，最终交付平台需留书面确认记录。[待确认]
- 冲突 `C13`：BOM 信息图档位命名（如 `3350` 挂 `AB3150/1650`）是否为机械标准跨档规则，需与彭汉宇确认。[待确认]
