import { ChartDataPoint } from './types';

export const STEPS = [
  {
    title: "步骤 1：小鼠肿瘤模型构建",
    description: "选取 C57BL/6 或 裸鼠，在右侧胁腹皮下注射 KPC1199 或 Miapaca-2 胰腺癌细胞。待肿瘤生长至约 100 mm³ 时开始实验。",
    detail: "文献依据：Methods - Xenograft model / Syngeneic model"
  },
  {
    title: "步骤 2：尾静脉注射给药",
    description: "通过尾静脉注射 (i.v.) 给予 1×10⁷ CFU 的 VNP@ApDC (负载药物的细菌)。对照组注射 PBS、单独细菌或单独药物。",
    detail: "文献依据：Figure 3a - Treatment protocol"
  },
  {
    title: "步骤 3：活体成像追踪 (IVIS)",
    description: "利用 Lux 发光基因标记细菌。注射后 24小时，信号主要在肝脾；48小时后肝脾信号减弱；72小时信号在肿瘤处特异性高度富集。",
    detail: "文献依据：Figure 3a, 3b - Biodistribution over time"
  },
  {
    title: "步骤 4：离体器官成像 (Ex Vivo)",
    description: "处死小鼠取出器官（心、肝、脾、肺、肾、肿瘤）。成像证实细菌主要在肿瘤中定植，而在正常器官中被清除，安全性良好。",
    detail: "文献依据：Figure 3c, 3f - Organ bio-distribution"
  },
  {
    title: "步骤 5：肿瘤深层渗透机制",
    description: "显微镜观察肿瘤切片：单独的药物 (ApDC) 仅停留在肿瘤边缘。而 VNP@ApDC 利用细菌的缺氧趋化性和鞭毛，携带药物深入肿瘤核心。",
    detail: "文献依据：Figure 4a, 4b - Deep penetration in tumor spheroids"
  },
  {
    title: "步骤 6：免疫激活 (冷肿瘤变热)",
    description: "免疫组化分析显示，治疗组肿瘤内部 CD4+ 和 CD8+ T细胞显著增加。细菌定植破坏了免疫抑制微环境。",
    detail: "文献依据：Figure 4c, 4d, 4e - Immune cell infiltration"
  },
  {
    title: "步骤 7：治疗结果评估",
    description: "监测 30 天。VNP@ApDC 组小鼠肿瘤显著缩小甚至消失，体重无明显下降，生存期显著延长。",
    detail: "文献依据：Figure 5/6/7 - Tumor volume & Survival curves"
  }
];

// Data corresponding to Figure 5a and 5h
export const SURVIVAL_DATA: ChartDataPoint[] = [
  { day: 0, PBS: 100, VNP: 100, ApDC: 100, Synergistic: 100 },
  { day: 10, PBS: 100, VNP: 100, ApDC: 100, Synergistic: 100 },
  { day: 20, PBS: 60, VNP: 80, ApDC: 80, Synergistic: 100 },
  { day: 30, PBS: 20, VNP: 50, ApDC: 40, Synergistic: 100 },
  { day: 40, PBS: 0, VNP: 20, ApDC: 10, Synergistic: 100 },
  { day: 50, PBS: 0, VNP: 0, ApDC: 0, Synergistic: 100 },
];

export const TUMOR_VOLUME_DATA = [
  { day: 0, PBS: 100, VNP: 100, ApDC: 100, Synergistic: 100 },
  { day: 3, PBS: 180, VNP: 150, ApDC: 160, Synergistic: 120 },
  { day: 6, PBS: 350, VNP: 220, ApDC: 240, Synergistic: 110 },
  { day: 9, PBS: 600, VNP: 350, ApDC: 380, Synergistic: 80 },
  { day: 12, PBS: 900, VNP: 500, ApDC: 550, Synergistic: 40 },
  { day: 15, PBS: 1200, VNP: 650, ApDC: 700, Synergistic: 10 },
];