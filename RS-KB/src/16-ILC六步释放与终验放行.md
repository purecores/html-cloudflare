---
template: doc
theme: blueprint
title: ILC 六步释放与终验放行
subtitle: ILC vs VC 抉择、EPLAN 填料防双挂五铁律、ILC 13 图实操与全库唯一终验放行清单
file: ilc-release
style: 80
---

图纸改完并非交付结束。EPLAN 图纸正式释放后，须结合交期判断走 ILC 导入还是改走 VC 筛选，并经全库唯一的终验放行门验收。本页补齐模式抉择、EPLAN 防双挂五铁律、ILC 六步 13 图实操、隔离开关 5 件套与端子 6 件套，以及唯一终验放行清单。

```callout info SAP BOM 双模式对账与料号裁定已独立成章
查阅 VC 模式（`20557599`）vs ILC 模式（`20577407`）对比、8 大电气组与 13 项料号裁定，请前往 [15 SAP BOM 双模式架构与料号避坑](15-SAP_BOM双模式架构与料号避坑.html)。[已验证]
```

## 一、结论先行

1. **先问交期再决定走 ILC 还是 VC。** 剩余交期仅 2 天时，立即向领导反馈时间不够，改走 VC 筛选与历史参考图。[已验证]
2. **先释放图纸，再做 ILC 导入。** 教程硬前置是打开已释放图纸；未释放就导入，SAP BOM 会挂在旧版本上。[已验证]
3. **守住填料与防双挂 5 条前置铁律。** 外部电缆无位置号、`Identifying` 必开、`<31008>` 必填、`Assign` 禁选父行、善用 `BOM irrelevant` 防双计。[已验证]
4. **ILC 六步顺序绝不可颠倒。** 开物料管理 → 置灰无关项 → 绑 SO/Item → 下层 `Assign` → 绑 L2 组并退出 → 查色 `Create BOM`。[已验证]
5. **隔离开关配 5 件套，端子排配 6 件套。** 漏挂附件会造成车间缺件；导出端子表取消 `Wire harness assembly parts`。[已验证]
6. **终验以本页放行清单为唯一出口。** 身份、合并/五台、安全架构、IO/料号、自动报表与 ILC 释放六关全过才可放行。[已验证]

## 二、何时走 ILC vs 何时改走 VC（含紧交期应对策略）

目前 CN 标杆与新 EU 标杆（意大利 `20557654`）均已具备可用 ILC 模板，但实战中必须根据交期和成熟度务实抉择：[已验证]

| 决策场景 | 推荐放单模式 | 实操依据与交接话术 |
|---|---|---|
| **CN 新单，交期充裕（≥5 天）** | **走 EPLAN ILC** | 模板成熟；释放前重点补铝面板 `851165874/875/876` 并清 `851277209` 双计 [已验证] |
| **新 EU 新单（RS-I Beckhoff）** | **走 EPLAN ILC** | 新 EU 的 VC 模块 S 号尚不完善，直接以意大利 **`20557654`** 为完整 ILC 标杆 [已验证] |
| **紧急交期单（如南宁 `20577407` 仅剩 2 天）** | **立即改走 VC 筛选** | 第一时间问领导出图方式；若要求做 ILC，**直接回复“只剩两天了，时间来不及”**，改用 VC 筛选 S 号套历史参考图 [已验证] |
| **老 EU 伦茨（RS-X）或 ODM 特例单** | **按历史参考图 + VC** | 老 EU 无成熟 ILC 模板；ODM 默认空点 `0110`/`0120`，仅凭正式通知放单 [已验证] |

```callout warn 紧急项目交接真实话术（南宁 20577407 案例）
看到 SAP Cockpit 的 `delay` 仅剩 2 天时，切勿硬扛摸索 ILC 导致延期。先问领导按国内合并 2 份图还是按 VC 放；若领导希望顺手练 ILC，直说工期不够需顺延或改走 VC，把风险前置透明化。[已验证]
```

