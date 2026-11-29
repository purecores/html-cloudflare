---
template: doc
theme: blueprint
title: 18 · AZARIA 228 页页表（附录）
subtitle: 彩色版 228 页逐页对照；中英页描述、PDF 页序与 EPLAN 页号并列
source: AZARIA-20553680.pdf · Page list 228 条 · 彩色 EPLAN 2025 导出
---
本页是 AZARIA 彩色版 228 页的完整页表。PDF 页序从封面第 1 页连续编号；EPLAN 页号在每个文档类型内重新起号，可以重复。建页时按完整页名核对，不要按 PDF 页码推算。

> 彩色版 228 页，黑白版 234 页。差在 WRE 2 页、CON 4 页；电路页、PLCV、LAY 相同。本表用彩色版，因为器件、端子、线色以彩色版为准。

| 文档 | 页数 | PDF 页段 |
|---|---:|---|
| 封面 | 1 | 1–1 |
| 总体信息 &GEN | 7 | 2–8 |
| 电路图 &WDA | 99 | 9–107 |
| PLC 通道图 &PLCV | 19 | 108–126 |
| 总线图 &BUSV | 3 | 127–129 |
| 电缆图表 &WRE | 6 | 130–135 |
| 布置图 &LAY | 22 | 136–157 |
| 端子图表 &CON | 71 | 158–228 |

## 封面（1 页）

| PDF | EPLAN | 页描述 |
|---:|---|---|
| 1 | 1 | Title page / cover sheet 标题页/封页 |

## 总体信息 &GEN（7 页）

| PDF | EPLAN | 页描述 |
|---:|---|---|
| 2 | 2 | — |
| 3 | 3 | — |
| 4 | 4 | — |
| 5 | 5 | — |
| 6 | 6 | — |
| 7 | 7 | — |
| 8 | 8 | — |

## 电路图 &WDA（99 页）

