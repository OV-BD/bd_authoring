import React from 'react';
import {
    X,
    Layout,
    Layers,
    BrainCircuit,
    ArrowRight,
    Info,
    Zap,
    ArrowUpRight
} from 'lucide-react';

interface ModuleCreatorProps {
    onClose: () => void;
    onSelectType: (type: 'linear' | 'complex' | 'immersive') => void;
}

export const ModuleCreator: React.FC<ModuleCreatorProps> = ({ onClose, onSelectType }) => {
    return (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-[#1A1A1A]/80 backdrop-blur-md animate-in fade-in duration-300">
            <div className="bg-white w-full max-w-5xl rounded-[3rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col md:flex-row max-h-[90vh] border border-white/20">
                {/* Left Side: Brand Context */}
                <div className="bg-brand-black p-16 md:w-[40%] text-white flex flex-col justify-between relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-80 h-80 bg-brand-orange/10 rounded-full blur-[100px] -mr-40 -mt-40"></div>

                    <div className="relative z-10">
                        <div className="w-12 h-12 bg-brand-orange rounded-lg flex items-center justify-center mb-12 shadow-glow">
                            <Zap className="text-white" size={24} />
                        </div>
                        <span className="eyebrow text-zinc-400 mb-2 block">System Initialization</span>
                        <h3 className="brand-h1 text-4xl m-0 mb-8 text-white">
                            Structure<br />
                            Architect
                        </h3>
                        <p className="text-zinc-400 text-lg font-medium leading-relaxed mb-12">
                            Select the structural logic for your new learning trajectory. Each framework is optimized for specific cognitive outcomes.
                        </p>

                        <div className="space-y-6 pt-12 border-t border-white/10">
                            <div className="flex gap-4">
                                <div className="shrink-0 w-6 h-6 rounded bg-white/5 flex items-center justify-center border border-white/10">
                                    <Info size={12} className="text-brand-orange" />
                                </div>
                                <p className="eyebrow text-[9px] text-brand-orange m-0">Compliance Engines Active</p>
                            </div>
                        </div>
                    </div>

                    <button
                        onClick={onClose}
                        className="relative z-10 flex items-center gap-3 text-zinc-500 hover:text-white transition-fluid eyebrow text-[10px] group"
                    >
                        <X size={16} className="group-hover:rotate-90 transition-transform" />
                        Cancel Sequence
                    </button>
                </div>

                {/* Right Side: Framework Options */}
                <div className="flex-1 p-16 overflow-y-auto bg-white flex flex-col justify-center">
                    <div className="grid grid-cols-1 gap-6">
                        <FrameworkOption
                            title="Linear Trajectory"
                            desc="Optimized for procedural knowledge and rapid consumption. Featuring our responsive vertical scroll engine."
                            icon={<Layout size={28} />}
                            onClick={() => onSelectType('linear')}
                        />
                        <FrameworkOption
                            title="Complex Matrix"
                            desc="Strategic branching and scenario-based logic. Full canvas orchestration with variable management."
                            icon={<Layers size={28} />}
                            onClick={() => onSelectType('complex')}
                        />
                        <FrameworkOption
                            title="Immersive Hybrid"
                            desc="Next-gen learning featuring AI-driven personas, real-time feedback loops, and spatial interactions."
                            icon={<BrainCircuit size={28} />}
                            onClick={() => onSelectType('immersive')}
                            highlight
                        />
                    </div>

                    <div className="mt-12 p-8 section-blush rounded-lg border border-zinc-100 flex items-center justify-between shadow-soft">
                        <div className="flex items-center gap-6">
                            <div className="w-12 h-12 bg-white rounded flex items-center justify-center border border-zinc-100 shadow-sm text-brand-orange">
                                <Zap size={24} />
                            </div>
                            <div>
                                <h5 className="eyebrow text-brand-black m-0 mb-1">Custom Development</h5>
                                <p className="text-zinc-500 text-[11px] font-medium m-0">Framework parameters can be architected in the administrator portal.</p>
                            </div>
                        </div>
                        <ArrowUpRight className="text-zinc-300" size={24} />
                    </div>
                </div>
            </div>
        </div>
    );
};

function FrameworkOption({ title, desc, icon, onClick, highlight }: any) {
    return (
        <div
            onClick={onClick}
            className={`group flex items-start gap-8 p-10 rounded-lg border transition-fluid cursor-pointer relative overflow-hidden ${highlight
                ? 'bg-brand-bg-soft border-brand-orange/20 shadow-premium'
                : 'bg-white border-zinc-100 hover:border-brand-orange/20 hover:shadow-premium'
                }`}
        >
            <div className={`shrink-0 w-16 h-16 bg-white shadow-soft rounded flex items-center justify-center transition-fluid duration-500 group-hover:bg-brand-black group-hover:text-white border border-zinc-100`}>
                <span className={highlight ? 'text-brand-orange' : 'text-zinc-500 group-hover:text-white'}>{icon}</span>
            </div>
            <div className="flex-1">
                <div className="flex items-center justify-between mb-3">
                    <h4 className="text-xl font-bold text-brand-black tracking-tight group-hover:text-brand-orange transition-colors font-mont uppercase">{title}</h4>
                    <ArrowUpRight size={20} className="text-brand-orange opacity-0 -translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-fluid" />
                </div>
                <p className="text-sm font-medium text-brand-slate leading-relaxed italic">{desc}</p>
            </div>
        </div>
    );
}