## 三、阶段 0：EPLAN 2025 填料与防双挂 5 条前置铁律

打开 SAP 工具栏之前，必须在 EPLAN 工程内把以下 5 条铁律全部检查干净。漏掉任何一条，都会导致 ILC 报错、漏采购或重复采购。[已验证]

| 前置铁律 | 核心规则 | 常见大坑与纠正动作 | 状态 |
|---|---|---|---|
| **铁律 1：外部电缆无位置号** | 柜内/箱内/本机元件填 `+0451x`/`+0471x`/`+0400x`；**外部互联电缆位置代号必须留空** | 外部电缆错加 `+0451x` 会被错误导进电柜组 `E_0451X`，而非现场组 [已验证] | warn 必填/留空 |
| **铁律 2：开启 `Identifying`** | `Project properties → Structure → Device structure` 设 `Location designation = Identifying <0>` | 漏开此开关时无法写入位置代号，ILC 归组直接卡死 [已验证] | no 必开 |
| **铁律 3：电缆必填 `<31008>`** | 在电缆 `Parts → Part reference data` 填入 **`Subset / length <31008>`**（单位 m） | 漏填导致 SAP BOM 电缆数量为空或误按 `1 PC` 采购；同时防填成 149 m 这类单位误标 [已验证] | warn 必填长度 |
| **铁律 4：`Assign` 禁选父行** | ILC 第 4 步展开位置代号后，**只能选中下层具体物料行点 `Assign`** | 误选顶层位置行会被强写普通零件号，导致第 5 步绑定 L2 组失败 [已验证] | no 禁区 |
| **铁律 5：用 `BOM irrelevant` 防双挂** | 将与辅材包 **`851277209`** 重叠的端子/线耳，或机械侧已挂的 **`113968103`/`851244255`** 设为 `BOM irrelevant` | 不置灰会复现 `20577407` 的 9 项辅材双计或 `20543399` 的 4+4 双重采购 [已验证] | warn 防双挂 |

![阶段 0 实操：在 EPLAN 器件属性 Part 页签填写 SAP 料号、数量与电缆长度 <31008>](../assets/drawings/ilc-01-part-tab.png)

### 3.1 隔离开关 5 件套与端子排 6 件套防漏规范

依据《Parts list creation with EPLAN》，两类高频组件必须按完整套装填齐 `Parts` 页签：[已验证]

- **隔离开关 5 件套**（EU 单机或 UL 480V 加 `-1Q1 146662510` 时必查）：① 开关本体；② 端子保护罩；③ 门操作手柄；④ 延长操作杆；⑤ **截面 ≥25 mm² 单芯线鼻**。[已验证]
- **端子排 6 件套**（全柜端子排通用）：① 端子本体；② 端板（End plate）；③ 终端固定件；④ 保护罩；⑤ 单个端子标记卡；⑥ 端子排总标记卡。[已验证]

![EPLAN 隔离开关 5 件套填料示例：本体、保护罩、手柄、延长杆与 ≥25mm² 单芯线鼻缺一不可](../assets/drawings/ilc-12-isolator-parts.png)

![EPLAN 端子排 6 件套填料示例：端子、端板、终端固定件、保护罩、标记卡与端子排标记卡](../assets/drawings/ilc-13-terminal-parts.png)

## 四、阶段 1：进入 SAP 工具栏与激活 4PEP Filter

ILC 在 Citrix 环境的 EPLAN P8 2025（Update 4）内运行。操作前先激活过滤器：[已验证]

1. 打开已释放的 EPLAN 项目，确认顶部菜单存在 **`SAP`** 页签与 **`Master data`** 工具组。
2. 点击 `SAP → Filter`，打开 **`4PEP Connect Eplan Filter`** 窗口。
3. 核对并激活规则：`BHSAnlageSchema`、`EPLAN`、`Elektrotechnik`，仅抓取合规电气物料树。[已验证]