| PDF | EPLAN | 高层 | 功能组 | 柜 | 页描述 |
|---:|---|---|---|---|---|
| 9 | 10 | ==GEN | =MPS | +13501 | Main Power Supply 主电源 |
| 10 | 12 | ==GEN | =MPS | +13501 | PE termianl for rail connect 接地端子排为导轨连接 |
| 11 | 25 | ==GEN | =MPS | +13511 | grounding connect 接地连接 |
| 12 | 26 | ==GEN | =MPS | +13511 | PE terminal PE端子 |
| 13 | 31 | ==GEN | =MPS | +13531 | grounding connect 接地连接 |
| 14 | 32 | ==GEN | =MPS | +13531 | PE terminal PE端子 |
| 15 | 51 | ==GEN | =LVS | +13501 | main power supply for HQ1 |
| 16 | 52 | ==GEN | =LVS | +13501 | main power supply for HQ1 |
| 17 | 61 | ==GEN | =LVS | +13501 | main contactor for knife bar controllers (HQ1) |
| 18 | 70 | ==GEN | =LVS | +13511 | 400VAC power distribution 电源分配 400VAC |
| 19 | 75 | ==GEN | =LVS | +13511 | 400VAC for air conditioner (ICON) 空调 (新外观) 400VAC |
| 20 | 81 | ==GEN | =LVS | +13531 | 400VAC power distribution 电源分配 400VAC |
| 21 | 101 | ==GEN | =DCV | +13511 | 24VDC power supply (Driver) |
| 22 | 105 | ==GEN | =DCV | +13511 | 24VDC power supply 电源提供 24VDC |
| 23 | 106 | ==GEN | =DCV | +13511 | 24VDC power supply 电源提供 24VDC |
| 24 | 107 | ==GEN | =DCV | +13511 | 24VDC power supply 电源提供 24VDC |
| 25 | 108 | ==GEN | =DCV | +13511 | 24VDC power supply 电源提供 24VDC |
| 26 | 131 | ==GEN | =DCV | +13531 | 24VDC power supply 电源提供 24VDC |
| 27 | 201 | ==GEN | =ACV | +13501 | 230VAC power supply - HQ1 电源提供 230VAC - HQ1 |
| 28 | 215 | ==GEN | =ACV | +13501 | external power connect - HQ1 外部电源连接 - HQ1 |
| 29 | 251 | ==GEN | =SCC | +13501 | cooling fan 冷却风扇 |
| 30 | 255 | ==GEN | =SCC | +13531 | air conditioner 13515 空调 13515 |
| 31 | 281 | ==GEN | =RLS | +13501 | cabinet light 13505 电箱照明灯 13505 |
| 32 | 289 | ==GEN | =RLS | +13511 | cabinet light 13545 电箱照明灯 13545 |
| 33 | 292 | ==GEN | =RLS | +13511 | feedback from 400VAC switch 反馈从 交换机 400VAC |
| 34 | 295 | ==GEN | =RLS | +13511 | service socket 服务插座 |
| 35 | 297 | ==GEN | =RLS | +13511 | AOC light AOC灯 |
| 36 | 282 | ==GEN | =RLS | +13531 | cabinet light 13515 电箱照明灯 13515 |
| 37 | 301 | ==GEN | =STE | +13511 | main module for internal estop 内部急停主模块 |
| 38 | 305 | ==GEN | =STE | +13511 | main module for controller sto |
| 39 | 321 | ==GEN | =STE | +13511 | safety door - infeed 安全门 进纸侧 - |
| 40 | 322 | ==GEN | =STE | +13511 | safety door - outfeed 安全门 出纸侧 - |
| 41 | 323 | ==GEN | =STE | +13511 | safety door - waste 安全门 排废 - |
| 42 | 325 | ==GEN | =STE | +13511 | Tool Limit Switch 工具限位 |
| 43 | 327 | ==GEN | =STE | +13511 | realy for safety door |
| 44 | 335 | ==GEN | =STE | +13531 | STO (HQ1) |
| 45 | 380 | ==GEN | =STE | +13715 | operating button - estop 操作按钮 急停 - |
| 46 | 401 | ==GEN | =PLC | +13511 | BECKHOFF PLC overview 倍福PLC总览 |
| 47 | 402 | ==GEN | =PLC | +13511 | power for BECKHOFF PLC - 401A1-K1 倍福PLC电源 - 401A1-K1 |
| 48 | 405 | ==GEN | =PLC | +13511 | BECKHOFF IO overview 倍福IO总览 |
| 49 | 407 | ==GEN | =PLC | +13511 | power for BECKHOFF IO card - 405A1-K1 |
| 50 | 408 | ==GEN | =PLC | +13511 | power for BECKHOFF IO card - 405A1-K3 |
| 51 | 411 | ==GEN | =PLC | +13511 | BECKHOFF switch 倍福开关 |
| 52 | 412 | ==GEN | =PLC | +13511 | EntherNET switch 倍福开关 |
| 53 | 420 | ==GEN | =PLC | +13531 | Enthert switch 倍福开关 |
| 54 | 427 | ==GEN | =SDC | +13531 | control unit CU 320-2 |
| 55 | 503 | ==GEN | =DEX | +13511 | 13511 - > 13531 13511 - > 13531 |
| 56 | 504 | ==GEN | =DEX | +13511 | 13511 - > 13531 13511 - > 13531 |
| 57 | 505 | ==GEN | =DEX | +13511 | 13511 - > 13531 13511 - > 13531 |
| 58 | 510 | ==GEN | =DEX | +13511 | 13545 - > 02511(e-stop) 02511(急停) 13545 - > |
| 59 | 525 | ==GEN | =DEX | +13511 | 13545 - > 12511(e-stop) 12511(急停) 13545 - > |
| 60 | 540 | ==GEN | =DEX | +13511 | 13545 - > 15511(e-stop) 15511(急停) 13545 - > |
| 61 | 551 | ==GEN | =DEX | +13511 | 13545 - > 18619(exchange) 18619(交互信号) 13545 - > |
| 62 | 552 | ==GEN | =DEX | +13511 | 13545 - > 18619(exchange) 18619(交互信号) 13545 - > |
| 63 | 570 | ==GEN | =DEX | +13715 | operating button 13715 <-> 13545 操作按钮 13715 <-> 13545 |
| 64 | 572 | ==GEN | =DEX | +13715 | operating button 13715 <-> 13545 操作按钮 13715 <-> 13545 |
| 65 | 575 | ==GEN | =DEX | +13715 | operating button 13715 <-> 13545 操作按钮 13715 <-> 13545 |
| 66 | 601 | ==GEN | =OIL | +13511 | oil pump power supply 油泵电源连接 |
| 67 | 605 | ==GEN | =OIL | +13511 | oil pump power control 油泵电源控制 |
| 68 | 610 | ==GEN | =OIL | +13511 | oil return pump control |
| 69 | 701 | ==GEN | =VEL | +13511 | laser measuring unit - HQ1 激光测速装置 - HQ1 |
| 70 | 702 | ==GEN | =VEL | +13511 | relay for laser measuring unit - HQ1 |
| 71 | 703 | ==GEN | =VEL | +13511 | relay for laser measuring unit - HQ1 |
| 72 | 721 | ==GEN | =VEL | +13511 | pulse distribution - knife bar speed (HQ1) |
| 73 | 750 | ==GEN | =SPD | +13511 | splice detection 纸板接头检测 |
| 74 | 1010 | ==HQ1 | =RLS | +13531 | charge/discharge contactor 充电/放电 接触器 |
| 75 | 1015 | ==HQ1 | =RLS | +13531 | Main contactor control |
| 76 | 1031 | ==HQ1 | =RLS | +13531 | charge unit (OS controller) |
| 77 | 1032 | ==HQ1 | =RLS | +13531 | charge unit (DS controller) |
| 78 | 1090 | ==HQ1 | =INF | +13511 | HQ1 infeed roll up/down 进纸辊 上升/下降 HQ1 |
| 79 | 1100 | ==HQ1 | =INF | +13531 | infeed roll controller 进纸辊驱动器 |
| 80 | 1171 | ==HQ1 | =INF | +13033 | measuring roll encoder 测量辊编码器 |
| 81 | 1190 | ==HQ1 | =INF | +13033 | paper jam sensor - infeed 堵纸检测传感器 进纸侧 - |
| 82 | 1193 | ==HQ1 | =INF | +13033 | load pressure 压力 |
| 83 | 1195 | ==HQ1 | =INF | +13033 | messuring roll and infeed roll pressure control 测量辊和进纸辊压力控制 |
| 84 | 1251 | ==HQ1 | =KNB | +13511 | HQ1 cut counter 剪切计数 HQ1 |
| 85 | 1255 | ==HQ1 | =KNB | +13511 | HQ1 cut impluse optocoupler 剪切脉冲光耦 HQ1 |
| 86 | 1257 | ==HQ1 | =KNB | +13511 | knife edge lubrication 刀润滑 |
| 87 | 1300 | ==HQ1 | =KNB | +13531 | Main controller (OS) |
| 88 | 1302 | ==HQ1 | =KNB | +13531 | Main controller (DS) |
| 89 | 1305 | ==HQ1 | =KNB | +13531 | knife bar encoder 刀辊编码器 |
| 90 | 1310 | ==HQ1 | =KNB | +13531 | SMC 20 for OS motor |
| 91 | 1312 | ==HQ1 | =KNB | +13531 | SMC 20 for DS motor |
| 92 | 1350 | ==HQ1 | =KNB | +13034 | proximity siwtch - cut impulse 接近开关 剪切脉冲 - |
| 93 | 1355 | ==HQ1 | =KNB | +13034 | temperature switch connect 温度开关连接 |
| 94 | 1380 | ==HQ1 | =KNB | +13034 | knife bar encoder 刀辊编码器 |
| 95 | 1390 | ==HQ1 | =KNB | +13040 | Main motor cooling system 刀辊编码器 |
| 96 | 1500 | ==HQ1 | =OUS | +13531 | outfeed belt 1 controller |
| 97 | 1502 | ==HQ1 | =OUS | +13531 | outfeed belt 2 controller |
| 98 | 1520 | ==HQ1 | =OUS | +13531 | Outfeed station gap control |
| 99 | 1571 | ==HQ1 | =OUS | +13531 | motor fan control |
| 100 | 1685 | ==HQ1 | =OUS | +13035 | Outfeed station gap control |
| 101 | 1691 | ==HQ1 | =OUS | +13035 | paper jam sensor - outfeed above |
| 102 | 1692 | ==HQ1 | =OUS | +13035 | paper jam sensor - outfeed below |
| 103 | 1695 | ==HQ1 | =OUS | +13035 | Steel Brush Control-outfeed |
| 104 | 1700 | ==HQ1 | =WEV | +13531 | waste discharge controller (OS) |
| 105 | 1702 | ==HQ1 | =WEV | +13531 | waste discharge controller (DS) |
| 106 | 1730 | ==HQ1 | =WEV | +13531 | reference proximity switch 参考点接近开关 |
| 107 | 1811 | ==HQ1 | =JAM | +13511 | Paper jam monitor - HQ1 |

