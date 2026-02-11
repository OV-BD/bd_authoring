import React, { useState, useEffect } from 'react';
import {
    ArrowLeft,
    Save,
    Eye,
    Rocket,
    Share2,
    Download,
    Settings,
    MoreHorizontal,
    CheckCircle2,
    Loader2,
    ChevronRight,
    Zap,
    BrainCircuit
} from 'lucide-react';
import { LinearEditor } from './LinearEditor';
import { ComplexEditor } from './ComplexEditor';
import { PreviewPlayer } from './PreviewPlayer';
import { PublishModal } from './PublishModal';
import { saveModule, LearningModule } from '../services/moduleService';
import { Timestamp } from 'firebase/firestore';

interface EditorProps {
    type: 'linear' | 'complex' | 'immersive';
    onBack: () => void;
    initialModule?: LearningModule | null;
}

export const Editor: React.FC<EditorProps> = ({ type, onBack, initialModule }) => {
    const [showPublish, setShowPublish] = useState(false);
    const [showPreview, setShowPreview] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [hasSaved, setHasSaved] = useState(false);
    const [currentContent, setCurrentContent] = useState<any>(initialModule?.content || {});
    const [moduleId, setModuleId] = useState<string | undefined>(initialModule?.id);

    useEffect(() => {
        if (hasSaved) {
            const timer = setTimeout(() => setHasSaved(false), 3000);
            return () => clearTimeout(timer);
        }
    }, [hasSaved]);

    const handleSave = async () => {
        setIsSaving(true);
        try {
            const id = await saveModule({
                title: currentContent.title || initialModule?.title || "Untitled BairesDev Project",
                type,
                status: initialModule?.status || 'Draft',
                lastModified: Timestamp.now(),
                content: currentContent
            }, moduleId);

            if (!moduleId) setModuleId(id);
            setHasSaved(true);
        } catch (error) {
            console.error(error);
            alert('Architectural Save Failed. Check cloud connectivity.');
        } finally {
            setIsSaving(false);
        }
    };

    const handleContentChange = (newContent: any) => {
        setCurrentContent(newContent);
    };

    return (
        <div className="flex flex-col h-screen bg-[#FDFDFD] font-inter">
            {/* MINIMALIST EDITOR TOOLBAR */}
            <header className="h-16 bg-white text-brand-black px-6 flex items-center justify-between border-b border-zinc-100 relative z-[100] shadow-soft">
                <div className="flex items-center gap-5">
                    <button
                        onClick={onBack}
                        className="p-2.5 hover:bg-white/5 rounded-md transition-all duration-300 text-zinc-500 hover:text-white"
                    >
                        <ArrowLeft size={18} />
                    </button>

                    <div className="flex items-center gap-4 border-l border-zinc-800 pl-5">
                        <div className="flex flex-col">
                            <div className="flex items-center gap-2">
                                <span className="eyebrow text-[9px] text-zinc-500 m-0">{type}</span>
                                <ChevronRight size={10} className="text-zinc-700" />
                                <span className="eyebrow text-[9px] text-brand-orange m-0">{initialModule?.status || 'New Session'}</span>
                            </div>
                            <h2 className="text-[13px] font-bold text-brand-black m-0 tracking-tight flex items-center gap-1 font-mont uppercase">
                                {currentContent.title || initialModule?.title || "Project Initialization"}
                                <span className="text-brand-orange">.</span>
                            </h2>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1 bg-zinc-50 p-1 rounded border border-zinc-100 mr-2">
                        <ToolButton icon={<Eye size={16} />} label="Preview" onClick={() => setShowPreview(true)} />
                        <ToolButton icon={<Settings size={16} />} label="Settings" onClick={() => { }} />
                        <ToolButton icon={<Share2 size={16} />} label="Share" onClick={() => { }} />
                    </div>

                    <button
                        onClick={handleSave}
                        disabled={isSaving}
                        className={`btn btn-primary min-w-[120px] shadow-glow h-10 px-6 rounded text-[10px] ${hasSaved ? '!bg-green-600 !border-green-600' : ''}`}
                    >
                        {isSaving ? <Loader2 className="animate-spin" size={14} /> : hasSaved ? <CheckCircle2 size={14} /> : <Save size={14} />}
                        <span className="eyebrow m-0 text-white ml-2">{isSaving ? 'Syncing' : hasSaved ? 'Saved' : 'Save'}</span>
                    </button>

                    <button
                        onClick={() => setShowPublish(true)}
                        className="btn btn-primary min-w-[120px] shadow-glow h-10 px-6 rounded text-[10px]"
                    >
                        <Rocket size={14} />
                        <span className="eyebrow m-0 text-white ml-2">Deploy</span>
                    </button>
                </div>
            </header>

            {/* Editor Canvas Area - Focused & Minimalist */}
            <main className="flex-1 overflow-hidden relative bg-zinc-50/50 p-6 md:p-8 flex flex-col">
                <div className="flex-1 bg-white shadow-premium rounded-md overflow-hidden flex flex-col border border-zinc-100 relative">
                    {type === 'linear' ? (
                        <LinearEditor initialData={currentContent} onChange={handleContentChange} />
                    ) : type === 'complex' ? (
                        <ComplexEditor initialData={currentContent} onChange={handleContentChange} />
                    ) : (
                        <div className="flex-1 flex flex-col items-center justify-center p-20 text-center animate-in fade-in duration-700">
                            <div className="w-16 h-16 bg-zinc-50 text-brand-orange rounded-md flex items-center justify-center mb-8 border border-zinc-100 shadow-soft">
                                <BrainCircuit size={32} />
                            </div>
                            <h2 className="text-2xl font-bold text-brand-black mb-3 font-mont">Immersive Engine</h2>
                            <p className="text-zinc-500 max-w-xs font-medium text-sm leading-relaxed">Spatial container initializing. Prepare your 3D assets.</p>
                        </div>
                    )}
                </div>
            </main>

            {/* Overlays */}
            {showPreview && (
                <PreviewPlayer
                    type={type}
                    content={currentContent}
                    onClose={() => setShowPreview(false)}
                />
            )}

            {showPublish && (
                <PublishModal
                    title={currentContent.title || initialModule?.title || "Module"}
                    content={currentContent}
                    onClose={() => setShowPublish(false)}
                />
            )}
        </div>
    );
};

function ToolButton({ icon, label, onClick }: any) {
    return (
        <button
            onClick={onClick}
            className="px-4 py-2 hover:bg-zinc-100 rounded transition-fluid text-zinc-500 hover:text-brand-black flex items-center gap-2 group"
        >
            <div className="text-zinc-400 group-hover:text-brand-black transition-colors">
                {icon}
            </div>
            <span className="eyebrow text-[9px] text-brand-black m-0 hidden xl:block font-bold">{label}</span>
        </button>
    )
}