![阶段 1a：确认 Citrix EPLAN 顶部 SAP 页签与 Master data 工具栏可见](../assets/drawings/ilc-02-sap-toolbar.png)

![阶段 1b：配置并激活 4PEP Connect Eplan Filter 过滤规则](../assets/drawings/ilc-03-4pep-filter.png)

## 五、阶段 2：ILC 核心六步释放（严格顺序 1 → 6）

六步必须严格按顺序执行。跳步或倒序会污染位置代号，导致 SAP BOM 挂错物料组。[已验证]

```flow LR
(1 打开物料管理) -> [2 设 BOM irrelevant] -> [3 绑定 SO 与 Item]
[3 绑定 SO 与 Item] -> [4 下层物料 Assign] -> [5 绑定 L2 组并退出]
[5 绑定 L2 组并退出] -> [6 查色并 Create BOM] -> (完成写入 SAP)
```

```steps
1 打开物料管理: 点 SAP → Material management (Bom-oriented)；弹出 Error 窗属正常，直接点 OK。
2 设 BOM irrelevant: 将非本单位置、机械双挂件或辅材包重叠项设为 BOM irrelevant 置灰。
3 绑定 SO 与 Item: 点 Assign SO Position / BOM，填订单号与 Item → Read → Apply (without material)。
4 下层物料 Assign: 展开位置代号，仅选下层物料行（严禁选父行），点 Assign 同步料号。
5 绑定 L2 组并退出: 选顶层位置行 → Assign SO Material → 绑 E_0451X 等 L2 组 → 点 Terminate process。
6 查色并 Create BOM: 点 Bill of materials → Legend on/off 查红绿蓝变更 → 确认无误后 Create BOM。
```

### 第 1 步：打开 `Material management (Bom-oriented)`

点击 `SAP` 工具栏的 **`Material management (Bom-oriented)`**。加载时弹出 `Error` 窗口（提示同 DT 存在多个 main functions）属正常现象，直接点 **`OK`** 进入。[已验证]

![ILC 第 1 步：打开 Material management 弹出 Error 窗口属正常现象，直接点 OK](../assets/drawings/ilc-04-normal-error.png)

### 第 2 步：用 `BOM irrelevant` 置灰无关件与防双挂件

选中不导入当前 BOM 的外围位置（如 `13511`）、机械已挂件（`113968103`/`851244255`）或与 `851277209` 重复的辅材行，点击 **`BOM irrelevant`** 置灰；误操作时点 **`BOM relevant`** 恢复。[已验证]

![ILC 第 2 步：将不导入 SAP BOM 的位置代号或重复行设为 BOM irrelevant 置灰](../assets/drawings/ilc-05-bom-irrelevant.png)

### 第 3 步：绑定订单号与 Item（`Assign SO Position / BOM`）

选中待导入位置行，点 **`Assign SO Position / BOM`**。输入订单号与 Item（RS5=`000801`，RS1=`002201`），依次点 **`Read`** → **`Apply (without material)`**。填错时右键 **`Remove SO position descending`** 清空重绑。[已验证]

![ILC 第 3 步：在 Choose Sales Order 填订单号与 Item，点 Read 后选 Apply (without material)](../assets/drawings/ilc-06-choose-so.png)

### 第 4 步：仅选下层物料同步料号（`Assign`）

展开已绑定位置代号，**只选中下层实物物料行，严禁勾选顶层位置代号父行**，点击 **`Assign`** 同步 `SAP Material number`。同时确认铝面板 `851165874/875/876` 与按钮套装未遗漏。[已验证]

![ILC 第 4 步：展开位置代号后仅选中下层物料行点 Assign，绝不选顶层位置行](../assets/drawings/ilc-07-assign-pn.png)

### 第 5 步：绑定 L2 电气组（`Assign SO Material`）并退出