## PLC 通道图 &PLCV（19 页）

| PDF | EPLAN | 高层 | 功能组 | 柜 | 页描述 |
|---:|---|---|---|---|---|
| 108 | 1 | ==GEN | =PLC | +13511 | PLC - 401A1-K1 PLC - 401A1-K1 |
| 109 | 5 | ==GEN | =PLC | +13511 | PLC - 405A1-K1 PLC - 405A1-K1 |
| 110 | 6 | ==GEN | =PLC | +13511 | PLC - 405A1-K3 PLC - 405A1-K3 |
| 111 | 10 | ==GEN | =PLC | +13511 | FDI200 - 405A1-K10 FDI - DI2806 401A1-K2 |
| 112 | 11 | ==GEN | =PLC | +13511 | FDI201 - 405A1-K11 |
| 113 | 12 | ==GEN | =PLC | +13511 | FDI202 - 405A1-K12 |
| 114 | 13 | ==GEN | =PLC | +13511 | FDI203 - 405A1-K13 |
| 115 | 20 | ==GEN | =PLC | +13511 | FDO - DO200 405A1-K20 FDO - DO200 405A1-K20 |
| 116 | 100 | ==GEN | =PLC | +13511 | DI 100- 405A1-K100 |
| 117 | 102 | ==GEN | =PLC | +13511 | DI 102 - 405A1-K102 DI 222 - 420A1-K3 |
| 118 | 104 | ==GEN | =PLC | +13511 | DI 104 - 405A1-K104 DI 104 - 405A1-K104 |
| 119 | 140 | ==GEN | =PLC | +13511 | DI 140 - 405A1-K140 DI 140 - 405A1-K140 |
| 120 | 200 | ==GEN | =PLC | +13511 | DO 100 - 405A1-K200 |
| 121 | 201 | ==GEN | =PLC | +13511 | DO 101 - 405A1-K201 |
| 122 | 202 | ==GEN | =PLC | +13511 | DO 102 - 405A1-K202 |
| 123 | 204 | ==GEN | =PLC | +13511 | DO 104 - 405A1-K204 |
| 124 | 400 | ==GEN | =PLC | +13511 | AQ 140 - 405A1-K400 |
| 125 | 500 | ==GEN | =PLC | +13511 | Encoder - 405A1-K500 |
| 126 | 501 | ==GEN | =PLC | +13511 | Encoder - 405A1-K501 |

