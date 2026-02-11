import React, { useState } from 'react';
import {
    X,
    Globe,
    FileCode,
    FileText,
    Layout,
    ArrowRight,
    Zap,
    Download,
    Terminal,
    ChevronLeft,
    Rocket,
    CheckCircle2,
    Database,
    Shield,
    FileDown,
    Monitor,
    Loader2
} from 'lucide-react';
import JSZip from 'jszip';
import { generateManifest, getReportingScript } from '../utils/scormGenerator';
import { generateStandaloneHtml } from '../utils/staticPlayerTemplate';

interface PublishModalProps {
    onClose: () => void;
    title: string;
    content?: any;
}

type Vector = 'hub' | 'scorm' | 'pdf' | 'html';

export const PublishModal: React.FC<PublishModalProps> = ({ onClose, title, content }) => {
    const [selectedVector, setSelectedVector] = useState<Vector | null>(null);
    const [isProcessing, setIsProcessing] = useState(false);

    // VECTOR SPECIFIC CONFIGS
    const [scormConfig, setScormConfig] = useState({
        version: '2004' as '1.2' | '2004',
        trackLRS: false,
        completionMode: 'complete-incomplete',
        percentRequired: 100,
        passingScore: 80
    });

    const [pdfConfig, setPdfConfig] = useState({
        orientation: 'portrait',
        includeNotes: true,
        highRes: true
    });

    const [htmlConfig, setHtmlConfig] = useState({
        standalone: true,
        analytics: false
    });

    const handleBack = () => setSelectedVector(null);

    // --- SYNTHESIS LOGIC ---

    const finalizeSCORM = async () => {
        const zip = new JSZip();

        // 1. Generate Manifest
        const manifest = generateManifest(title, scormConfig.version);
        zip.file("imsmanifest.xml", manifest);

        // 2. Generate the dynamic reporting script based on current config
        const reportingScript = getReportingScript(
            scormConfig.version,
            scormConfig.completionMode,
            scormConfig.passingScore
        );

        // 3. Generate the player with the reporting engine injected
        const playerHtml = generateStandaloneHtml(title, content, reportingScript);
        zip.file("index.html", playerHtml);

        // 3. Generate the ZIP
        const blob = await zip.generateAsync({ type: "blob" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${title.replace(/\s+/g, '_')}_SCORM_${scormConfig.version}.zip`;
        a.click();
    };

    const finalizeHTML = () => {
        const html = generateStandaloneHtml(title, content);
        const blob = new Blob([html], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${title.replace(/\s+/g, '_')}_Standalone.html`;
        a.click();
    };

    const finalizePDF = () => {
        window.print();
    };

    const handleFinalize = async () => {
        setIsProcessing(true);
        try {
            if (selectedVector === 'scorm') await finalizeSCORM();
            if (selectedVector === 'html') finalizeHTML();
            if (selectedVector === 'pdf') finalizePDF();
            if (selectedVector === 'hub') {
                alert("Successfully published to BairesDev Centralized Repository.");
            }
            onClose();
        } catch (error) {
            console.error(error);
            alert("Synthesis Failed. Check engine parameters.");
        } finally {
            setIsProcessing(false);
        }
    };

    return (
        <>
            <div className="fixed inset-0 z-[250] flex items-center justify-center p-4 bg-[#1A1A1A]/80 backdrop-blur-md animate-in fade-in duration-400 no-print font-inter">
                <div className="bg-white w-full max-w-5xl rounded-lg shadow-premium overflow-hidden flex flex-col md:flex-row relative border border-white/10 min-h-[580px]">

                    {/* Left Side: Brand Context */}
                    <div className="bg-brand-black p-10 md:w-[35%] text-white flex flex-col justify-between relative overflow-hidden shrink-0">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-orange/10 rounded-full blur-[80px] -mr-32 -mt-32 pointer-events-none"></div>

                        <div className="relative z-10">
                            <div className="w-10 h-10 bg-brand-orange rounded flex items-center justify-center mb-10 shadow-glow">
                                <Rocket size={20} className="text-white" />
                            </div>
                            <div className="flex items-center gap-2 mb-4">
                                <span className="h-[1px] w-4 bg-brand-orange"></span>
                                <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-[0.2em]">Deployment Pipeline</span>
                            </div>
                            <h3 className="text-4xl font-bold mb-6 tracking-tight leading-none text-white font-mont">
                                {selectedVector ? `${selectedVector.toUpperCase()} Export` : 'Publish'}
                                <span className="text-brand-orange">.</span>
                            </h3>
                            <p className="text-zinc-400 text-sm font-medium leading-relaxed max-w-[240px]">
                                {selectedVector
                                    ? `Synthesizing architectural assets for ${selectedVector.toUpperCase()} delivery.`
                                    : "Select the delivery vector. Our engine will bridge the gap between design and deployment."
                                }
                            </p>
                        </div>

                        <div className="relative z-10 pt-8 border-t border-white/5">
                            <div className="flex items-center gap-2.5 text-[9px] font-bold uppercase tracking-widest text-brand-orange/80">
                                {isProcessing ? (
                                    <><Loader2 size={12} className="animate-spin" /> Process Active</>
                                ) : (
                                    <><Terminal size={12} /> Status: Ready</>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Right Side: Options/Config */}
                    <div className="flex-1 p-10 md:p-14 bg-white overflow-y-auto">
                        {!selectedVector ? (
                            <div className="animate-in fade-in slide-in-from-right duration-500">
                                <div className="flex justify-between items-center mb-10">
                                    <h4 className="text-[10px] font-bold text-zinc-400 uppercase tracking-[0.2em]">Delivery Selection</h4>
                                    <button onClick={onClose} className="p-2 hover:bg-zinc-50 rounded transition-colors text-zinc-300 hover:text-brand-orange"><X size={18} /></button>
                                </div>

                                <div className="grid grid-cols-1 gap-3">
                                    <ExportOption icon={<Globe size={20} />} title="Learning Hub" desc="Instant sync with BairesDev repository." primary onClick={() => setSelectedVector('hub')} />
                                    <ExportOption icon={<FileCode size={20} />} title="SCORM Package" desc="LMS compatibility (1.2 / 2004)." onClick={() => setSelectedVector('scorm')} />
                                    <ExportOption icon={<FileText size={20} />} title="Static Blueprint" desc="Clean PDF for documentation." onClick={() => setSelectedVector('pdf')} />
                                    <ExportOption icon={<Layout size={20} />} title="Web Bundle" desc="Self-contained HTML5 player." onClick={() => setSelectedVector('html')} />
                                </div>
                            </div>
                        ) : (
                            <div className="animate-in fade-in slide-in-from-left duration-500 h-full flex flex-col">
                                <div className="flex justify-between items-center mb-10">
                                    <button onClick={handleBack} className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.15em] text-zinc-400 hover:text-brand-orange transition-colors duration-300"><ChevronLeft size={14} /> Return</button>
                                    <button onClick={onClose} className="p-2 hover:bg-zinc-50 rounded transition-colors text-zinc-300"><X size={18} /></button>
                                </div>

                                <div className="flex-1">
                                    {selectedVector === 'scorm' && (
                                        <SCORMConfigPanel
                                            config={scormConfig}
                                            setConfig={setScormConfig}
                                            hasQuiz={content?.blocks?.some((b: any) => b.type === 'quiz')}
                                        />
                                    )}

                                    {selectedVector === 'pdf' && (
                                        <PDFConfigPanel config={pdfConfig} setConfig={setPdfConfig} />
                                    )}

                                    {selectedVector === 'html' && (
                                        <HTMLConfigPanel config={htmlConfig} setConfig={setHtmlConfig} />
                                    )}

                                    {selectedVector === 'hub' && (
                                        <div className="flex-1 flex flex-col items-center justify-center p-12 text-center h-full">
                                            <div className="w-16 h-16 bg-zinc-50 rounded-md border border-zinc-100 flex items-center justify-center mb-8 shadow-soft">
                                                <Globe className="text-brand-orange" size={28} />
                                            </div>
                                            <h4 className="text-2xl font-bold text-brand-black mb-2 font-mont">Cloud Synchronization</h4>
                                            <p className="text-zinc-500 text-sm font-medium max-w-xs">Module will be integrated into the global learning infrastructure.</p>
                                        </div>
                                    )}
                                </div>

                                <div className="mt-10 pt-8 border-t border-zinc-50 flex justify-end gap-3">
                                    <button onClick={handleBack} className="px-6 py-3 text-zinc-400 font-bold uppercase tracking-widest text-[10px] hover:text-brand-black transition-all">Cancel</button>
                                    <button
                                        onClick={handleFinalize}
                                        disabled={isProcessing}
                                        className="btn btn-primary min-w-[160px] py-4 h-12"
                                    >
                                        {isProcessing ? <Loader2 className="animate-spin" size={16} /> : <Rocket size={16} />}
                                        <span className="ml-3">{isProcessing ? 'Processing' : `Deploy Assets`}</span>
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Print Only Area - Refined for Minimalist PDF */}
            <div className="hidden print-only bg-white text-black p-0 m-0 font-inter">
                <div className="p-16">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-6 h-6 bg-brand-orange rounded"></div>
                        <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-zinc-400">LXD Blueprint | BairesDev LMS</span>
                    </div>
                    <h1 className="text-5xl font-bold mb-16 tracking-tight font-mont">{title}</h1>

                    <div className="space-y-12">
                        {content?.blocks?.map((block: any) => (
                            <div key={block.id} className="p-10 border border-zinc-100 rounded-lg shadow-sm page-break-inside-avoid">
                                <h3 className="text-2xl font-bold mb-6 tracking-tight font-mont">{block.content.title}<span className="text-brand-orange">.</span></h3>
                                {block.type === 'text' && (
                                    <p className="text-base text-zinc-600 leading-relaxed font-medium whitespace-pre-wrap">{block.content.body}</p>
                                )}
                                {block.type === 'image' && (
                                    <div className="aspect-video bg-zinc-50 border border-zinc-100 rounded flex items-center justify-center">
                                        <div className="text-[10px] font-bold uppercase tracking-widest text-zinc-300">
                                            Visual Asset Synthesis: Ready
                                        </div>
                                    </div>
                                )}
                                {block.type === 'quiz' && (
                                    <div className="bg-zinc-900 p-8 rounded text-white">
                                        <span className="text-brand-orange text-[9px] font-bold uppercase tracking-widest block mb-3">Assessment Module</span>
                                        <p className="text-sm font-medium">Interactive Element: Quiz Block Integrated.</p>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
};

function SCORMConfigPanel({ config, setConfig, hasQuiz }: any) {
    const availableModes = hasQuiz
        ? ['complete-incomplete', 'passed-failed', 'pass-incomplete']
        : ['complete-incomplete'];

    const handleModeSelect = (mode: string) => {
        setConfig({ ...config, completionMode: mode });
    };

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <header>
                <div className="flex items-center gap-3 mb-1">
                    <h4 className="text-xl font-bold text-brand-black font-mont">SCORM Config</h4>
                    {!hasQuiz && (
                        <span className="px-2 py-0.5 bg-blue-50 text-blue-600 text-[8px] font-bold uppercase rounded border border-blue-100 flex items-center gap-1 tracking-widest">
                            <Shield size={10} /> Read Only
                        </span>
                    )}
                </div>
                <p className="text-xs text-zinc-400 font-medium">LMS bridge parameters.</p>
            </header>

            <div className="grid grid-cols-2 gap-6">
                <div className="space-y-3">
                    <label className="text-[9px] font-bold uppercase tracking-widest text-zinc-400 ml-1">Protocol Version</label>
                    <div className="flex bg-zinc-50 p-1 rounded border border-zinc-100">
                        <button onClick={() => setConfig({ ...config, version: '1.2' })} className={`flex-1 py-2 rounded text-[10px] font-bold uppercase tracking-widest transition-all ${config.version === '1.2' ? 'bg-white text-brand-orange shadow-soft border border-zinc-100' : 'text-zinc-400 hover:text-zinc-600'}`}>1.2</button>
                        <button onClick={() => setConfig({ ...config, version: '2004' })} className={`flex-1 py-2 rounded text-[10px] font-bold uppercase tracking-widest transition-all ${config.version === '2004' ? 'bg-white text-brand-orange shadow-soft border border-zinc-100' : 'text-zinc-400 hover:text-zinc-600'}`}>2004</button>
                    </div>
                </div>
                <div className="space-y-3">
                    <label className="text-[9px] font-bold uppercase tracking-widest text-zinc-400 ml-1">External Sink</label>
                    <button onClick={() => setConfig({ ...config, trackLRS: !config.trackLRS })} className={`w-full flex items-center justify-between p-3.5 rounded border transition-all duration-300 ${config.trackLRS ? 'bg-blue-50 border-blue-200 text-blue-700' : 'bg-white border-zinc-100 text-zinc-400'}`}>
                        <div className="flex items-center gap-3">
                            <Database size={16} className={config.trackLRS ? 'text-blue-500' : 'text-zinc-300'} />
                            <span className="text-[9px] font-bold uppercase tracking-widest">LRS TRACKING</span>
                        </div>
                    </button>
                </div>
            </div>

            <div className="p-6 bg-zinc-50/50 rounded-lg border border-zinc-100">
                <label className="text-[9px] font-bold uppercase tracking-widest text-zinc-400 block mb-6">Mastery Matrix</label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-8">
                    {availableModes.map((mode) => (
                        <button key={mode} onClick={() => handleModeSelect(mode)} className={`p-3.5 rounded border transition-all duration-300 text-center ${config.completionMode === mode ? 'bg-white border-brand-orange text-brand-orange shadow-soft' : 'bg-transparent border-zinc-100 text-zinc-400'}`}>
                            <span className="text-[9px] font-bold uppercase tracking-widest">{mode.replace('-', ' / ')}</span>
                        </button>
                    ))}
                </div>
                <div className={`grid ${hasQuiz ? 'grid-cols-2' : 'grid-cols-1'} gap-8`}>
                    <div className="space-y-4">
                        <div className="flex justify-between items-center"><span className="text-[9px] font-bold uppercase tracking-widest text-zinc-500">Completion</span><span className="text-xs font-bold text-brand-orange">{config.percentRequired}%</span></div>
                        <input type="range" min="0" max="100" value={config.percentRequired} onChange={(e) => setConfig({ ...config, percentRequired: parseInt(e.target.value) })} className="w-full accent-brand-orange h-1.5 bg-zinc-200 rounded-lg appearance-none cursor-pointer" />
                    </div>
                    {hasQuiz && (
                        <div className="space-y-4">
                            <div className="flex justify-between items-center"><span className="text-[9px] font-bold uppercase tracking-widest text-zinc-500">Passing Score</span><span className="text-xs font-bold text-brand-orange">{config.passingScore}%</span></div>
                            <input type="range" min="0" max="100" value={config.passingScore} onChange={(e) => setConfig({ ...config, passingScore: parseInt(e.target.value) })} className="w-full accent-brand-orange h-1.5 bg-zinc-200 rounded-lg appearance-none cursor-pointer" />
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

function PDFConfigPanel({ config, setConfig }: any) {
    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <header>
                <h4 className="text-xl font-bold text-brand-black font-mont">PDF Blueprint</h4>
                <p className="text-xs text-zinc-400 font-medium">Static output settings.</p>
            </header>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <ConfigToggle label="Landscape" active={config.orientation === 'landscape'} onClick={() => setConfig({ ...config, orientation: config.orientation === 'portrait' ? 'landscape' : 'portrait' })} icon={<Monitor size={18} />} />
                <ConfigToggle label="Detailed Notes" active={config.includeNotes} onClick={() => setConfig({ ...config, includeNotes: !config.includeNotes })} icon={<FileText size={18} />} />
            </div>
        </div>
    );
}

function HTMLConfigPanel({ config, setConfig }: any) {
    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <header>
                <h4 className="text-xl font-bold text-brand-black font-mont">Web Explorer</h4>
                <p className="text-xs text-zinc-400 font-medium">Standalone player bundle.</p>
            </header>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <ConfigToggle label="Self-Contained" active={config.standalone} onClick={() => setConfig({ ...config, standalone: !config.standalone })} icon={<Layout size={18} />} />
                <ConfigToggle label="Usage Analytics" active={config.analytics} onClick={() => setConfig({ ...config, analytics: !config.analytics })} icon={<Shield size={18} />} />
            </div>
        </div>
    );
}

function ConfigToggle({ label, active, onClick, icon }: any) {
    return (
        <button onClick={onClick} className={`flex items-center justify-between p-5 rounded border transition-all duration-300 ${active ? 'bg-white border-brand-orange/40 shadow-soft' : 'bg-zinc-50/50 border-zinc-100 text-zinc-400 hover:bg-zinc-50'}`}>
            <div className="flex items-center gap-4">
                <div className={active ? 'text-brand-orange' : 'text-zinc-300'}>{icon}</div>
                <span className="text-[10px] font-bold uppercase tracking-widest">{label}</span>
            </div>
            <div className={`w-8 h-4.5 rounded-full relative transition-colors ${active ? 'bg-brand-orange' : 'bg-zinc-200'}`}>
                <div className={`absolute top-0.75 w-3 h-3 bg-white rounded-full transition-all ${active ? 'left-4' : 'left-0.75'}`}></div>
            </div>
        </button>
    );
}

function ExportOption({ icon, title, desc, primary, onClick }: any) {
    return (
        <button onClick={onClick} className={`group w-full flex items-center gap-5 p-5 rounded border transition-all duration-300 text-left ${primary ? 'bg-zinc-50 border-zinc-100 hover:border-brand-orange/30' : 'bg-white border-zinc-50 hover:bg-zinc-50/50 hover:border-zinc-100'}`}>
            <div className="w-12 h-12 bg-white shadow-soft rounded border border-zinc-100 flex items-center justify-center text-zinc-400 group-hover:text-brand-orange group-hover:scale-105 transition-all duration-500">{icon}</div>
            <div className="flex-1">
                <h5 className="font-bold text-brand-black uppercase tracking-tight text-[13px] mb-0.5 font-mont">{title}</h5>
                <p className="text-[11px] text-zinc-500 font-medium opacity-80">{desc}</p>
            </div>
            <ArrowRight size={16} className="text-brand-orange opacity-0 -translate-x-3 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500" />
        </button>
    );
}