选中顶层位置行，点 **`Assign SO Material`**，按 [15 页 8 大组映射](15-SAP_BOM双模式架构与料号避坑.html) 绑定至 `E_0451X`、`E_0471X`、`E_0441X` 或 `E031RS0001`。全部绑完后，**务必点击右下角 `Terminate process`** 退出。[已验证]

![ILC 第 5 步：在 Assign SO Material 绑定 L2 电气组，完成后点击右下角退出流程按钮](../assets/drawings/ilc-08-assign-so-mat.png)

### 第 6 步：核对变更颜色并 `Create BOM`

返回点 **`Bill of materials`** 打开预览窗口。先点 **`Legend on/off`** 查红/绿/蓝变更标记，核对行数、料号、数量与单位无误后，点击 **`Create BOM`** 写入 SAP。[已验证]

![ILC 第 6 步：在 Bill of materials 点 Legend on/off 核对变更颜色，无误后点 Create BOM](../assets/drawings/ilc-09-create-bom.png)

### 5.1 点 `Create BOM` 前 P88 六项速查

1. 每个需导入位置均已填妥正确 `SO` 与 `SO pos.`（Item）。
2. 所有下层物料均已生成 `SAP Material number`，顶层父行未误挂料号。
3. 所有非本单件、机械双挂件与辅材重复项均已 `BOM irrelevant` 置灰。
4. 每个导入位置均已绑妥 L2 电气组，且已点 `Terminate process` 正常退出。
5. 已核查铝面板（`851165874/875/876`）与带灯按钮套装完整，未拆散漏件。
6. 已点 `Legend on/off` 查色，确认无意外红删、无异常大米数电缆。[已验证]

## 六、阶段 3：多 Item 映射与端子排导出过滤

### 6.1 一图多 Item 映射（`2201~0801` 分位释放）

同一 EPLAN 工程覆盖不同 SAP Item 时，在 `Assign SO Position / BOM` 按位置代号分别映射对应 Item。严禁全选顶层绑到同一 Item。[已验证]

![特种操作 1：同一 EPLAN 图纸内按位置代号分别映射到多个 SAP Item 号](../assets/drawings/ilc-10-multi-item.png)

### 6.2 端子排物料表导出过滤设置

导出端子排物料清单时，进 **`Devices → Bill of Materials → Settings`**，**取消勾选 `Wire harness assembly parts`，其余选项全部勾选**，防止混入线束装配件造成重复采购。[已验证]

![特种操作 2：在 Devices → Bill of Materials → Settings 取消勾选 Wire harness assembly parts，其余全选](../assets/drawings/ilc-11-terminal-export.png)

## 七、全库唯一《出图与 BOM 释放终验放行清单》

本表是 RS 电气出图与 SAP BOM 释放的唯一终验门。状态定义：`ok 必查` 为常规硬项，`warn 红线` 为高危项，`no 禁区` 为触碰即驳回禁令。[已验证]

