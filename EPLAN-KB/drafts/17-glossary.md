---
template: doc
theme: blueprint
title: 17 · 术语与缩写
subtitle: 图纸、BOM、Checklist 里最常见的 60 个词
source: AZARIA 图纸 · BOM/20553680.xlsx · HQ-KB 12 术语表
---
同一个词在图纸、BOM 和 Checklist 里可能写法不同。本页统一叫法，遇到新词先回本页查。

## A 机型与结构
| 缩写 | 全称 | 含义 |
|---|---|---|
| HQ | High speed Cut-off | 高速横切机 |
| SQ | Simplex Cut-off | 单刀横切机 |
| KQ | Rotary shear | 旋转剪，历史机型 |
| Duplex | — | 双刀，两套刀辊 |
| Simplex | — | 单刀，一套刀辊 |
| CFK | Carbon fibre knife bar | 碳纤维刀梁 |
| LHD | Left hand drive | 左手机 |
| RHD | Right hand drive | 右手机 |
| OS / DS | Operating side / Drive side | 操作侧 / 传动侧 |
| AOC | Automatic order change | 自动换单 |
| CMC | Cut-to-mark control | 预印色标横切控制 |
| mpm | metres per minute | 米/分钟，车速 |

## B 功能组
| 代码 | 英文 | 中文 |
|---|---|---|
| MPS | Main Power Supply | 主电源进线 |
| LVS | 400VAC distribution | 400V 分配 |
| DCV | 24VDC power supply | 24V 电源 |
| ACV | 115/230VAC power supply | 230V 电源 |
| SCC | Cabinet cooling unit | 柜体冷却 |
| RLS | Release related parts | 复位、照明、接触器 |
| STE | Security related parts | 安全链与 STO |
| PLC | Programmable logic controller | 可编程控制器 |
| SDC | Simotion drive control | 驱动控制单元 |
| DEX | Data exchange | 整线信号交换 |
| OIL | Oil pump | 润滑油泵 |
| VEL | Cardboard speed | 纸板测速 |
| SPD | Splice detection | 拼接检测 |
| INF | Infeed roll | 进纸辊 |
| KNB | Knife bar | 刀辊 |
| OUS | Outfeed station | 出料站 |
| WEV | Waste discharge | 排废 |
| JAM | Paper jam monitor | 卡纸监测 |

## C 文档类型
| 代码 | 英文 | 中文 |
|---|---|---|
| GEN | General information | 总体信息 |
| WDA | Circuit diagram | 电路图 |
| PLCV | PLC overview | PLC 概览 |
| BUSV | Network summary | 网络概览 |
| WRE | Cable diagram | 电缆图 |
| CON | Terminal diagram | 端子图 |
| LAY | Layout | 布置图与箱柜清单 |

## D 订单与 BOM
| 缩写 | 含义 |
|---|---|
| SV | Sales specification，订单需求规格 |
| Checklist | SAP 特征值截图，15 项配置 |
| BOM | Bill of materials，物料清单 |
| 3401 | SAP 销售订单 BOM 导出文件 |
| ILC | EPLAN 的 SAP 释放接口，正式名 4PEP Connect Eplan |
| E_135xx | 按柜组织的电气装配包 |
| E_135xx_X | 柜内扩展包 |
| E042CO | 按总成挂接的现场电气包 |
| I042CO | 安装材料包 |
| E042CO00LP | 现场散件包 |
| LAY | 箱柜设备清单，七列 |

## E EPLAN 字段
| 术语 | 含义 |
|---|---|
| Full DT | 完整设备标识，含结构段 |
| Displayed DT | 页面显示的设备标识 |
| DT | Device tag，设备标签 |
| 主功能 | 设备的主符号所在功能 |
| 辅助功能 | 触点、端子等附属符号 |
| 交叉引用 | 器件与页列的互跳 |
| 中断点 | 跨页连接的成对符号 |
| 电位 | 同一电气节点的命名 |
| 页名 | 结构标识符 + HQ/页号 |
| 页描述 | 图框里的英文标题 |

## F 接口与安全
| 缩写 | 含义 |
|---|---|
| DF | Double facer，双面机 |
| SR | Slitter rewinder，纵切复卷 |
| AS | Automatic stacker，自动堆码机 |
| CCD | 摄像头检测接口 |
| KQ | 旋转剪接口 |
| DEX | 整线信号交换页 |
| STO | Safe torque off，安全扭矩切断 |
| FSoE | Fail-safe over EtherCAT |
| PLe | ISO 13849 性能等级 e |
| SIL 3 | IEC 62061 安全完整性等级 3 |
| PE | Protective earth，保护接地 |
| PNP | 传感器输出类型，高电平有效 |

## G 使用约定
| 写法 | 含义 |
|---|---|
| `&WDA==GEN=MPS+13501 HQ/10` | 完整页名 |
| `=MPS/+13501/10` | 功能组/柜号/页号 |
| `301.1` | 第 301 页第 1 列 |
| `-10Q1` | 设备标签 |
| `-XSPD` | 端子排 |
| `-W13366` | 电缆 |
| `I140.4` | PLC 过程位 |

> 本页只收高频词。图纸里的器件型号、物料号不在此列，回 BOM 查。

## 导航
[← 上一页：16 实战走查](16-walkthrough.html) · [知识库首页](index.html) · [下一页：18 AZARIA 228 页页表 →](18-appendix-pages.html)