## 总线图 &BUSV（3 页）

| PDF | EPLAN | 高层 | 功能组 | 柜 | 页描述 |
|---:|---|---|---|---|---|
| 127 | 1 | — | =BUSV | — | EtherCAT - PLC |
| 128 | 2 | — | =BUSV | — | Ethernet network |
| 129 | 10 | — | =BUSV | — | Drive-CliQ - Siemens controller |

## 电缆图表 &WRE（6 页）

| PDF | EPLAN | 高层 | 功能组 | 柜 | 页描述 |
|---:|---|---|---|---|---|
| 130 | 50 | — | — | — | Cable overview 电缆总览 |
| 131 | 51 | — | — | — | Cable overview 电缆总览 |
| 132 | 52 | — | — | — | Cable overview 电缆总览 |
| 133 | 53 | — | — | — | Cable overview 电缆总览 |
| 134 | 54 | — | — | — | Cable overview 电缆总览 |
| 135 | 55 | — | — | — | Cable overview 电缆总览 |

## 布置图 &LAY（22 页）

| PDF | EPLAN | 高层 | 功能组 | 柜 | 页描述 |
|---:|---|---|---|---|---|
| 136 | 2 | — | =LAY | — | machine layout (LHD) 机器布局 (LHD) |
| 137 | 10 | ==HQ1 | =LAY | +13501 | cabinet layout - 13505 电箱布局 - 13505 |
| 138 | 15 | ==HQ1 | =LAY | +13501 | base plate layout - 13505 底板布局 - 13505 |
| 139 | 20 | ==HQ1 | =LAY | +13501 | Enclosure legend : ==GEN=MPS+13501 HQ-10Q1 - ==GEN=LVS+13501 HQ-51F3 |
| 140 | 21 | ==HQ1 | =LAY | +13501 | Enclosure legend : ==GEN=LVS+13501 HQ-51F5 - =MPS+13501 HQ-XPER |
| 141 | 22 | ==HQ1 | =LAY | +13501 | Enclosure legend : =MPS+13501 HQ-XPER - ==GEN=LVS+13501 HQ-51F3 |
| 142 | 80 | ==HQ1 | =LAY | +13511 | cabinet layout - 13545 电箱布局 - 13545 |
| 143 | 85 | ==HQ1 | =LAY | +13511 | base plate layout - 13545 底板布局 - 13545 |
| 144 | 90 | ==HQ1 | =LAY | +13511 | Enclosure legend : ==HQ1=KNB+13511 HQ-1251K1 - ==GEN=DCV+13511 HQ-105F4 |
| 145 | 91 | ==HQ1 | =LAY | +13511 | Enclosure legend : ==GEN=DCV+13511 HQ-106F1 - ==GEN=STE+13511 HQ-301K1 |
| 146 | 92 | ==HQ1 | =LAY | +13511 | Enclosure legend : ==GEN=STE+13511 HQ-305K1 - ==GEN=PLC+13511 HQ-405A1-K201 |
| 147 | 93 | ==HQ1 | =LAY | +13511 | Enclosure legend : ==GEN=PLC+13511 HQ-405A1-K202 - =VEL+13511 HQ-XEB3 |
| 148 | 94 | ==HQ1 | =LAY | +13511 | Enclosure legend : ==GEN=PLC+13511 HQ-405A1-K501 - ==GEN=RLS+13511 HQ-297K6 |
| 149 | 40 | ==HQ1 | =LAY | +13531 | cabinet layout - 13515 电箱布局 - 13515 |
| 150 | 41 | ==HQ1 | =LAY | +13531 | Enclosure legend : ==HQ1=LAY+13531 HQ-40U1 - ==HQ1=INF+13531 HQ-1100T1 |
| 151 | 42 | ==HQ1 | =LAY | +13531 | Enclosure legend : ==HQ1=OUS+13531 HQ-1500T1 - =WEV+13531 HQ-SK4 |
| 152 | 43 | ==HQ1 | =LAY | +13531 | Enclosure legend : =WEV+13531 HQ-SK5 - =KNB+13531 HQ-XPX |
| 153 | 44 | ==HQ1 | =LAY | +13531 | Enclosure legend : =OUS+13531 HQ-XFAN - ==HQ1=RLS+13531 HQ-1032R2 |
| 154 | 45 | ==HQ1 | =LAY | +13531 | base plate layout - 13515 底板布局 - 13515 |
| 155 | 60 | ==HQ1 | =LAY | +13541 | cabinet layout - 13525(simplex) 电箱布局 13525(单层) - |
| 156 | 100 | ==HQ1 | =LAY | +13715 | operating panel - 13715 操作面板 - 13715 |
| 157 | 120 | ==HQ1 | =LAY | +13715 | Enclosure legend : ==HQ1=LAY+13715 HQ-100U1 - ==GEN=DEX+13715 HQ-575S6 |

