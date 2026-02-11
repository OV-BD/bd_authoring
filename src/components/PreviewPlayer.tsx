import React, { useState } from 'react';
import {
    X,
    ChevronLeft,
    ChevronRight,
    RotateCcw,
    CheckCircle2,
    PlayCircle,
    Zap,
    Clock,
    UserCircle,
    ArrowRight,
    Columns,
    Layers,
    Table,
    ChevronDown,
    CreditCard,
    Layout,
    Plus,
    HelpCircle,
    MousePointer2,
    Check,
    Music,
    FileAudio,
    FileImage
} from 'lucide-react';
import { useRulesTracking } from '../hooks/useRulesTracking';

interface PreviewPlayerProps {
    type: 'linear' | 'complex' | 'immersive';
    content: any;
    onClose: () => void;
}

export const PreviewPlayer: React.FC<PreviewPlayerProps> = ({ type, content, onClose }) => {
    const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
    const [activeHotspotId, setActiveHotspotId] = useState<string | null>(null);
    const [selectedOptions, setSelectedOptions] = useState<Record<string, number[]>>({});
    const { progress, score, maxScore, interactions, trackInstructionTrigger, trackAccordionTap, trackHotspotClick } = useRulesTracking(content.blocks || []);

    const handleQuestionSubmit = (blockId: string, blockType: string, options: any[]) => {
        const selected = selectedOptions[blockId] || [];
        if (selected.length === 0) return;

        let isCorrect = false;
        if (blockType === 'question-mcq') {
            const correctIndex = options.findIndex(o => o.isCorrect);
            isCorrect = selected[0] === correctIndex;
        } else {
            // Select All logic: All correct must be selected, and NO incorrect
            const correctIndices = options.map((o, i) => o.isCorrect ? i : -1).filter(i => i !== -1);
            isCorrect = selected.length === correctIndices.length &&
                selected.every(idx => correctIndices.includes(idx));
        }

        trackInstructionTrigger(blockId, true, { isCorrect, selectedIndices: selected });
    };

    // Helper for Complex modules
    const allSlides = type === 'complex' ? content.scenes?.flatMap((s: any) => s.slides) || [] : [];
    const currentSlide = allSlides[currentSlideIndex];

    return (
        <div className="fixed inset-0 z-[200] bg-[#FDFDFD] flex flex-col animate-in fade-in zoom-in duration-400 font-inter">
            {/* MINIMALIST LEARNER INTERFACE HEADER */}
            <header className="h-16 bg-white border-b border-zinc-100 px-6 flex items-center justify-between shadow-soft relative z-10 no-print">
                <div className="flex items-center gap-5">
                    <button
                        onClick={onClose}
                        className="p-2.5 hover:bg-zinc-50 rounded-md text-zinc-400 hover:text-brand-black transition-all"
                        title="Close Preview"
                    >
                        <X size={20} />
                    </button>
                    <div>
                        <h2 className="font-bold text-brand-black text-[15px] tracking-tight font-mont">
                            {content.title || "Module Preview"}<span className="text-brand-orange">.</span>
                        </h2>
                        <div className="flex items-center gap-2">
                            <span className="text-[9px] uppercase tracking-[0.2em] font-bold text-zinc-400">LXD Prototype</span>
                            <div className="w-1 h-1 rounded-full bg-zinc-200"></div>
                            <span className="text-[9px] font-bold text-brand-orange uppercase tracking-widest">
                                {type === 'linear' ? 'Microlearning' : type === 'complex' ? 'Simulation' : 'AI Immersion'}
                            </span>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-8">
                    <div className="flex items-center gap-6 pr-6 border-r border-zinc-100">
                        <div className="flex flex-col items-end">
                            <div className="text-[9px] font-bold text-zinc-400 font-mont uppercase tracking-widest">Mastery Points</div>
                            <div className="text-[12px] font-black font-mont text-brand-orange">
                                {score} <span className="text-zinc-200 text-[10px]">/ {maxScore}</span>
                            </div>
                        </div>
                    </div>

                    <div className="hidden md:flex flex-col items-end">
                        <div className="flex justify-between w-full mb-1 px-0.5">
                            <div className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest">Architecture Progress</div>
                            <div className="text-[10px] font-black uppercase" style={{ color: '#1B8B67' }}>
                                {type === 'complex' ? Math.round(((currentSlideIndex + 1) / allSlides.length) * 100) : progress}%
                            </div>
                        </div>
                        <div className="w-48 h-1.5 bg-zinc-100 rounded-full overflow-hidden border border-zinc-50">
                            <div
                                className="h-full transition-all duration-1000 shadow-[0_0_10px_rgba(27,139,103,0.3)]"
                                style={{
                                    width: type === 'complex' ? `${((currentSlideIndex + 1) / allSlides.length) * 100}%` : `${progress}%`,
                                    backgroundColor: '#1B8B67'
                                }}
                            ></div>
                        </div>
                    </div>
                    <button className="p-2.5 bg-white border border-zinc-100 text-zinc-300 rounded hover:text-brand-orange transition-all">
                        <RotateCcw size={18} />
                    </button>
                </div>
            </header>

            {/* Playable Canvas */}
            <main className="flex-1 overflow-y-auto bg-[#FDFDFD] scroll-smooth">
                {type === 'linear' && (
                    <div className="max-w-3xl mx-auto py-20 px-6">
                        <div className="mb-20 relative">
                            <div className="absolute top-0 left-0 w-32 h-32 bg-brand-orange/5 rounded-full blur-[60px] -ml-16 -mt-16 pointer-events-none"></div>

                            <div className="flex items-center gap-2 mb-4">
                                <span className="h-[1px] w-4 bg-brand-orange"></span>
                                <span className="text-[10px] uppercase font-bold text-zinc-400 tracking-[0.3em]">Master Session</span>
                            </div>

                            <h1 className="text-6xl font-bold text-brand-black mb-10 tracking-tight leading-[1.1] font-mont">{content.title}</h1>

                            <div className="flex items-center gap-5 p-5 bg-white rounded-md border border-zinc-100 shadow-premium max-w-xs">
                                <div className="w-12 h-12 rounded bg-brand-black flex items-center justify-center text-white shadow-glow">
                                    <UserCircle size={24} strokeWidth={1.5} />
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-[11px] font-bold text-brand-black uppercase tracking-tight">Technical Expert</span>
                                    <div className="flex items-center gap-2 text-[10px] text-zinc-400 font-bold uppercase tracking-widest mt-0.5">
                                        <Clock size={12} /> 15 MIN
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-16 pb-40">
                            {content.blocks?.map((block: any) => (
                                <div key={block.id} id={`node-${block.id}`} className="animate-in slide-in-from-bottom-4 duration-700">
                                    {block.type === 'text' && (
                                        <div className="group transition-all">
                                            {block.content.variant === 'h1' && <h1 className="text-6xl font-bold text-brand-black mb-10 tracking-tight font-mont">{block.content.title}</h1>}
                                            {block.content.variant === 'h2' && <h2 className="text-4xl font-bold text-brand-black mb-8 tracking-tight font-mont">{block.content.title}</h2>}
                                            {block.content.variant === 'h3' && <h3 className="text-2xl font-bold text-brand-black mb-6 tracking-tight font-mont">{block.content.title}</h3>}
                                            {block.content.variant === '2col' && (
                                                <div className="grid grid-cols-2 gap-12">
                                                    <div className="text-base text-zinc-600 font-medium leading-[1.7]">{block.content.bodyLeft}</div>
                                                    <div className="text-base text-zinc-600 font-medium leading-[1.7]">{block.content.bodyRight}</div>
                                                </div>
                                            )}
                                            {block.content.variant === '3col' && (
                                                <div className="grid grid-cols-3 gap-6">
                                                    <div className="text-sm text-zinc-600 font-medium leading-[1.7]">{block.content.body1}</div>
                                                    <div className="text-sm text-zinc-600 font-medium leading-[1.7]">{block.content.body2}</div>
                                                    <div className="text-sm text-zinc-600 font-medium leading-[1.7]">{block.content.body3}</div>
                                                </div>
                                            )}
                                            {(!block.content.variant || block.content.variant === 'standard') && (
                                                <div className="bg-white p-12 rounded border border-zinc-100 shadow-premium hover:border-brand-orange/20 transition-all duration-500">
                                                    <h2 className="text-2xl font-bold text-brand-black mb-6 tracking-tight font-mont">{block.content.title}</h2>
                                                    <p className="text-base text-zinc-600 leading-[1.8] font-medium whitespace-pre-wrap">{block.content.body}</p>
                                                </div>
                                            )}
                                        </div>
                                    )}

                                    {block.type === 'flipcards' && (
                                        <div className="grid grid-cols-2 gap-6">
                                            {block.content.cards.map((card: any, i: number) => (
                                                <div key={i} className="group [perspective:1000px] aspect-video">
                                                    <div className="relative h-full w-full rounded-md transition-all duration-500 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] shadow-soft border border-zinc-100">
                                                        <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center bg-white rounded-md [backface-visibility:hidden]">
                                                            <div className="w-10 h-10 bg-zinc-50 rounded flex items-center justify-center text-brand-orange mb-4"><Zap size={20} /></div>
                                                            <div className="text-lg font-bold text-brand-black font-mont">{card.front}</div>
                                                        </div>
                                                        <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center bg-brand-black text-white rounded-md [backface-visibility:hidden] [transform:rotateY(180deg)]">
                                                            <div className="text-[15px] font-medium leading-relaxed text-zinc-300">{card.back}</div>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}

                                    {block.type === 'accordion' && (
                                        <div className="space-y-3">
                                            {block.content.items.map((item: any, i: number) => (
                                                <details
                                                    key={i}
                                                    onToggle={(e) => { if ((e.target as HTMLDetailsElement).open) trackAccordionTap(block.id, i, block.content.items.length); }}
                                                    className="group bg-white rounded border border-zinc-100 open:border-brand-orange/30 transition-all duration-300 overflow-hidden"
                                                >
                                                    <summary className="p-6 flex justify-between items-center cursor-pointer list-none">
                                                        <span className="text-base font-bold text-brand-black font-mont">{item.title}</span>
                                                        <div className="w-8 h-8 bg-zinc-50 rounded flex items-center justify-center text-zinc-400 group-open:rotate-180 transition-transform"><ChevronDown size={16} /></div>
                                                    </summary>
                                                    <div className="px-6 pb-6 text-[15px] text-zinc-500 font-medium leading-relaxed animate-in slide-in-from-top-2 duration-400">
                                                        {item.body}
                                                    </div>
                                                </details>
                                            ))}
                                        </div>
                                    )}

                                    {block.type === 'table' && !block.content.configNeeded && (
                                        <div className="overflow-x-auto rounded border border-zinc-100 shadow-premium">
                                            <table className="w-full border-collapse bg-white">
                                                <tbody>
                                                    {block.content.rows.map((row: any, ri: number) => (
                                                        <tr key={ri} className="border-b border-zinc-50 last:border-0">
                                                            {row.map((cell: any, ci: number) => (
                                                                <td
                                                                    key={ci}
                                                                    className="p-6 border-r border-zinc-50 last:border-0"
                                                                    style={{
                                                                        backgroundColor: cell.color,
                                                                        fontSize: cell.size,
                                                                        fontFamily: cell.font
                                                                    }}
                                                                >
                                                                    <div className="font-bold text-brand-black leading-relaxed text-sm">
                                                                        {cell.text}
                                                                    </div>
                                                                </td>
                                                            ))}
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    )}

                                    {block.type === 'divider' && <div className="py-16 flex items-center gap-5"><div className="flex-1 h-[1px] bg-zinc-100"></div><div className="w-1.5 h-1.5 rounded-full bg-brand-orange"></div><div className="flex-1 h-[1px] bg-zinc-100"></div></div>}

                                    {block.type.startsWith('question-') && (
                                        <div className="bg-brand-black p-12 md:p-16 rounded shadow-premium relative overflow-hidden">
                                            <div className="absolute -top-10 -right-10 w-64 h-64 bg-brand-orange/5 rounded-full blur-[80px] pointer-events-none"></div>
                                            <div className="flex items-center gap-2 mb-8">
                                                <span className="h-px w-3 bg-brand-orange"></span>
                                                <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-[0.3em]">Knowledge Validation</span>
                                            </div>
                                            <h3 className="text-3xl font-bold text-white mb-4 tracking-tight leading-snug font-mont">{block.content.question}</h3>

                                            {block.content.description && (
                                                <p className="text-zinc-400 text-sm mb-8 leading-relaxed font-medium">
                                                    {block.content.description}
                                                </p>
                                            )}

                                            {/* PREVIEW MEDIA SECTION */}
                                            {block.content.url && (
                                                <div className="mb-10 rounded-xl overflow-hidden border border-white/10 shadow-2xl relative group/preview-media bg-zinc-900/40">
                                                    {block.content.url.match(/\.(mp3|wav|ogg)$/i) ? (
                                                        <div className="p-12 flex flex-col items-center justify-center gap-6">
                                                            <div className="w-20 h-20 rounded-full bg-brand-orange/20 flex items-center justify-center text-brand-orange animate-pulse">
                                                                <Music size={40} />
                                                            </div>
                                                            <div className="text-center">
                                                                <div className="text-xs font-bold text-white uppercase tracking-widest mb-1">Architectural Audio Node</div>
                                                                <div className="text-[10px] text-zinc-500 font-bold uppercase">{block.content.name || 'synthesis_analysis.mp3'}</div>
                                                            </div>
                                                            <audio src={block.content.url} controls className="w-full max-w-md invert opacity-60 hover:opacity-100 transition-opacity" />
                                                        </div>
                                                    ) : block.content.url.match(/\.(mp4|webm)$/i) ? (
                                                        <video src={block.content.url} controls className="w-full aspect-video" />
                                                    ) : (
                                                        <img src={block.content.url} alt="Question Asset" className="w-full h-auto object-cover max-h-[400px]" />
                                                    )}
                                                </div>
                                            )}

                                            <div className="space-y-3 relative z-10 font-inter">
                                                {block.content.options.map((opt: any, i: number) => {
                                                    const interaction = interactions[block.id];
                                                    const isSubmitted = interaction?.completed;
                                                    const isSelected = (selectedOptions[block.id] || []).includes(i);
                                                    const isCorrect = opt.isCorrect;

                                                    let borderStyle = 'border-white/5';
                                                    let bgStyle = 'bg-white/[0.03]';

                                                    if (isSubmitted) {
                                                        if (isSelected && isCorrect) borderStyle = 'border-green-500/50 bg-green-500/10';
                                                        else if (isSelected && !isCorrect) borderStyle = 'border-red-500/50 bg-red-500/10';
                                                        else if (!isSelected && isCorrect) borderStyle = 'border-green-500/30 bg-green-500/5';
                                                    } else if (isSelected) {
                                                        borderStyle = 'border-brand-orange/40 bg-white/[0.07]';
                                                    }

                                                    return (
                                                        <button
                                                            key={i}
                                                            disabled={isSubmitted}
                                                            onClick={() => {
                                                                const currentSelection = selectedOptions[block.id] || [];
                                                                if (block.type === 'question-mcq') {
                                                                    setSelectedOptions({ ...selectedOptions, [block.id]: [i] });
                                                                } else {
                                                                    const next = currentSelection.includes(i)
                                                                        ? currentSelection.filter(idx => idx !== i)
                                                                        : [...currentSelection, i];
                                                                    setSelectedOptions({ ...selectedOptions, [block.id]: next });
                                                                }
                                                            }}
                                                            className={`w-full p-6 border ${borderStyle} ${bgStyle} rounded text-left transition-all duration-300 flex justify-between items-center group/opt disabled:cursor-default`}
                                                        >
                                                            <div className="flex items-center gap-4">
                                                                <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all ${isSelected ? 'bg-brand-orange text-white' : 'bg-white/5 text-zinc-500'}`}>
                                                                    {block.type === 'question-mcq' ? (
                                                                        <div className={`w-2 h-2 rounded-full ${isSelected ? 'bg-white' : 'bg-zinc-700'}`} />
                                                                    ) : (
                                                                        <Check size={14} className={isSelected ? 'opacity-100' : 'opacity-0'} />
                                                                    )}
                                                                </div>
                                                                <span className={`font-bold text-[15px] ${isSelected ? 'text-white' : 'text-zinc-400'}`}>{opt.text}</span>
                                                            </div>
                                                            {isSubmitted && isCorrect && <Check size={18} className="text-green-500" />}
                                                            {isSubmitted && isSelected && !isCorrect && <X size={18} className="text-red-500" />}
                                                        </button>
                                                    );
                                                })}
                                            </div>

                                            {/* ACTION SECTION */}
                                            <div className="mt-10 pt-8 border-t border-white/5 flex flex-col items-center">
                                                {!interactions[block.id]?.completed ? (
                                                    <button
                                                        onClick={() => handleQuestionSubmit(block.id, block.type, block.content.options)}
                                                        disabled={!(selectedOptions[block.id]?.length > 0)}
                                                        className="px-12 py-4 bg-brand-orange text-white rounded-md font-bold uppercase tracking-[0.2em] text-[10px] shadow-glow hover:bg-orange-600 transition-all disabled:opacity-30 disabled:grayscale"
                                                    >
                                                        Submit Validation
                                                    </button>
                                                ) : (
                                                    <div className="w-full animate-in fade-in slide-in-from-top-4 duration-500">
                                                        <div className={`p-6 rounded-lg border flex items-start gap-4 ${interactions[block.id].data?.isCorrect ? 'bg-green-500/10 border-green-500/20' : 'bg-red-500/10 border-red-500/20'}`}>
                                                            <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${interactions[block.id].data?.isCorrect ? 'bg-green-500 text-white' : 'bg-red-500 text-white'}`}>
                                                                {interactions[block.id].data?.isCorrect ? <CheckCircle2 size={20} /> : <X size={20} />}
                                                            </div>
                                                            <div>
                                                                <div className={`text-sm font-bold uppercase tracking-widest mb-1 ${interactions[block.id].data?.isCorrect ? 'text-green-400' : 'text-red-400'}`}>
                                                                    {interactions[block.id].data?.isCorrect ? 'Logic Synchronized' : 'Structural Error Detected'}
                                                                </div>
                                                                <p className="text-zinc-300 text-[13px] leading-relaxed font-medium">
                                                                    {interactions[block.id].data?.isCorrect ? block.content.feedbackCorrect : block.content.feedbackIncorrect}
                                                                </p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    )}

                                    {(block.type === 'image' || block.type === 'video') && (
                                        <div className="rounded-md overflow-hidden shadow-premium border-4 border-zinc-50 group relative">
                                            {block.content.url ? (
                                                block.type === 'image' ? (
                                                    block.content.variant === 'hotspots' ? (
                                                        <div className="relative w-full aspect-video bg-zinc-900 group/hotspots overflow-hidden">
                                                            <img src={block.content.url} alt="" className="w-full h-full object-cover transition-transform duration-[2s] group-hover/hotspots:scale-105 opacity-80" />

                                                            {block.content.hotspots?.map((hs: any) => (
                                                                <div
                                                                    key={hs.id}
                                                                    className="absolute z-20"
                                                                    style={{ left: `${hs.x}%`, top: `${hs.y}%`, transform: 'translate(-50%, -50%)' }}
                                                                >
                                                                    <button
                                                                        onClick={() => {
                                                                            setActiveHotspotId(activeHotspotId === hs.id ? null : hs.id);
                                                                            trackHotspotClick(block.id, hs.id, block.content.hotspots.length);
                                                                        }}
                                                                        className={`w-10 h-10 rounded-full border-4 border-white shadow-glow flex items-center justify-center text-white transition-all duration-300 ${activeHotspotId === hs.id ? 'bg-brand-orange scale-110' : 'bg-brand-black/40 backdrop-blur-md hover:bg-brand-orange hover:scale-110'}`}
                                                                    >
                                                                        <Zap size={16} />
                                                                    </button>

                                                                    {activeHotspotId === hs.id && (
                                                                        <div className="absolute top-14 left-1/2 -translate-x-1/2 w-72 bg-white p-6 rounded-lg shadow-premium border border-zinc-100 animate-in zoom-in-95 fade-in duration-300 z-30">
                                                                            <h4 className="text-sm font-bold text-brand-black mb-2 font-mont uppercase tracking-tight">{hs.title}</h4>
                                                                            <p className="text-[11px] text-zinc-500 font-medium leading-relaxed">{hs.body}</p>
                                                                            <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white border-t border-l border-zinc-100 rotate-45"></div>
                                                                        </div>
                                                                    )}
                                                                </div>
                                                            ))}
                                                        </div>
                                                    ) : (
                                                        <img src={block.content.url} alt="" className="w-full aspect-video object-cover transition-transform duration-[2s] group-hover:scale-105" />
                                                    )
                                                ) : (
                                                    <video
                                                        src={block.content.url}
                                                        controls
                                                        onEnded={() => trackInstructionTrigger(block.id, true)}
                                                        className="w-full aspect-video object-cover"
                                                    />
                                                )
                                            ) : (
                                                <div className="aspect-video bg-zinc-900 flex flex-col items-center justify-center text-zinc-500">
                                                    <PlayCircle size={48} className="text-brand-orange mb-4 opacity-50" />
                                                    <span className="text-[9px] font-bold uppercase tracking-[0.2em]">Asset Pending</span>
                                                </div>
                                            )}
                                        </div>
                                    )}
                                </div>
                            ))}

                            <div className="pt-24 text-center">
                                <div className="w-16 h-16 bg-white rounded border border-zinc-100 shadow-premium flex items-center justify-center mx-auto mb-6">
                                    <CheckCircle2 size={32} className="text-green-500" />
                                </div>
                                <h3 className="text-3xl font-bold text-brand-black mb-3 tracking-tight font-mont">Sync Complete<span className="text-brand-orange">.</span></h3>
                                <div className="flex items-center justify-center gap-6 mb-10">
                                    <div className="flex flex-col items-center">
                                        <div className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-1">Architecture Progress</div>
                                        <div className="text-xl font-black text-brand-black font-mont">{progress}%</div>
                                    </div>
                                    <div className="w-px h-10 bg-zinc-100"></div>
                                    <div className="flex flex-col items-center">
                                        <div className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-1">Final Score</div>
                                        <div className="text-xl font-black text-brand-orange font-mont">{score} <span className="text-zinc-200 text-sm">/ {maxScore}</span></div>
                                    </div>
                                </div>
                                <button
                                    onClick={onClose}
                                    className="px-10 py-4 bg-brand-black text-white rounded font-bold uppercase tracking-[0.2em] text-[10px] shadow-premium hover:bg-zinc-800 transition-all duration-300 flex items-center gap-3 mx-auto active:scale-[0.98]"
                                >
                                    End Session <ArrowRight size={16} />
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {
                    (type === 'complex' || type === 'immersive') && (
                        <div className="h-full flex flex-col items-center justify-center p-12 text-center">
                            <div className="w-16 h-16 bg-zinc-50 border border-zinc-100 rounded flex items-center justify-center mb-8 shadow-soft">
                                <Zap size={32} className="text-brand-orange" />
                            </div>
                            <h2 className="text-2xl font-bold text-brand-black mb-3 font-mont">Synchronizing Engine</h2>
                            <p className="text-zinc-500 text-sm font-medium">Preview bridge for {type} structures is establishing connection.</p>
                        </div>
                    )
                }
            </main >
        </div >
    );
};
