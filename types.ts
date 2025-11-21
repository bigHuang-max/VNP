export enum Stage {
  ModelConstruction = 0,  // Subcutaneous tumor inoculation
  Injection = 1,          // Tail vein injection
  Biodistribution = 2,    // IVIS Imaging (Liver/Spleen -> Tumor)
  ExVivoImaging = 3,      // Organ extraction (Ex vivo analysis)
  DeepPenetration = 4,    // Microscopic view of tumor penetration
  ImmuneActivation = 5,   // T-cell infiltration
  TherapeuticEfficacy = 6 // Tumor regression
}

export interface SimulationState {
  stage: Stage;
  isPlaying: boolean;
}

export interface ChartDataPoint {
  day: number;
  PBS: number;
  VNP: number;
  ApDC: number;
  Synergistic: number; // VNP@ApDC
}