## 端子图表 &CON（71 页）

| PDF | EPLAN | 高层 | 功能组 | 柜 | 页描述 |
|---:|---|---|---|---|---|
| 158 | 1 | — | — | +13501 | — |
| 159 | 2 | — | — | +13501 | =MPS+13501 HQ-XPE |
| 160 | 3 | — | — | +13501 | =MPS+13501 HQ-XPER |
| 161 | 4 | — | — | +13501 | =LVS+13501 HQ-X400 |
| 162 | 5 | — | — | +13501 | =LVS+13501 HQ-XHQ1.ON |
| 163 | 6 | — | — | +13501 | =LVS+13501 HQ-XMAINC1 |
| 164 | 7 | — | — | +13501 | =ACV+13501 HQ-X230V |
| 165 | 8 | — | — | +13501 | =ACV+13501 HQ-501XC |
| 166 | 9 | — | — | +13501 | =ACV+13501 HQ-511XLED |
| 167 | 10 | — | — | +13501 | =ACV+13501 HQ-531XLED |
| 168 | 11 | — | — | +13501 | =SCC+13501 HQ-XCC |
| 169 | 12 | — | — | +13501 | =SCC+13501 HQ-XFAN |
| 170 | 13 | — | — | +13501 | =RLS+13501 HQ-XLED |
| 171 | 14 | — | — | +13501 | =RLS+13501 HQ-XLIGHT |
| 172 | 100 | — | — | +13511 | — |
| 173 | 101 | — | — | +13511 | — |
| 174 | 102 | — | — | +13511 | — |
| 175 | 103 | — | — | +13511 | =MPS+13511 HQ-XPE |
| 176 | 104 | — | — | +13511 | =MPS+13511 HQ-XPER |
| 177 | 105 | — | — | +13511 | =LVS+13511 HQ-X400 |
| 178 | 106 | — | — | +13511 | =LVS+13511 HQ-515XC4 |
| 179 | 107 | — | — | +13511 | =LVS+13511 HQ-XMAINC1 |
| 180 | 108 | — | — | +13511 | =DCV+13511 HQ-X24D |
| 181 | 109 | — | — | +13511 | =DCV+13511 HQ-X24V |
| 182 | 110 | — | — | +13511 | =DCV+13511 HQ-X24V |
| 183 | 111 | — | — | +13511 | =DCV+13511 HQ-X24V |
| 184 | 112 | — | — | +13511 | =DCV+13511 HQ-515X24 |
| 185 | 113 | — | — | +13511 | =RLS+13511 HQ-X230V |
| 186 | 114 | — | — | +13511 | =RLS+13511 HQ-XLED |
| 187 | 115 | — | — | +13511 | =RLS+13511 HQ-XLIGHT |
| 188 | 116 | — | — | +13511 | =STE+13511 HQ-X715 |
| 189 | 117 | — | — | +13511 | =STE+13511 HQ-XDR1 |
| 190 | 118 | — | — | +13511 | =STE+13511 HQ-XDR3 |
| 191 | 119 | — | — | +13511 | =STE+13511 HQ-XTL |
| 192 | 120 | — | — | +13511 | =DEX+13511 HQ-X531 |
| 193 | 123 | — | — | +13511 | =DEX+13511 HQ-XCCC |
| 194 | 125 | — | — | +13511 | =DEX+13511 HQ-XESAS |
| 195 | 126 | — | — | +13511 | =DEX+13511 HQ-XESDF |
| 196 | 127 | — | — | +13511 | =DEX+13511 HQ-XESSR |
| 197 | 133 | — | — | +13511 | =INF+13511 HQ-SK |
| 198 | 134 | — | — | +13511 | =INF+13511 HQ-XEP1 |
| 199 | 135 | — | — | +13511 | =INF+13511 HQ-XEP2 |
| 200 | 136 | — | — | +13511 | =INF+13511 HQ-XEP3 |
| 201 | 137 | — | — | +13511 | =INF+13511 HQ-XFEED1 |
| 202 | 138 | — | — | +13511 | =INF+13511 HQ-XJAMI1 |
| 203 | 139 | — | — | +13511 | =KNB+13511 HQ-XCUT1 |
| 204 | 140 | — | — | +13511 | =KNB+13511 HQ-XLUB1 |
| 205 | 141 | — | — | +13511 | =KNB+13511 HQ-XTCO1 |
| 206 | 143 | — | — | +13511 | =OUS+13511 HQ-XJAMO1 |
| 207 | 144 | — | — | +13511 | =OUS+13511 HQ-XJAMO2 |
| 208 | 145 | — | — | +13511 | =OUS+13511 HQ-XJAMO3 |
| 209 | 146 | — | — | +13511 | =OUS+13511 HQ-XSTL |
| 210 | 147 | — | — | +13511 | =OIL+13511 HQ-XLUP |
| 211 | 148 | — | — | +13511 | =OIL+13511 HQ-XOIL |
| 212 | 149 | — | — | +13511 | =VEL+13511 HQ-XEB3 |
| 213 | 150 | — | — | +13511 | =VEL+13511 HQ-XLSV |
| 214 | 151 | — | — | +13511 | =VEL+13511 HQ-XVS |
| 215 | 200 | — | — | +13531 | — |
| 216 | 210 | — | — | +13531 | =MPS+13531 HQ-XPE |
| 217 | 211 | — | — | +13531 | =MPS+13531 HQ-XPER |
| 218 | 212 | — | — | +13531 | =LVS+13531 HQ-XCL |
| 219 | 213 | — | — | +13531 | =DCV+13531 HQ-X24D |
| 220 | 214 | — | — | +13531 | =SCC+13531 HQ-XCC |
| 221 | 215 | — | — | +13531 | =SCC+13531 HQ-XCE |
| 222 | 216 | — | — | +13531 | =RLS+13531 HQ-XDR |
| 223 | 217 | — | — | +13531 | =RLS+13531 HQ-XHQ1.ON |
| 224 | 218 | — | — | +13531 | =RLS+13531 HQ-XLED |
| 225 | 219 | — | — | +13531 | =DEX+13531 HQ-X511 |
| 226 | 224 | — | — | +13531 | =OUS+13531 HQ-XFAN |
| 227 | 401 | — | — | +13715 | — |
| 228 | 410 | — | — | +13715 | =STE+13715 HQ-X715 |

## 使用说明
| 项 | 规则 |
|---|---|
| PDF 页序 | 从封面第 1 页连续编号 |
| EPLAN 页号 | 每个文档类型内重新起号，可重复 |
| 唯一键 | 完整页名，不是页号 |
| 建页 | 按本页页名与描述逐行建，不跳号 |
| 核对 | 建完一页勾一行 |

## 导航
[← 上一页：17 术语与缩写](17-glossary.html) · [知识库首页](index.html) · [下一页：19 设计计算手册 →](19-design-calculations.html)