| 关卡 | 核查项 | 具体验收标准与依据 | 发现异常如何处置 | 状态 |
|---|---|---|---|---|
| 1 身份图框 | 订单身份 8 字段与冲突清零 | SO、Item、客户、Code Word、图号、P 号、门幅、手性与 `VA03` 及配置表 100% 一致 [已验证] | 冲突（如 `20554944` C1、`TIA` 错标）立即停线澄清 | warn 红线 |
| 1 身份图框 | 系统电压 vs 器件额定 | 380V/480V 同步改铭牌（PDF p.2）与 `=DEX/500`；`1000` 变频器额定 400V 不误改 [已验证] | 误改须还原；480V UL 同步核对 AWG 与 Class CC | ok 必查 |
| 1 身份图框 | 旧项目残留文本清零 | `Ctrl+F` 全工程搜旧 SO、旧客户、旧 Code Word、旧图号，0 命中 [已验证] | 回源图与项目属性修正，禁在 PDF 修字 | no 禁区 |
| 2 合并/五台 | 国内合并四硬改 / 国外五台唯一 | 国内位置改 `X` + 电缆标 `A/B/C` 加框 + 5 P 号挂齐 + `Item` 删空；国外五台唯一项全独立 [已验证] | 用结构适配批量映射并复查 `&BUSV`/`&WRE` | warn 红线 |
| 2 合并/五台 | `MP31` 地轨归属与 Item 倒序 | 图框只写 `MM31` 不写 `MP31` 但挂齐 RST P 号；BOM 确认 `002201=RS1 ~ 000801=RS5` [已验证] | 逐台核对封面 Item 与 SAP BOM B1 抬头 | ok 必查 |
| 3 安全架构 | 四套安全架构对号入座 | A1（`302K1+310`）、A2（Danfoss `1000.7` 端子 `37` 无 `310`）、B（`300K1+800`）、C（TwinSAFE） [已验证] | 严禁混套或给 Danfoss 留空 `310`/孤立中断点 | warn 红线 |
| 3 安全架构 | `-XES`、`-XNOTRST` 与评估红线 | `-XNOTRST` 核 `1↔2`/`3↔4`；无评估报告绝不写 `PLd`/`SIL2`；删扫描仪必留风险评价 [已验证] | 缺风险评价不得删扫描仪或放行 | no 禁区 |
| 4 阀与 IO | `1130~1134` 上下一致与光耦落点 | 底部阀门注释与顶部 PLC IO 100% 吻合；FA 8 光耦落 `1130K1~K4`/`1132K1~K4` [已验证] | 写反一律按顶部 PLC IO 立即修正 | warn 红线 |
| 4 阀与 IO | 模拟量、K11/K13 与拉绳核对 | `EL3074`（`851216112/851215201`）；`K11` RRC/LDC；`K13 EL1409` 偶数点；拉绳跟机械 BOM [已验证] | 以原理图实图与机械 BOM 为准 | ok 必查 |
| 5 BOM 对账 | 高危料号、面板与双挂清零 | 核 `274699400`、呆滞 1:1 替换、铝面板 `851165874/875/876`；清 `851277209` 9 项双计与 `113968103`/`851244255` 4+4 双挂 [已验证] | 双计项置 `BOM irrelevant` 或提变更剔除 | warn 红线 |
| 5 自动报表 | 严禁手改自动报表 | `&CON`、`&WRE`、`&PLCV`、`&LAY` 全部由源图再生，`Check project` 零硬错，封面页数 = PDF 页数 [已验证] | 见手改痕迹一律退回源图重新生成 | no 禁区 |
| 6 ILC 释放 | 前置五铁律与 P88 六项 | 外部电缆无位置号、`Identifying`、`<31008>`、5/6 件套、`Assign` 禁选父行、`Terminate process`、查色 `Create BOM` [已验证] | 填错 SO/Item 用 `Remove SO position descending` 回退 | ok 必查 |

{table sort filter}

## 相关页面

- [13 SV 到 EPLAN 改图四落点矩阵](13-SV到EPLAN改图四落点矩阵.html)
- [14 EPLAN P8 2025 改图 SOP 与双单实战](14-EPLAN_P8_2025改图SOP与双单实战.html)
- [15 SAP BOM 双模式架构与料号避坑](15-SAP_BOM双模式架构与料号避坑.html)
- [17 典型项目案例库](17-典型项目案例库.html)
- [18 勘误台账与现场排故](18-勘误台账与现场排故.html)
- [19 一页速查卡与 30 天实战训练](19-一页速查卡与30天实战训练.html)
- [返回知识库首页](index.html)

## 待确认项

- BOM 经 ILC 释放后若再遇 SV 变更改图，ILC 界面 `Change number` 变更号修订标准流程待部门补充书面 SOP。[待确认]
- 国内合并出图（位置号改 `X`）后在 ILC 绑定多台 SAP Item 的最终实操模板，待绍兴与南宁项目总结固化。[待确认]
