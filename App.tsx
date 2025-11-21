
import React, { useState, useEffect } from 'react';
import { STEPS, TUMOR_VOLUME_DATA, SURVIVAL_DATA } from './constants';
import { Stage } from './types';
import VisualStage from './components/VisualStage';
import { ChevronRight, ChevronLeft, Mouse, PlayCircle, PauseCircle, RotateCcw, TestTube2 } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const App: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  // 自动播放逻辑
  useEffect(() => {
    let interval: any;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentStep((prev) => {
          if (prev < STEPS.length - 1) {
            return prev + 1;
          } else {
            setIsPlaying(false); // 播放结束自动停止
            return prev;
          }
        });
      }, 5000); // 每一步停留5秒，给用户更多时间看图
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const handleNext = () => {
    if (currentStep < STEPS.length - 1) {
      setCurrentStep(prev => prev + 1);
      setIsPlaying(false); // 手动操作时暂停自动播放
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
      setIsPlaying(false);
    }
  };

  const togglePlay = () => {
    if (currentStep === STEPS.length - 1 && !isPlaying) {
      setCurrentStep(0); // 如果在最后一步，点击播放则重头开始
    }
    setIsPlaying(!isPlaying);
  };

  const stepData = STEPS[currentStep];
  const progress = ((currentStep + 1) / STEPS.length) * 100;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans">
      
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-amber-100 p-2 rounded-lg">
                <Mouse className="w-6 h-6 text-amber-700" />
            </div>
            <div>
                <h1 className="text-lg font-bold text-slate-900 leading-tight">胰腺癌 VNP@ApDC 小鼠体内实验模拟</h1>
                <p className="text-xs text-slate-500">可视化还原 Xiao et al. 2024 动物实验全流程</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
             <div className="hidden md:block text-sm text-right text-slate-500 font-mono">
                步骤 {currentStep + 1} / {STEPS.length}
             </div>
          </div>
        </div>
        {/* Progress Bar */}
        <div className="h-1 bg-slate-200 w-full">
            <div 
                className="h-full bg-amber-500 transition-all duration-500 ease-out relative"
                style={{ width: `${progress}%` }}
            >
                {isPlaying && (
                    <span className="absolute right-0 -top-1 w-2 h-2 bg-amber-400 rounded-full animate-ping" />
                )}
            </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-[calc(100vh-140px)]">
            
            {/* Left Column: Interactive Visual */}
            <div className="lg:col-span-2 flex flex-col gap-4 h-full">
                <div className="flex-grow bg-white rounded-2xl shadow-sm p-4 border border-slate-200 relative overflow-hidden">
                    
                    {/* Auto-play Indicator */}
                    {isPlaying && (
                        <div className="absolute top-4 right-4 z-20 bg-black/50 text-white text-xs px-2 py-1 rounded-full flex items-center gap-2 backdrop-blur-sm">
                            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                            实验进行中...
                        </div>
                    )}

                    {currentStep === Stage.TherapeuticEfficacy ? (
                        <div className="w-full h-full flex flex-col gap-4 p-4 animate-fade-in">
                            <h3 className="text-xl font-bold text-center mb-2 text-slate-800">最终治疗结果 (Figure 5 & 7)</h3>
                            <div className="grid grid-cols-2 gap-4 h-full pb-8">
                                <div className="h-full w-full bg-slate-50 p-2 rounded-xl border border-slate-100">
                                    <p className="text-center text-sm font-semibold mb-2 text-slate-600">A. 肿瘤体积变化</p>
                                    <ResponsiveContainer width="100%" height="90%">
                                        <LineChart data={TUMOR_VOLUME_DATA}>
                                            <CartesianGrid strokeDasharray="3 3" />
                                            <XAxis dataKey="day" label={{ value: '天数', position: 'insideBottom', offset: -5 }} />
                                            <YAxis label={{ value: '体积 (mm³)', angle: -90, position: 'insideLeft' }} />
                                            <Tooltip />
                                            <Legend wrapperStyle={{ fontSize: '10px' }} />
                                            <Line type="monotone" dataKey="PBS" name="对照组" stroke="#94a3b8" strokeWidth={2} dot={false} />
                                            <Line type="monotone" dataKey="Synergistic" name="VNP@ApDC" stroke="#ef4444" strokeWidth={3} />
                                        </LineChart>
                                    </ResponsiveContainer>
                                </div>
                                <div className="h-full w-full bg-slate-50 p-2 rounded-xl border border-slate-100">
                                    <p className="text-center text-sm font-semibold mb-2 text-slate-600">B. 小鼠生存曲线</p>
                                    <ResponsiveContainer width="100%" height="90%">
                                        <LineChart data={SURVIVAL_DATA}>
                                            <CartesianGrid strokeDasharray="3 3" />
                                            <XAxis dataKey="day" label={{ value: '天数', position: 'insideBottom', offset: -5 }} />
                                            <YAxis domain={[0, 100]} label={{ value: '生存率 %', angle: -90, position: 'insideLeft' }} />
                                            <Tooltip />
                                            <Line type="step" dataKey="PBS" name="对照组" stroke="#94a3b8" dot={false} />
                                            <Line type="step" dataKey="Synergistic" name="VNP@ApDC" stroke="#ef4444" strokeWidth={3} />
                                        </LineChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <VisualStage stage={currentStep} />
                    )}
                    
                    {/* Overlay Controls for Reset */}
                    <div className="absolute bottom-6 right-6 flex gap-2">
                        <button 
                            onClick={() => {
                                setCurrentStep(0);
                                setIsPlaying(false);
                            }}
                            className="p-2 bg-white/80 backdrop-blur rounded-full shadow hover:bg-white transition-colors text-slate-600 hover:text-slate-900"
                            title="重置实验"
                        >
                            <RotateCcw size={20} />
                        </button>
                    </div>
                </div>
            </div>

            {/* Right Column: Narrative & Controls */}
            <div className="flex flex-col h-full">
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 flex-grow flex flex-col justify-between">
                    <div>
                        <div className="mb-6">
                            <div className="flex justify-between items-start">
                                <span className="inline-block px-3 py-1 bg-amber-50 text-amber-700 rounded-full text-xs font-semibold uppercase tracking-wide mb-3 border border-amber-100">
                                    实验阶段 {currentStep + 1}
                                </span>
                            </div>
                            <h2 className="text-2xl font-bold text-slate-900 mb-4">{stepData.title}</h2>
                            <p className="text-slate-600 text-lg leading-relaxed">
                                {stepData.description}
                            </p>
                        </div>

                        {/* Scientific Context Box */}
                        <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 text-sm">
                            <h4 className="font-semibold text-slate-700 mb-2 flex items-center gap-2">
                                <TestTube2 size={16} />
                                实验细节 & 论文数据
                            </h4>
                            <p className="text-slate-600 italic mb-2">
                                {stepData.detail}
                            </p>
                            <div className="h-px bg-slate-200 my-2"></div>
                            <ul className="space-y-2 text-slate-600 list-disc list-inside">
                                {currentStep === Stage.ModelConstruction && (
                                    <li>选用 <strong>KPC1199</strong> (鼠源性) 或 <strong>Miapaca-2</strong> (人源性) 细胞系。</li>
                                )}
                                {currentStep === Stage.Injection && (
                                    <li>VNP20009 是一种减毒沙门氏菌，具有天然的肿瘤靶向性。</li>
                                )}
                                {currentStep === Stage.Biodistribution && (
                                    <li><strong>IVIS 成像原理：</strong> 细菌携带 Lux 操纵子，可自发产生生物发光，无需注射底物。图 3 显示细菌最初被肝脾捕获，但随后在肿瘤缺氧区大量增殖。</li>
                                )}
                                {currentStep === Stage.ExVivoImaging && (
                                    <li><strong>体外/离体实验 (Ex vivo)：</strong> 补充证实了 IVIS 的结果。即使在免疫功能正常的 C57 小鼠中，细菌也能在肿瘤中定植，且不引起全身感染。</li>
                                )}
                                {currentStep === Stage.DeepPenetration && (
                                    <li>图 4 共聚焦显微镜结果：VNP@ApDC (绿色+红色) 距离肿瘤边缘 &gt;1000μm，而单独药物 (红色) 仅在 &lt;30μm 处。</li>
                                )}
                                {currentStep === Stage.ImmuneActivation && (
                                    <li><strong>机制：</strong> 细菌感染 + 药物化疗 -&gt; 免疫原性细胞死亡 (ICD) -&gt; 激活树突状细胞 -&gt; 募集 T 细胞。</li>
                                )}
                                {currentStep === Stage.TherapeuticEfficacy && (
                                    <li>所有小鼠在实验期间体重稳定，说明治疗耐受性良好。VNP@ApDC 组实现了最佳的抑瘤效果。</li>
                                )}
                            </ul>
                        </div>
                    </div>

                    {/* Navigation Controls */}
                    <div className="mt-8 flex flex-col gap-3">
                        {/* Main Play/Pause Button */}
                        <button 
                            onClick={togglePlay}
                            className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-lg transition-all shadow-md ${
                                isPlaying 
                                ? 'bg-amber-100 text-amber-700 hover:bg-amber-200'
                                : 'bg-amber-600 text-white hover:bg-amber-700 hover:shadow-lg hover:-translate-y-0.5'
                            }`}
                        >
                            {isPlaying ? (
                                <>
                                    <PauseCircle size={24} /> 暂停实验
                                </>
                            ) : (
                                <>
                                    <PlayCircle size={24} /> {currentStep === STEPS.length - 1 ? '重置并开始' : '自动演示全过程'}
                                </>
                            )}
                        </button>

                        <div className="flex items-center justify-between gap-4">
                            <button 
                                onClick={handlePrev}
                                disabled={currentStep === 0}
                                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                                    currentStep === 0 
                                    ? 'bg-slate-100 text-slate-400 cursor-not-allowed' 
                                    : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-50'
                                }`}
                            >
                                <ChevronLeft size={16} />
                                上一步
                            </button>
                            
                            <button 
                                onClick={handleNext}
                                disabled={currentStep === STEPS.length - 1}
                                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                                    currentStep === STEPS.length - 1
                                    ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                                    : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-50'
                                }`}
                            >
                                下一步
                                <ChevronRight size={16} />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </main>
    </div>
  );
};

export default App;
