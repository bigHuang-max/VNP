
import React from 'react';
import { Stage } from '../types';
import { Syringe } from 'lucide-react';

interface VisualStageProps {
  stage: Stage;
}

interface OrganProps {
  type: 'liver' | 'spleen' | 'tumor' | 'kidney' | 'heart' | 'lung';
  x: number;
  y: number;
  intensity?: number;
  label?: string;
}

const VisualStage: React.FC<VisualStageProps> = ({ stage }) => {
  
  // --- SVG Components ---

  // A stylized mouse profile
  const MouseBody = ({ className = "", opacity = 1 }: { className?: string; opacity?: number }) => (
    <g className={className} opacity={opacity}>
      {/* Body */}
      <path 
        d="M100,250 Q100,180 180,160 Q280,140 380,160 Q450,170 480,220 Q490,250 480,280 Q450,320 350,320 L150,320 Q100,320 100,250 Z" 
        fill="#f1f5f9" stroke="#94a3b8" strokeWidth="3" 
      />
      {/* Head/Nose */}
      <path d="M100,250 Q90,260 80,255 Q70,250 80,240 Q90,230 100,240" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="3" />
      {/* Ear */}
      <ellipse cx="130" cy="170" rx="10" ry="15" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" />
      {/* Eye */}
      <circle cx="110" cy="240" r="3" fill="#0f172a" />
      {/* Tail */}
      <path d="M480,260 Q550,260 580,300" fill="none" stroke="#fca5a5" strokeWidth="4" strokeLinecap="round" />
    </g>
  );

  const Organ: React.FC<OrganProps> = ({ type, x, y, intensity = 0, label }) => {
    // Heatmap color scale: 0=normal -> 1=yellow -> 2=red -> 3=purple (High signal)
    let color = "#e2e8f0"; // default organ color
    let stroke = "#cbd5e1";
    
    if (intensity > 0) {
        if (intensity <= 1) color = "#fef08a"; // Yellow
        else if (intensity <= 2) color = "#fca5a5"; // Red
        else color = "#a855f7"; // Purple
        stroke = color;
    }

    const paths = {
        liver: "M0,0 Q20,-10 40,0 Q50,20 30,30 Q10,30 0,0",
        spleen: "M0,0 Q15,-5 25,5 Q15,15 0,10 Q-5,5 0,0",
        tumor: "M0,0 Q25,-15 50,0 Q60,30 30,50 Q-10,30 0,0"
    };

    const renderShape = () => {
        switch (type) {
            case 'liver': return <path d={paths.liver} fill={color} stroke={stroke} strokeWidth="2" />;
            case 'spleen': return <path d={paths.spleen} fill={color} stroke={stroke} strokeWidth="2" />;
            case 'tumor': return <path d={paths.tumor} fill={color} stroke={stroke} strokeWidth="2" className={intensity >= 3 ? "animate-pulse" : ""} />;
            case 'kidney': return <ellipse cx="15" cy="10" rx="15" ry="10" fill={color} stroke={stroke} strokeWidth="2" />;
            case 'heart': return <path d="M10,5 Q15,-5 20,5 Q25,15 10,25 Q-5,15 0,5 Q5,-5 10,5" fill={color} stroke={stroke} strokeWidth="2" />;
            case 'lung': return <ellipse cx="10" cy="15" rx="10" ry="15" fill={color} stroke={stroke} strokeWidth="2" />;
            default: return null;
        }
    };

    return (
        <g transform={`translate(${x}, ${y})`}>
            {renderShape()}
            {label && <text x="10" y="-10" fontSize="12" fill="#475569" textAnchor="middle">{label}</text>}
        </g>
    );
  };

  const TumorMicroView = ({ penetrationLevel }: { penetrationLevel: 'surface' | 'deep' }) => (
    <g transform="translate(400, 200)">
        <circle cx="0" cy="0" r="140" fill="#fee2e2" stroke="#ef4444" strokeWidth="2" strokeDasharray="5,5" />
        <text x="0" y="-150" textAnchor="middle" fill="#991b1b" fontWeight="bold">肿瘤球体 (Tumor Spheroid)</text>
        
        {/* Core */}
        <circle cx="0" cy="0" r="60" fill="#fecaca" opacity="0.5" />
        <text x="0" y="0" textAnchor="middle" fontSize="12" fill="#7f1d1d" dy="4">缺氧核心 (Hypoxic Core)</text>

        {/* Bacteria / Drug Particles */}
        {penetrationLevel === 'surface' ? (
            <g>
                {/* Drug only at surface */}
                {[...Array(20)].map((_, i) => (
                    <circle key={i} cx={130 * Math.cos(i)} cy={130 * Math.sin(i)} r="4" fill="#ef4444" />
                ))}
                <text x="0" y="100" textAnchor="middle" fill="#ef4444" className="animate-bounce">单独药物 (ApDC): 仅限表面</text>
            </g>
        ) : (
            <g>
                {/* Bacteria penetrating deep */}
                {[...Array(15)].map((_, i) => {
                    const r = Math.random() * 60; // Inside core
                    const theta = Math.random() * 2 * Math.PI;
                    return (
                        <g key={i} transform={`translate(${r * Math.cos(theta)}, ${r * Math.sin(theta)})`}>
                            <ellipse rx="6" ry="3" fill="#22c55e" />
                            <circle cx="3" cy="-2" r="2" fill="#ef4444" />
                        </g>
                    );
                })}
                <text x="0" y="100" textAnchor="middle" fill="#166534" className="animate-bounce">VNP@ApDC: 深层渗透</text>
            </g>
        )}
    </g>
  );

  // --- Render Logic ---

  return (
    <div className="w-full h-full relative bg-white rounded-xl overflow-hidden border border-slate-200 shadow-inner">
      <svg viewBox="0 0 800 400" className="w-full h-full">
        
        {/* Background Grid */}
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#f1f5f9" strokeWidth="1"/>
          </pattern>
          <radialGradient id="glow">
                <stop offset="0%" stopColor="#a855f7" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#a855f7" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="800" height="400" fill="url(#grid)" />

        {/* STAGE 0: Model Construction */}
        {stage === Stage.ModelConstruction && (
            <g>
                <text x="400" y="50" textAnchor="middle" fontSize="20" fontWeight="bold" fill="#334155">步骤 1: 建立皮下肿瘤模型</text>
                <MouseBody />
                {/* Needle */}
                <g transform="translate(380, 220) rotate(-45)">
                   <rect x="0" y="-5" width="60" height="10" fill="#cbd5e1" />
                   <rect x="-20" y="-1" width="20" height="2" fill="#94a3b8" />
                   <text x="10" y="-15" fontSize="12" fill="#475569">KPC1199 细胞</text>
                </g>
                {/* Growing Tumor Animation */}
                <circle cx="420" cy="180" r="0" fill="#fca5a5" className="animate-[ping_3s_ease-out_infinite]">
                    <animate attributeName="r" values="0;20;25" dur="2s" fill="freeze" repeatCount="1" />
                </circle>
                <Organ type="tumor" x={400} y={160} intensity={1} label="肿瘤" />
            </g>
        )}

        {/* STAGE 1: Injection */}
        {stage === Stage.Injection && (
            <g>
                <text x="400" y="50" textAnchor="middle" fontSize="20" fontWeight="bold" fill="#334155">步骤 2: 尾静脉注射治疗</text>
                <MouseBody />
                <Organ type="tumor" x={400} y={160} intensity={1} />
                
                {/* Syringe at Tail */}
                <g transform="translate(580, 300) rotate(10)">
                    <Syringe x="0" y="0" size={40} color="#22c55e" />
                    <text x="50" y="20" fontSize="14" fill="#15803d" fontWeight="bold">VNP@ApDC</text>
                </g>

                {/* Particles traveling */}
                <circle cx="550" cy="280" r="4" fill="#22c55e">
                    <animate attributeName="cx" values="550;480;300;200" dur="1.5s" repeatCount="indefinite" />
                    <animate attributeName="cy" values="280;260;200;220" dur="1.5s" repeatCount="indefinite" />
                </circle>
            </g>
        )}

        {/* STAGE 2: Biodistribution (IVIS) */}
        {stage === Stage.Biodistribution && (
            <g>
                <text x="400" y="40" textAnchor="middle" fontSize="20" fontWeight="bold" fill="#334155">步骤 3: 体内生物分布 (IVIS)</text>
                
                {/* Timeline */}
                <text x="200" y="350" textAnchor="middle" fill="#64748b">24小时</text>
                <text x="400" y="350" textAnchor="middle" fill="#64748b">48小时</text>
                <text x="600" y="350" textAnchor="middle" fill="#64748b">72小时</text>

                {/* 3 Mice showing progression */}
                <g transform="translate(80, 100) scale(0.6)">
                    <MouseBody />
                    {/* Liver/Spleen High */}
                    <Organ type="liver" x={250} y={200} intensity={3} label="肝" /> 
                    <Organ type="spleen" x={300} y={180} intensity={3} label="脾" />
                    <Organ type="tumor" x={400} y={160} intensity={1} label="肿瘤" />
                </g>

                <g transform="translate(280, 100) scale(0.6)">
                    <MouseBody />
                    {/* Liver/Spleen Medium, Tumor Medium */}
                    <Organ type="liver" x={250} y={200} intensity={2} />
                    <Organ type="spleen" x={300} y={180} intensity={2} />
                    <Organ type="tumor" x={400} y={160} intensity={2} label="肿瘤" />
                </g>

                <g transform="translate(480, 100) scale(0.6)">
                    <MouseBody />
                    {/* Liver/Spleen Low, Tumor High */}
                    <Organ type="liver" x={250} y={200} intensity={0} />
                    <Organ type="spleen" x={300} y={180} intensity={0} />
                    <Organ type="tumor" x={400} y={160} intensity={3} label="肿瘤富集!" />
                    {/* Glow effect */}
                    <circle cx={420} cy={180} r={40} fill="url(#glow)" opacity="0.5" />
                </g>
            </g>
        )}

        {/* STAGE 3: Ex Vivo Imaging */}
        {stage === Stage.ExVivoImaging && (
            <g>
                <text x="400" y="40" textAnchor="middle" fontSize="20" fontWeight="bold" fill="#334155">步骤 4: 离体器官成像 (Ex Vivo)</text>
                <text x="400" y="70" textAnchor="middle" fontSize="14" fill="#64748b">处死小鼠，取出器官检测荧光强度</text>

                {/* Organs lined up */}
                <g transform="translate(100, 150)">
                    <Organ type="heart" x={0} y={0} intensity={0} label="心" />
                    <Organ type="liver" x={100} y={0} intensity={0} label="肝" />
                    <Organ type="spleen" x={200} y={0} intensity={0} label="脾" />
                    <Organ type="lung" x={300} y={0} intensity={0} label="肺" />
                    <Organ type="kidney" x={400} y={0} intensity={0} label="肾" />
                    
                    <g transform="translate(500, -10) scale(1.5)">
                        <Organ type="tumor" x={0} y={0} intensity={3} label="肿瘤" />
                    </g>
                </g>
                
                <rect x="80" y="220" width="600" height="100" fill="#f1f5f9" rx="10" />
                <text x="100" y="250" fontSize="14" fill="#334155">结论：</text>
                <text x="100" y="280" fontSize="14" fill="#475569">- 细菌/药物主要富集在肿瘤中。</text>
                <text x="100" y="300" fontSize="14" fill="#475569">- 正常器官（肝、肾）在 72h 后已无明显残留，表明系统毒性低。</text>
            </g>
        )}

        {/* STAGE 4: Deep Penetration */}
        {stage === Stage.DeepPenetration && (
            <g>
                <text x="200" y="40" textAnchor="middle" fontSize="18" fontWeight="bold" fill="#ef4444">对照组：游离 ApDC</text>
                <text x="600" y="40" textAnchor="middle" fontSize="18" fontWeight="bold" fill="#166534">实验组：VNP@ApDC</text>

                <g transform="translate(0, 50) scale(0.7)">
                    <TumorMicroView penetrationLevel="surface" />
                </g>
                
                <line x1="400" y1="50" x2="400" y2="350" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="5,5" />

                <g transform="translate(400, 50) scale(0.7)">
                    <TumorMicroView penetrationLevel="deep" />
                </g>
            </g>
        )}

        {/* STAGE 5: Immune Activation */}
        {stage === Stage.ImmuneActivation && (
            <g>
                <text x="400" y="40" textAnchor="middle" fontSize="20" fontWeight="bold" fill="#334155">步骤 6: 免疫激活 (T细胞浸润)</text>
                
                {/* Zoomed Tumor Section */}
                <circle cx="400" cy="220" r="120" fill="#1e293b" />
                
                {/* Tumor Cells dying */}
                <path d="M350,200 L370,220 L350,240" stroke="#ef4444" strokeWidth="2" />
                <path d="M450,200 L430,220 L450,240" stroke="#ef4444" strokeWidth="2" />
                
                {/* Bacteria */}
                <ellipse cx="400" cy="220" rx="10" ry="5" fill="#22c55e" className="animate-pulse" />

                {/* T Cells Attacking */}
                {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, i) => (
                    <g key={i} transform={`rotate(${deg} 400 220) translate(80, 0)`}>
                        <circle r="8" fill="#3b82f6" className="animate-bounce" style={{ animationDelay: `${i * 0.1}s` }} />
                        <text x="10" y="4" fontSize="10" fill="#3b82f6">CD8+</text>
                        <line x1="-10" y1="0" x2="-40" y2="0" stroke="#3b82f6" strokeWidth="2" strokeDasharray="2,2">
                             <animate attributeName="x2" values="-40;-70" dur="1s" repeatCount="indefinite" />
                        </line>
                    </g>
                ))}
                
                <text x="400" y="380" textAnchor="middle" fill="#475569">细菌定植 + 肿瘤裂解 -&gt; 募集 T 细胞攻击</text>
            </g>
        )}
        
      </svg>
    </div>
  );
};

export default VisualStage;
