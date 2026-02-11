import React, { useState, useEffect } from 'react';
import {
    Plus,
    Type,
    Image as ImageIcon,
    Video,
    HelpCircle,
    GripVertical,
    Trash2,
    Copy,
    ChevronDown,
    Sparkles,
    Layout,
    Heading1,
    Heading2,
    Heading3,
    CreditCard,
    Table as TableIcon,
    GitGraph,
    MoreHorizontal,
    Flag,
    AlignJustify,
    Layers,
    CheckSquare,
    Type as TypeInput,
    Puzzle,
    TextCursorInput,
    Rows,
    Columns,
    MinusSquare,
    Square,
    Check,
    Map,
    Zap,
    CheckCircle2,
    MousePointer2,
    X,
    Layout as LayoutIcon,
    Music,
    Volume2,
    PlayCircle,
    FileAudio,
    FileImage
} from 'lucide-react';
import { AssetLibrary } from './AssetLibrary';
import { Asset } from '../services/assetService';

interface Block {
    id: string;
    type: string;
    content: any;
}

interface LinearEditorProps {
    initialData?: any;
    onChange: (data: any) => void;
}

export const LinearEditor: React.FC<LinearEditorProps> = ({ initialData, onChange }) => {
    const [title, setTitle] = useState(initialData?.title || "New Strategic Instruction");
    const [blocks, setBlocks] = useState<Block[]>(initialData?.blocks || [
        { id: '1', type: 'text', content: { title: 'Chapter Opening', body: 'Initialize your learning module with strategic content. This block-based architect allows for responsive, high-fidelity microlearning.' } }
    ]);
    const [showBlockSelector, setShowBlockSelector] = useState(false);
    const [showAssetLibrary, setShowAssetLibrary] = useState(false);
    const [activeBlockId, setActiveBlockId] = useState<string | null>(null);
    const [showStructureNavigator, setShowStructureNavigator] = useState(true);

    useEffect(() => {
        onChange({ title, blocks });
    }, [title, blocks]);

    const addBlock = (type: string, variant: string = 'standard') => {
        const id = Math.random().toString(36).substr(2, 9);
        let initialContent: any = {};

        // TEXT CATEGORY
        if (type === 'text') {
            initialContent = { title: 'Heading', body: 'Strategic content synthesis...', variant };
            if (variant === '2col') initialContent = { title: 'Duo-Logic', bodyLeft: 'Node A perspective...', bodyRight: 'Node B perspective...', variant };
            if (variant === '3col') initialContent = { title: 'Tri-Logic', body1: 'Column 1', body2: 'Column 2', body3: 'Column 3', variant };
        }

        // INTERACTIVE CATEGORY
        if (type === 'flipcards') initialContent = { cards: [{ front: 'Concept', back: 'Analysis' }, { front: 'Concept', back: 'Analysis' }] };
        if (type === 'accordion') initialContent = { items: [{ title: 'Module A', body: 'Detail' }, { title: 'Module B', body: 'Detail' }] };
        if (type === 'table') initialContent = { rows: [], configNeeded: true };
        if (type === 'button') initialContent = { text: 'Next Synthesis Step', action: 'continue' };

        // KNOWLEDGE CAPTURE
        if (type.startsWith('question-')) {
            initialContent = {
                question: 'Analyze the architectural vector?',
                description: '',
                url: '',
                options: [
                    { text: 'Optimal Path', isCorrect: true },
                    { text: 'Sub-optimal Path', isCorrect: false },
                    { text: 'Critical Error Path', isCorrect: false }
                ],
                points: 10,
                feedbackCorrect: 'Synthesis successful. Your logic is sound.',
                feedbackIncorrect: 'Synthesis failed. Re-evaluate the architectural parameters.',
                branching: { type: 'sequential', jumpTo: '' }
            };
        }

        // MISC
        if (type === 'divider') initialContent = { style: 'solid' };
        if (type === 'continue') initialContent = { label: 'Continue Synthesis' };
        if (type === 'image' && variant === 'hotspots') initialContent = { variant: 'hotspots', hotspots: [], url: '' };

        const newBlock: Block = { id, type: type as any, content: initialContent };
        setBlocks([...blocks, newBlock]);
        setShowBlockSelector(false);
    };

    const updateBlockContent = (id: string, newContent: any) => {
        setBlocks(blocks.map(b => b.id === id ? { ...b, content: { ...b.content, ...newContent } } : b));
    };

    const removeBlock = (id: string) => {
        setBlocks(blocks.filter(b => b.id !== id));
    };

    const moveBlock = (index: number, direction: 'up' | 'down') => {
        const newBlocks = [...blocks];
        const targetIndex = direction === 'up' ? index - 1 : index + 1;
        if (targetIndex >= 0 && targetIndex < newBlocks.length) {
            [newBlocks[index], newBlocks[targetIndex]] = [newBlocks[targetIndex], newBlocks[index]];
            setBlocks(newBlocks);
        }
    };

    const openAssetLibrary = (blockId: string) => {
        setActiveBlockId(blockId);
        setShowAssetLibrary(true);
    };

    const handleAssetSelect = (asset: Asset) => {
        if (activeBlockId) {
            updateBlockContent(activeBlockId, { url: asset.url, name: asset.name });
        }
        setShowAssetLibrary(false);
        setActiveBlockId(null);
    };

    return (
        <div className="flex-1 flex flex-col bg-white overflow-hidden">
            {/* LOCAL EDITOR HEADER */}
            <div className="px-12 py-6 border-b border-zinc-100 section-blush shrink-0">
                <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="text-3xl font-bold text-brand-black bg-transparent border-none outline-none w-full placeholder:text-zinc-200 font-mont tracking-tight"
                />
                <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center gap-6">
                        <button
                            onClick={() => setShowStructureNavigator(!showStructureNavigator)}
                            className={`p-2.5 rounded transition-fluid ${showStructureNavigator ? 'bg-brand-black text-white shadow-premium' : 'bg-white text-zinc-500 border border-zinc-200 shadow-sm hover:border-brand-orange/30'}`}
                            title={showStructureNavigator ? 'Hide Navigator' : 'Show Navigator'}
                        >
                            <Map size={18} />
                        </button>
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-2">
                                <span className="eyebrow text-[10px] text-brand-orange m-0">Framework Architect</span>
                            </div>
                            <div className="w-1 h-3 bg-zinc-200 rounded-full"></div>
                            <span className="eyebrow text-[9px] text-zinc-400 m-0">{blocks.length} Sequential Nodes</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex-1 flex overflow-hidden relative">
                {/* STRUCTURE NAVIGATOR (SIDEBAR) */}
                <aside
                    className={`bg-zinc-50/20 border-r border-zinc-100 transition-all duration-500 ease-fluid overflow-hidden flex flex-col ${showStructureNavigator ? 'w-80 opacity-100' : 'w-0 opacity-0'
                        }`}
                >
                    <div className="p-8 border-b border-zinc-100 flex justify-between items-center shrink-0 bg-white">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-brand-orange rounded flex items-center justify-center shadow-glow">
                                <Map size={16} className="text-white" />
                            </div>
                            <span className="eyebrow text-[10px] text-brand-black m-0">Logic Navigator</span>
                        </div>
                    </div>

                    <div className="flex-1 overflow-y-auto p-6 custom-scrollbar space-y-3">
                        {blocks.map((block, index) => (
                            <div
                                key={block.id}
                                className="group/nav bg-white rounded border border-zinc-100 p-4 transition-fluid hover:border-brand-orange/20 hover:shadow-soft cursor-pointer relative"
                                onClick={() => document.getElementById(`editor-block-${block.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })}
                            >
                                <div className="flex items-center gap-4">
                                    <div className={`p-2 rounded shadow-sm text-white ${block.type === 'text' ? 'bg-brand-black' :
                                        block.type.startsWith('question-') ? 'bg-brand-orange' : 'bg-zinc-600'
                                        }`}>
                                        {block.type === 'text' ? <Type size={12} /> :
                                            block.type === 'image' ? <ImageIcon size={12} /> :
                                                block.type.startsWith('question-') ? <HelpCircle size={12} /> : <Layers size={12} />}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="text-[9px] font-bold text-zinc-300 uppercase tracking-tight">Node 0{index + 1}</div>
                                        <div className="text-[11px] font-bold text-brand-black truncate font-mont">
                                            {block.content.title || block.content.question || block.type.replace('-', ' ')}
                                        </div>
                                    </div>
                                    <div className="flex flex-col gap-1 opacity-0 group-hover/nav:opacity-100 transition-opacity">
                                        <button
                                            onClick={(e) => { e.stopPropagation(); moveBlock(index, 'up'); }}
                                            disabled={index === 0}
                                            className="text-zinc-400 hover:text-brand-orange disabled:opacity-30 p-1"
                                        ><ChevronDown size={14} className="rotate-180" /></button>
                                        <button
                                            onClick={(e) => { e.stopPropagation(); moveBlock(index, 'down'); }}
                                            disabled={index === blocks.length - 1}
                                            className="text-zinc-400 hover:text-brand-orange disabled:opacity-30 p-1"
                                        ><ChevronDown size={14} /></button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="p-8 shrink-0 border-t border-zinc-100 bg-white shadow-[0_-10px_30px_rgba(0,0,0,0.02)]">
                        <button
                            onClick={() => setShowBlockSelector(true)}
                            className="btn btn-primary w-full py-4 text-[10px] gap-3"
                        >
                            <Plus size={18} />
                            <span>Append Segment</span>
                        </button>
                    </div>
                </aside>

                {/* MAIN CONTENT AREA */}
                <div className="flex-1 overflow-y-auto custom-scrollbar bg-white">
                    <div className="max-w-5xl mx-auto p-16 space-y-12 pb-32">
                        {blocks.map((block, index) => (
                            <div
                                key={block.id}
                                id={`editor-block-${block.id}`}
                                className="group relative bg-white border border-zinc-100 hover:border-brand-orange/20 rounded-lg p-12 transition-fluid shadow-soft hover:shadow-premium scroll-mt-20 font-inter"
                            >
                                {/* Block Tools */}
                                <div className="absolute -left-12 top-0 flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-all duration-300">
                                    <ToolIconButton icon={<GripVertical size={16} />} onClick={() => { }} />
                                    <ToolIconButton icon={<Trash2 size={16} />} onClick={() => removeBlock(block.id)} danger />
                                </div>

                                <div className="space-y-8">
                                    {block.type === 'text' && (
                                        <div className="space-y-6">
                                            {(['h1', 'h2', 'h3'].includes(block.content.variant)) ? (
                                                <div
                                                    contentEditable
                                                    onBlur={(e) => updateBlockContent(block.id, { title: e.currentTarget.innerText })}
                                                    suppressContentEditableWarning
                                                    className={`font-bold text-brand-black outline-none empty:before:content-['Heading'] empty:before:text-zinc-200 font-mont ${block.content.variant === 'h1' ? 'text-4xl' : block.content.variant === 'h2' ? 'text-3xl' : 'text-2xl'
                                                        }`}
                                                >
                                                    {block.content.title}
                                                </div>
                                            ) : block.content.variant === '2col' ? (
                                                <div className="grid grid-cols-2 gap-12">
                                                    <div contentEditable onBlur={(e) => updateBlockContent(block.id, { bodyLeft: e.currentTarget.innerText })} suppressContentEditableWarning className="outline-none text-base text-zinc-600 border-b border-transparent focus:border-brand-orange/20 pb-2 leading-relaxed">{block.content.bodyLeft}</div>
                                                    <div contentEditable onBlur={(e) => updateBlockContent(block.id, { bodyRight: e.currentTarget.innerText })} suppressContentEditableWarning className="outline-none text-base text-zinc-600 border-b border-transparent focus:border-brand-orange/20 pb-2 leading-relaxed">{block.content.bodyRight}</div>
                                                </div>
                                            ) : block.content.variant === '3col' ? (
                                                <div className="grid grid-cols-3 gap-8">
                                                    <div contentEditable onBlur={(e) => updateBlockContent(block.id, { body1: e.currentTarget.innerText })} suppressContentEditableWarning className="outline-none text-sm text-zinc-600 border-b border-transparent focus:border-brand-orange/20 pb-2 leading-relaxed">{block.content.body1}</div>
                                                    <div contentEditable onBlur={(e) => updateBlockContent(block.id, { body2: e.currentTarget.innerText })} suppressContentEditableWarning className="outline-none text-sm text-zinc-600 border-b border-transparent focus:border-brand-orange/20 pb-2 leading-relaxed">{block.content.body2}</div>
                                                    <div contentEditable onBlur={(e) => updateBlockContent(block.id, { body3: e.currentTarget.innerText })} suppressContentEditableWarning className="outline-none text-sm text-zinc-600 border-b border-transparent focus:border-brand-orange/20 pb-2 leading-relaxed">{block.content.body3}</div>
                                                </div>
                                            ) : (
                                                <>
                                                    <div
                                                        contentEditable
                                                        onBlur={(e) => updateBlockContent(block.id, { title: e.currentTarget.innerText })}
                                                        suppressContentEditableWarning
                                                        className="text-2xl font-bold text-brand-black outline-none empty:before:content-['Header'] empty:before:text-zinc-200 font-mont"
                                                    >
                                                        {block.content.title}
                                                    </div>
                                                    <div
                                                        contentEditable
                                                        onBlur={(e) => updateBlockContent(block.id, { body: e.currentTarget.innerText })}
                                                        suppressContentEditableWarning
                                                        className="text-zinc-600 text-lg font-medium outline-none empty:before:content-['Body_Content'] empty:before:text-zinc-100 leading-relaxed"
                                                    >
                                                        {block.content.body}
                                                    </div>
                                                </>
                                            )}
                                        </div>
                                    )}

                                    {block.type === 'flipcards' && (
                                        <div className="grid grid-cols-2 gap-6">
                                            {block.content.cards.map((card: any, i: number) => (
                                                <div key={i} className="aspect-video bg-zinc-50 rounded border border-dashed border-zinc-200 flex items-center justify-center p-6 text-center group/card transition-fluid hover:bg-white hover:border-brand-orange/20 hover:shadow-soft">
                                                    <div className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 group-hover/card:text-brand-orange transition-colors">Card Node {i + 1} Editor</div>
                                                </div>
                                            ))}
                                        </div>
                                    )}

                                    {block.type === 'accordion' && (
                                        <div className="space-y-4">
                                            <div className="flex flex-col gap-4">
                                                {block.content.items.map((item: any, i: number) => (
                                                    <div key={i} className="group/item bg-zinc-50 rounded border border-zinc-100 p-6 space-y-4 transition-fluid hover:bg-white hover:shadow-soft">
                                                        <div className="flex justify-between items-center gap-4">
                                                            <div className="flex items-center gap-2">
                                                                <div className="flex flex-col gap-1">
                                                                    <button
                                                                        disabled={i === 0}
                                                                        onClick={() => {
                                                                            const items = [...block.content.items];
                                                                            [items[i], items[i - 1]] = [items[i - 1], items[i]];
                                                                            updateBlockContent(block.id, { items });
                                                                        }}
                                                                        className="text-zinc-300 hover:text-brand-orange disabled:opacity-0 transition-fluid"
                                                                    >
                                                                        <LayoutIcon size={12} className="rotate-180" />
                                                                    </button>
                                                                    <button
                                                                        disabled={i === block.content.items.length - 1}
                                                                        onClick={() => {
                                                                            const items = [...block.content.items];
                                                                            [items[i], items[i + 1]] = [items[i + 1], items[i]];
                                                                            updateBlockContent(block.id, { items });
                                                                        }}
                                                                        className="text-zinc-300 hover:text-brand-orange disabled:opacity-0 transition-fluid"
                                                                    >
                                                                        <LayoutIcon size={12} />
                                                                    </button>
                                                                </div>
                                                                <div
                                                                    contentEditable
                                                                    suppressContentEditableWarning
                                                                    onBlur={(e) => {
                                                                        const items = [...block.content.items];
                                                                        items[i].title = e.currentTarget.innerText;
                                                                        updateBlockContent(block.id, { items });
                                                                    }}
                                                                    className="text-sm font-bold text-brand-black uppercase tracking-widest outline-none empty:before:content-['Tab_Title'] empty:before:text-zinc-300 border-b border-transparent focus:border-brand-orange/20 font-mont"
                                                                >
                                                                    {item.title}
                                                                </div>
                                                            </div>
                                                            <button
                                                                onClick={() => {
                                                                    const items = block.content.items.filter((_: any, idx: number) => idx !== i);
                                                                    updateBlockContent(block.id, { items });
                                                                }}
                                                                className="p-2 text-zinc-300 hover:text-red-500 hover:bg-red-50 rounded transition-fluid"
                                                            >
                                                                <Trash2 size={14} />
                                                            </button>
                                                        </div>
                                                        <div
                                                            contentEditable
                                                            suppressContentEditableWarning
                                                            onBlur={(e) => {
                                                                const items = [...block.content.items];
                                                                items[i].body = e.currentTarget.innerText;
                                                                updateBlockContent(block.id, { items });
                                                            }}
                                                            className="text-sm text-zinc-600 font-medium outline-none empty:before:content-['Expandable_content_goes_here...'] empty:before:text-zinc-200 leading-relaxed"
                                                        >
                                                            {item.body}
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                            <button
                                                onClick={() => {
                                                    const items = [...block.content.items, { title: 'New Synthesis Tab', body: 'Add strategic details here.' }];
                                                    updateBlockContent(block.id, { items });
                                                }}
                                                className="w-full py-4 border border-dashed border-zinc-200 rounded text-[10px] font-bold uppercase tracking-widest text-zinc-400 hover:text-brand-orange hover:border-brand-orange/20 hover:bg-orange-50/10 transition-fluid flex items-center justify-center gap-2 font-mont"
                                            >
                                                <Plus size={14} /> Add New Logic Tab
                                            </button>
                                        </div>
                                    )}

                                    {block.type === 'table' && (
                                        <div className="space-y-6">
                                            {block.content.configNeeded ? (
                                                <div className="p-12 bg-zinc-50 rounded-lg border border-dashed border-zinc-200 text-center space-y-8 animate-in zoom-in-95 duration-500">
                                                    <div className="w-16 h-16 bg-white rounded border border-zinc-100 shadow-soft flex items-center justify-center mx-auto text-brand-orange">
                                                        <TableIcon size={32} />
                                                    </div>
                                                    <div>
                                                        <h4 className="text-xl font-bold text-brand-black font-mont underline decoration-brand-orange/30 decoration-4 underline-offset-4">Table Architect</h4>
                                                        <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest mt-2">Configure structural dimensions</p>
                                                    </div>
                                                    <div className="flex justify-center gap-8">
                                                        <div className="space-y-2">
                                                            <label className="text-[10px] font-bold uppercase text-zinc-400 tracking-widest">Rows</label>
                                                            <input id={`rows-${block.id}`} type="number" defaultValue={3} className="w-20 p-4 bg-white rounded border border-zinc-100 font-bold text-center outline-none focus:border-brand-orange transition-fluid" />
                                                        </div>
                                                        <div className="space-y-2">
                                                            <label className="text-[10px] font-bold uppercase text-zinc-400 tracking-widest">Cols</label>
                                                            <input id={`cols-${block.id}`} type="number" defaultValue={3} className="w-20 p-4 bg-white rounded border border-zinc-100 font-bold text-center outline-none focus:border-brand-orange transition-fluid" />
                                                        </div>
                                                    </div>
                                                    <button
                                                        onClick={() => {
                                                            const r = parseInt((document.getElementById(`rows-${block.id}`) as HTMLInputElement).value) || 3;
                                                            const c = parseInt((document.getElementById(`cols-${block.id}`) as HTMLInputElement).value) || 3;
                                                            const rows = Array(r).fill(0).map(() => Array(c).fill(0).map(() => ({ text: 'Value', color: '#FFFFFF', size: '14px', font: 'Montserrat' })));
                                                            updateBlockContent(block.id, { rows, configNeeded: false });
                                                        }}
                                                        className="px-10 py-4 bg-brand-black text-white rounded font-bold uppercase text-[10px] tracking-widest hover:bg-zinc-800 transition-fluid shadow-premium"
                                                    >
                                                        Initialize Matrix
                                                    </button>
                                                </div>
                                            ) : (
                                                <div className="overflow-x-auto rounded-3xl border border-slate-100 bg-white shadow-sm">
                                                    <table className="w-full border-collapse">
                                                        <tbody>
                                                            {block.content.rows.map((row: any, ri: number) => (
                                                                <tr key={ri}>
                                                                    {row.map((cell: any, ci: number) => (
                                                                        <td
                                                                            key={ci}
                                                                            className="border border-slate-100 p-0 relative group/cell min-w-[120px]"
                                                                            style={{ backgroundColor: cell.color }}
                                                                        >
                                                                            <div
                                                                                contentEditable
                                                                                suppressContentEditableWarning
                                                                                onBlur={(e) => {
                                                                                    const newRows = [...block.content.rows];
                                                                                    newRows[ri][ci].text = e.currentTarget.innerText;
                                                                                    updateBlockContent(block.id, { rows: newRows });
                                                                                }}
                                                                                className="p-4 outline-none min-h-[60px] font-bold text-[#1A1A1A]"
                                                                                style={{ fontSize: cell.size, fontFamily: cell.font }}
                                                                            >
                                                                                {cell.text}
                                                                            </div>
                                                                            <div className="absolute top-2 right-2 opacity-0 group-hover/cell:opacity-100 transition-all flex items-center gap-1 z-10 bg-white/80 backdrop-blur-sm p-1 rounded-lg border border-slate-100 shadow-sm">
                                                                                <input
                                                                                    type="color"
                                                                                    value={cell.color}
                                                                                    onChange={(e) => {
                                                                                        const newRows = [...block.content.rows];
                                                                                        newRows[ri][ci].color = e.target.value;
                                                                                        updateBlockContent(block.id, { rows: newRows });
                                                                                    }}
                                                                                    className="w-5 h-5 rounded cursor-pointer border-none bg-transparent"
                                                                                />
                                                                                <select
                                                                                    value={cell.size}
                                                                                    onChange={(e) => {
                                                                                        const newRows = [...block.content.rows];
                                                                                        newRows[ri][ci].size = e.target.value;
                                                                                        updateBlockContent(block.id, { rows: newRows });
                                                                                    }}
                                                                                    className="text-[9px] font-black bg-transparent border-none outline-none text-[#1A1A1A] uppercase tracking-tighter"
                                                                                >
                                                                                    <option value="12px">XS</option>
                                                                                    <option value="14px">SM</option>
                                                                                    <option value="18px">MD</option>
                                                                                    <option value="24px">LG</option>
                                                                                    <option value="32px">XL</option>
                                                                                </select>
                                                                            </div>
                                                                        </td>
                                                                    ))}
                                                                </tr>
                                                            ))}
                                                        </tbody>
                                                    </table>
                                                </div>
                                            )}
                                        </div>
                                    )}

                                    {block.type === 'flowchart' && (
                                        <div className="aspect-video bg-zinc-900 rounded-lg flex flex-col items-center justify-center text-white border border-white/5 shadow-premium">
                                            <GitGraph size={48} className="text-brand-orange mb-4 opacity-80" />
                                            <span className="text-[10px] font-bold uppercase tracking-widest opacity-40 font-mont text-zinc-300">Flowchart Logic Designer</span>
                                        </div>
                                    )}

                                    {block.type === 'divider' && <div className="h-[1px] bg-zinc-100 my-8"></div>}

                                    {block.type.startsWith('question-') && (
                                        <div className="space-y-8">
                                            <div className="flex justify-between items-center bg-zinc-50 p-4 rounded border border-zinc-100">
                                                <div className="flex items-center gap-2">
                                                    <span className="h-[1px] w-3 bg-brand-orange"></span>
                                                    <span className="text-[10px] font-bold uppercase tracking-widest text-brand-orange font-mont">Knowledge Check Architect</span>
                                                </div>
                                                <div className="flex items-center gap-4">
                                                    <div className="flex items-center gap-2">
                                                        <Zap size={14} className="text-brand-orange" />
                                                        <input
                                                            type="number"
                                                            value={block.content.points}
                                                            onChange={(e) => updateBlockContent(block.id, { points: parseInt(e.target.value) })}
                                                            className="w-12 bg-transparent font-bold text-brand-black text-sm outline-none border-b border-brand-orange/20"
                                                        />
                                                        <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Pts</span>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="space-y-4">
                                                <div
                                                    contentEditable
                                                    onBlur={(e) => updateBlockContent(block.id, { question: e.currentTarget.innerText })}
                                                    suppressContentEditableWarning
                                                    className="text-2xl font-bold text-brand-black outline-none border-b border-transparent focus:border-brand-orange/10 pb-2 empty:before:content-['Enter_Question...'] empty:before:text-zinc-200 font-mont"
                                                >
                                                    {block.content.question}
                                                </div>
                                                <div
                                                    contentEditable
                                                    onBlur={(e) => updateBlockContent(block.id, { description: e.currentTarget.innerText })}
                                                    suppressContentEditableWarning
                                                    className="text-sm text-zinc-500 outline-none border-b border-transparent focus:border-brand-orange/10 pb-2 empty:before:content-['Add_description_or_instructions...'] empty:before:text-zinc-200"
                                                >
                                                    {block.content.description}
                                                </div>
                                            </div>

                                            {/* MEDIA SECTION */}
                                            <div className="bg-zinc-50/50 rounded-xl border border-zinc-100 p-6 flex items-center justify-between group/media">
                                                {block.content.url ? (
                                                    <div className="flex items-center gap-4 flex-1">
                                                        <div className="w-16 h-16 rounded-lg bg-white shadow-soft border border-zinc-100 flex items-center justify-center overflow-hidden shrink-0">
                                                            {block.content.url.match(/\.(mp3|wav|ogg)$/i) ? (
                                                                <Music size={24} className="text-brand-orange" />
                                                            ) : block.content.url.match(/\.(mp4|webm)$/i) ? (
                                                                <PlayCircle size={24} className="text-brand-orange" />
                                                            ) : (
                                                                <img src={block.content.url} alt="Media" className="w-full h-full object-cover" />
                                                            )}
                                                        </div>
                                                        <div className="flex-1 min-w-0">
                                                            <div className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-1">Attached Media</div>
                                                            <div className="text-xs font-bold text-brand-black truncate">{block.content.name || 'Architecture Asset'}</div>
                                                        </div>
                                                        <div className="flex items-center gap-2 pr-2">
                                                            <button
                                                                onClick={() => openAssetLibrary(block.id)}
                                                                className="p-2 text-zinc-400 hover:text-brand-orange transition-colors"
                                                            >
                                                                <LayoutIcon size={16} />
                                                            </button>
                                                            <button
                                                                onClick={() => updateBlockContent(block.id, { url: '', name: '' })}
                                                                className="p-2 text-zinc-400 hover:text-red-500 transition-colors"
                                                            >
                                                                <Trash2 size={16} />
                                                            </button>
                                                        </div>
                                                    </div>
                                                ) : (
                                                    <div className="flex items-center justify-center w-full py-2 border-2 border-dashed border-zinc-200 rounded-lg hover:border-brand-orange/30 hover:bg-white transition-fluid cursor-pointer"
                                                        onClick={() => openAssetLibrary(block.id)}>
                                                        <div className="flex items-center gap-3 text-zinc-400 font-mont font-bold uppercase tracking-widest text-[10px]">
                                                            <FileImage size={18} />
                                                            <span>Upload Learning Media</span>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>

                                            {/* ANSWERS SECTION */}
                                            <div className="space-y-4">
                                                <div className="flex items-center justify-between">
                                                    <div className="flex items-center gap-2">
                                                        <span className="h-[1px] w-2 bg-zinc-300"></span>
                                                        <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest font-mont">Response Architect</span>
                                                    </div>
                                                    <button
                                                        onClick={() => {
                                                            const options = [...block.content.options, { text: 'New Synthesis Option', isCorrect: false }];
                                                            updateBlockContent(block.id, { options });
                                                        }}
                                                        className="text-[9px] font-bold text-brand-orange uppercase tracking-widest hover:underline decoration-2 underline-offset-4"
                                                    >
                                                        + Add Logic Option
                                                    </button>
                                                </div>

                                                <div className="grid grid-cols-1 gap-3">
                                                    {block.content.options.map((opt: any, i: number) => (
                                                        <div key={i} className="group/opt flex items-center gap-4 bg-white p-4 rounded-xl border border-zinc-100 shadow-premium group-hover:border-brand-orange/20 transition-fluid">
                                                            <button
                                                                onClick={() => {
                                                                    const options = [...block.content.options];
                                                                    if (block.type === 'question-mcq') {
                                                                        options.forEach((o, idx) => o.isCorrect = idx === i);
                                                                    } else {
                                                                        options[i].isCorrect = !options[i].isCorrect;
                                                                    }
                                                                    updateBlockContent(block.id, { options });
                                                                }}
                                                                className={`w-10 h-10 rounded-lg flex items-center justify-center transition-fluid shrink-0 ${opt.isCorrect ? 'bg-brand-orange text-white shadow-glow' : 'bg-zinc-50 text-zinc-300 hover:bg-zinc-100'}`}
                                                            >
                                                                {block.type === 'question-mcq' ? (
                                                                    <div className={`w-3 h-3 rounded-full border-2 ${opt.isCorrect ? 'bg-white border-white' : 'border-zinc-300'}`} />
                                                                ) : (
                                                                    <Check size={18} strokeWidth={3} className={opt.isCorrect ? 'opacity-100' : 'opacity-0'} />
                                                                )}
                                                            </button>
                                                            <input
                                                                type="text"
                                                                value={opt.text}
                                                                onChange={(e) => {
                                                                    const options = [...block.content.options];
                                                                    options[i].text = e.target.value;
                                                                    updateBlockContent(block.id, { options });
                                                                }}
                                                                className="flex-1 bg-transparent text-sm font-bold text-brand-black outline-none border-none placeholder:text-zinc-200"
                                                                placeholder="Enter synthesis option..."
                                                            />
                                                            <button
                                                                onClick={() => {
                                                                    const options = block.content.options.filter((_: any, idx: number) => idx !== i);
                                                                    updateBlockContent(block.id, { options });
                                                                }}
                                                                className="opacity-0 group-hover/opt:opacity-100 p-2 text-zinc-300 hover:text-red-500 transition-colors"
                                                            >
                                                                <Trash2 size={14} />
                                                            </button>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>

                                            <div className="grid grid-cols-2 gap-8 pt-10 border-t border-zinc-100">
                                                <div className="space-y-4">
                                                    <div className="flex items-center gap-2">
                                                        <span className="h-[1px] w-2 bg-zinc-300"></span>
                                                        <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest font-mont">Feedback Systems</span>
                                                    </div>
                                                    <div className="space-y-2">
                                                        <label className="text-[8px] font-bold uppercase text-zinc-400 tracking-[0.2em]">On Success</label>
                                                        <textarea
                                                            value={block.content.feedbackCorrect}
                                                            onChange={(e) => updateBlockContent(block.id, { feedbackCorrect: e.target.value })}
                                                            className="w-full p-4 bg-orange-50/20 rounded text-xs font-medium text-zinc-600 outline-none border border-transparent focus:border-brand-orange/20 min-h-[80px] transition-fluid"
                                                        />
                                                    </div>
                                                    <div className="space-y-2">
                                                        <label className="text-[8px] font-bold uppercase text-zinc-400 tracking-[0.2em]">On Revision</label>
                                                        <textarea
                                                            value={block.content.feedbackIncorrect}
                                                            onChange={(e) => updateBlockContent(block.id, { feedbackIncorrect: e.target.value })}
                                                            className="w-full p-4 bg-zinc-50 rounded text-xs font-medium text-zinc-600 outline-none border border-transparent focus:border-zinc-200 min-h-[80px] transition-fluid"
                                                        />
                                                    </div>
                                                </div>
                                                <div className="space-y-4">
                                                    <div className="flex items-center gap-2">
                                                        <span className="h-[1px] w-2 bg-zinc-300"></span>
                                                        <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest font-mont">Instructional Branching</span>
                                                    </div>
                                                    <div className="space-y-4 p-6 bg-zinc-50/50 rounded border border-zinc-100">
                                                        <div className="flex items-center gap-3">
                                                            <div className={`w-2.5 h-2.5 rounded-full ${block.content.branching?.type === 'branch' ? 'bg-brand-orange shadow-glow' : 'bg-zinc-200'}`}></div>
                                                            <select
                                                                value={block.content.branching?.type}
                                                                onChange={(e) => updateBlockContent(block.id, { branching: { ...block.content.branching, type: e.target.value } })}
                                                                className="bg-transparent text-[10px] font-bold uppercase tracking-widest text-brand-black outline-none cursor-pointer font-mont"
                                                            >
                                                                <option value="sequential">Next Immediate Segment</option>
                                                                <option value="branch">Structural Jump (Branch)</option>
                                                            </select>
                                                        </div>
                                                        {block.content.branching?.type === 'branch' && (
                                                            <div className="space-y-2 animate-in slide-in-from-top-2 duration-300">
                                                                <label className="text-[8px] font-bold uppercase text-zinc-400 tracking-[0.2em]">Target Block Destination</label>
                                                                <select
                                                                    value={block.content.branching?.jumpTo}
                                                                    onChange={(e) => updateBlockContent(block.id, { branching: { ...block.content.branching, jumpTo: e.target.value } })}
                                                                    className="w-full p-3 bg-white rounded text-[10px] font-bold text-zinc-600 border border-zinc-100 outline-none focus:border-brand-orange transition-fluid shadow-soft"
                                                                >
                                                                    <option value="">Select Target Destination...</option>
                                                                    {blocks.filter(b => b.id !== block.id).map(b => (
                                                                        <option key={b.id} value={b.id}>
                                                                            [{b.type.toUpperCase()}] {b.content.title || b.content.question || 'Untitled Node'}
                                                                        </option>
                                                                    ))}
                                                                </select>
                                                            </div>
                                                        )}
                                                        <p className="text-[9px] text-zinc-400 font-medium leading-relaxed italic border-l border-zinc-100 pl-3">
                                                            Branching logic determines the learner's navigational vector upon submission of this assessment node.
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {(block.type === 'image' || block.type === 'video') && (
                                        <div className="space-y-4">
                                            {block.content.url ? (
                                                <div className="relative group/media rounded overflow-hidden border border-zinc-100 shadow-soft">
                                                    {block.type === 'image' ? (
                                                        block.content.variant === 'hotspots' ? (
                                                            <div
                                                                className="relative w-full aspect-video cursor-crosshair bg-zinc-900 group/hotspot-container"
                                                                onClick={(e) => {
                                                                    const rect = e.currentTarget.getBoundingClientRect();
                                                                    const x = ((e.clientX - rect.left) / rect.width) * 100;
                                                                    const y = ((e.clientY - rect.top) / rect.height) * 100;

                                                                    // Only add if not clicking an existing marker
                                                                    if ((e.target as HTMLElement).closest('.hotspot-marker')) return;

                                                                    const newHotspot = { id: Math.random().toString(36).substr(2, 9), x, y, title: 'New Interactive Point', body: 'Strategic detail synthesis...' };
                                                                    updateBlockContent(block.id, { hotspots: [...(block.content.hotspots || []), newHotspot] });
                                                                }}
                                                            >
                                                                <img src={block.content.url} alt="" className="w-full h-full object-cover pointer-events-none opacity-80" />

                                                                {block.content.hotspots?.map((hs: any, index: number) => (
                                                                    <div
                                                                        key={hs.id}
                                                                        className="hotspot-marker absolute z-20 group/marker"
                                                                        style={{ left: `${hs.x}%`, top: `${hs.y}%`, transform: 'translate(-50%, -50%)' }}
                                                                        onMouseDown={(e) => {
                                                                            e.stopPropagation();
                                                                            const marker = e.currentTarget;
                                                                            const container = marker.parentElement!;

                                                                            const handleMouseMove = (moveEvent: MouseEvent) => {
                                                                                const rect = container.getBoundingClientRect();
                                                                                const x = Math.max(0, Math.min(100, ((moveEvent.clientX - rect.left) / rect.width) * 100));
                                                                                const y = Math.max(0, Math.min(100, ((moveEvent.clientY - rect.top) / rect.height) * 100));

                                                                                const newHotspots = [...block.content.hotspots];
                                                                                newHotspots[index] = { ...newHotspots[index], x, y };
                                                                                updateBlockContent(block.id, { hotspots: newHotspots });
                                                                            };

                                                                            const handleMouseUp = () => {
                                                                                window.removeEventListener('mousemove', handleMouseMove);
                                                                                window.removeEventListener('mouseup', handleMouseUp);
                                                                            };

                                                                            window.addEventListener('mousemove', handleMouseMove);
                                                                            window.addEventListener('mouseup', handleMouseUp);
                                                                        }}
                                                                    >
                                                                        <div className="w-8 h-8 rounded-full bg-brand-orange border-4 border-white shadow-glow flex items-center justify-center text-white cursor-move hover:scale-110 transition-transform">
                                                                            <Zap size={14} />
                                                                        </div>

                                                                        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-64 bg-white p-4 rounded-lg shadow-premium border border-zinc-100 opacity-0 group-hover/marker:opacity-100 transition-opacity z-30 pointer-events-auto">
                                                                            <input
                                                                                className="w-full font-bold text-brand-black text-xs mb-2 outline-none border-b border-zinc-100 focus:border-brand-orange"
                                                                                value={hs.title}
                                                                                onClick={(e) => e.stopPropagation()}
                                                                                onChange={(e) => {
                                                                                    const next = [...block.content.hotspots];
                                                                                    next[index].title = e.target.value;
                                                                                    updateBlockContent(block.id, { hotspots: next });
                                                                                }}
                                                                            />
                                                                            <textarea
                                                                                className="w-full text-[10px] text-zinc-500 font-medium outline-none resize-none h-20 bg-zinc-50 rounded p-2"
                                                                                value={hs.body}
                                                                                onClick={(e) => e.stopPropagation()}
                                                                                onChange={(e) => {
                                                                                    const next = [...block.content.hotspots];
                                                                                    next[index].body = e.target.value;
                                                                                    updateBlockContent(block.id, { hotspots: next });
                                                                                }}
                                                                            />
                                                                            <button
                                                                                className="mt-2 text-[9px] font-bold text-red-500 uppercase tracking-widest hover:text-red-600 transition-colors"
                                                                                onClick={(e) => {
                                                                                    e.stopPropagation();
                                                                                    const next = block.content.hotspots.filter((_: any, i: number) => i !== index);
                                                                                    updateBlockContent(block.id, { hotspots: next });
                                                                                }}
                                                                            >
                                                                                Remove Node
                                                                            </button>
                                                                        </div>
                                                                    </div>
                                                                ))}

                                                                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                                                    <div className="bg-brand-black/60 backdrop-blur-sm px-6 py-3 rounded-full border border-white/20 text-white font-bold uppercase text-[9px] tracking-[0.2em] opacity-0 group-hover/hotspot-container:opacity-100 transition-opacity duration-500">
                                                                        Click anywhere to deploy Hotspot
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        ) : (
                                                            <img src={block.content.url} alt="" className="w-full aspect-video object-cover" />
                                                        )
                                                    ) : (
                                                        <video src={block.content.url} className="w-full aspect-video object-cover" controls />
                                                    )}
                                                    <div className="absolute top-4 right-4 opacity-0 group-hover/media:opacity-100 transition-fluid z-10">
                                                        <button
                                                            onClick={() => openAssetLibrary(block.id)}
                                                            className="bg-white/90 backdrop-blur-md px-4 py-2 rounded shadow-premium border border-white hover:bg-brand-orange hover:text-white transition-fluid text-brand-black font-bold uppercase text-[9px] tracking-widest flex items-center gap-2"
                                                        >
                                                            <ImageIcon size={14} /> Change Asset
                                                        </button>
                                                    </div>
                                                </div>
                                            ) : (
                                                <div
                                                    onClick={() => openAssetLibrary(block.id)}
                                                    className="aspect-video bg-zinc-50 rounded border border-dashed border-zinc-200 hover:border-brand-orange hover:bg-orange-50/10 transition-fluid cursor-pointer group/upload flex flex-col items-center justify-center p-12"
                                                >
                                                    <div className="w-16 h-16 bg-white rounded shadow-soft flex items-center justify-center mb-6 group-hover/upload:scale-110 transition-transform duration-500 border border-zinc-100">
                                                        {block.type === 'image' ? <ImageIcon className="text-brand-orange" size={32} /> : <Video className="text-brand-orange" size={32} />}
                                                    </div>
                                                    <span className="text-sm font-bold text-brand-black uppercase tracking-widest font-mont">Architect {block.content.variant === 'hotspots' ? 'Hotspot Base' : block.type}</span>
                                                    <p className="text-zinc-400 text-[10px] mt-2 font-bold uppercase tracking-widest opacity-60">Select background image for interaction</p>
                                                </div>
                                            )}
                                            <input
                                                type="text"
                                                placeholder="Add a strategic caption..."
                                                className="w-full bg-transparent border-none outline-none text-xs font-bold text-zinc-400 italic px-4 border-l border-zinc-100 hover:border-brand-orange/30 transition-colors"
                                                value={block.content.caption || ''}
                                                onChange={(e) => updateBlockContent(block.id, { caption: e.target.value })}
                                            />
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}

                        <div className="py-32 flex flex-col items-center border-t border-zinc-50 section-blush rounded-b-2xl">
                            <div className="flex items-center gap-3 mb-10">
                                <span className="h-[1px] w-8 bg-brand-orange"></span>
                                <span className="eyebrow text-[10px] text-brand-black m-0">Architectural Node Synthesis</span>
                                <span className="h-[1px] w-8 bg-brand-orange"></span>
                            </div>
                            <button
                                onClick={() => setShowBlockSelector(true)}
                                className="btn btn-primary px-12 py-5 text-sm gap-4 shadow-xl"
                            >
                                <Plus size={24} />
                                <span>Construct New Block</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {showBlockSelector && (
                <div className="fixed inset-0 z-[300] flex items-center justify-center p-6 bg-[#1A1A1A]/80 backdrop-blur-md animate-in fade-in duration-400 no-print font-inter">
                    <div className="bg-white w-full max-w-5xl rounded-lg shadow-premium overflow-hidden flex flex-col max-h-[90vh] border border-white/10">
                        <header className="p-8 border-b border-zinc-100 flex justify-between items-center bg-zinc-50/30 shrink-0">
                            <div>
                                <h3 className="text-2xl font-bold text-brand-black font-mont">Block Repository<span className="text-brand-orange">.</span></h3>
                                <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest mt-1">Select architectural component for synthesis</p>
                            </div>
                            <button onClick={() => setShowBlockSelector(false)} className="p-2.5 hover:bg-white rounded transition-colors text-zinc-300 hover:text-brand-orange shadow-soft"><X size={20} /></button>
                        </header>

                        <div className="flex-1 overflow-y-auto p-12 custom-scrollbar">
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
                                <SelectorCategory title="Logic & Text" icon={<Type size={20} />}>
                                    <SelectorItem icon={<Type size={16} />} title="Standard Paragraph" desc="Title & Body Content" onClick={() => addBlock('text')} />
                                    <SelectorItem icon={<Heading1 size={16} />} title="Heading 1" desc="Primary Architectural Anchor" onClick={() => addBlock('text', 'h1')} />
                                    <SelectorItem icon={<Heading2 size={16} />} title="Heading 2" desc="Secondary Structural Hub" onClick={() => addBlock('text', 'h2')} />
                                    <SelectorItem icon={<Columns size={16} />} title="2 Columns" desc="Split Logic Analysis" onClick={() => addBlock('text', '2col')} />
                                    <SelectorItem icon={<Columns size={16} />} title="3 Columns" desc="Trilateral Perspectives" onClick={() => addBlock('text', '3col')} />
                                </SelectorCategory>

                                <SelectorCategory title="Visual Media" icon={<ImageIcon size={20} />}>
                                    <SelectorItem icon={<ImageIcon size={16} />} title="Full Width" desc="High-Impact Background" onClick={() => addBlock('image', 'full')} />
                                    <SelectorItem icon={<LayoutIcon size={16} />} title="Side-by-Side" desc="Media + Narrative Flow" onClick={() => addBlock('image', 'split')} />
                                    <SelectorItem icon={<Zap size={16} />} title="Hotspots" desc="Interactive visual nodes" onClick={() => addBlock('image', 'hotspots')} />
                                    <SelectorItem icon={<Video size={16} />} title="Motion Media" desc="Strategic video synthesis" onClick={() => addBlock('video')} />
                                </SelectorCategory>

                                <SelectorCategory title="Interactive" icon={<MousePointer2 size={20} />}>
                                    <SelectorItem icon={<CreditCard size={16} />} title="Flip Cards" desc="Concept/Analysis Pairs" onClick={() => addBlock('flipcards')} />
                                    <SelectorItem icon={<Rows size={16} />} title="Accordion" desc="Vertical logic expansion" onClick={() => addBlock('accordion')} />
                                    <SelectorItem icon={<TableIcon size={16} />} title="Data Table" desc="Structured attribute matrix" onClick={() => addBlock('table')} />
                                    <SelectorItem icon={<GitGraph size={16} />} title="Flowchart" desc="Procedural logic mapping" onClick={() => addBlock('flowchart')} />
                                    <SelectorItem icon={<MoreHorizontal size={16} />} title="Carousel" desc="Horizontal asset sequence" onClick={() => addBlock('carousel')} />
                                </SelectorCategory>

                                <SelectorCategory title="Assessment" icon={<CheckCircle2 size={20} />}>
                                    <SelectorItem icon={<Square size={16} />} title="Multiple Choice" desc="Single path selection" onClick={() => addBlock('question-mcq')} />
                                    <SelectorItem icon={<CheckSquare size={16} />} title="Select All" desc="Multi-factor validation" onClick={() => addBlock('question-select')} />
                                    <SelectorItem icon={<Puzzle size={16} />} title="Mix & Match" desc="Relationship synthesis" onClick={() => addBlock('question-match')} />
                                    <SelectorItem icon={<TextCursorInput size={16} />} title="Fill in Blank" desc="Exact logic retrieval" onClick={() => addBlock('question-fill')} />
                                    <SelectorItem icon={<Layers size={16} />} title="Quiz Group" desc="Composite knowledge check" onClick={() => addBlock('quiz-group')} />
                                </SelectorCategory>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {showAssetLibrary && (
                <AssetLibrary
                    onClose={() => setShowAssetLibrary(false)}
                    onSelect={handleAssetSelect}
                    allowedType={activeBlockId ? blocks.find(b => b.id === activeBlockId)?.type as any : 'all'}
                />
            )}
        </div>
    );
};

function ToolIconButton({ icon, onClick, danger }: any) {
    return (
        <button
            onClick={onClick}
            className={`p-2 rounded transition-fluid border border-transparent ${danger ? 'text-zinc-400 hover:text-red-500 hover:bg-red-50 hover:border-red-100' : 'text-zinc-400 hover:text-brand-orange hover:bg-white hover:border-zinc-100 shadow-soft'
                }`}
        >
            {icon}
        </button>
    )
}

function AddButton({ icon, label, onClick, highlight }: any) {
    return (
        <button
            onClick={onClick}
            className={`flex items-center gap-3 px-6 py-3 rounded transition-fluid group ${highlight
                ? 'bg-brand-orange text-white shadow-premium hover:bg-orange-600 active:scale-[0.98]'
                : 'text-zinc-400 hover:text-brand-black hover:bg-zinc-50 border border-transparent hover:border-zinc-100'
                }`}
        >
            <span className={highlight ? 'text-white' : 'text-zinc-300 group-hover:text-brand-orange transition-colors'}>{icon}</span>
            <span className="text-[10px] font-bold uppercase tracking-widest font-mont">{label}</span>
        </button>
    );
}

function SelectorCategory({ title, icon, children }: any) {
    return (
        <div className="space-y-6">
            <div className="flex items-center gap-3 pb-3 border-b border-zinc-100">
                <div className="w-8 h-8 rounded bg-zinc-50 flex items-center justify-center text-brand-orange shadow-soft border border-zinc-100/50">
                    {icon}
                </div>
                <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400 font-mont">{title}</h4>
            </div>
            <div className="space-y-2">
                {children}
            </div>
        </div>
    );
}

function SelectorItem({ icon, title, desc, onClick }: any) {
    return (
        <button
            onClick={onClick}
            className="w-full p-4 rounded-md flex items-center gap-4 hover:bg-zinc-50 transition-fluid text-left group border border-transparent hover:border-brand-orange/10"
        >
            <div className="w-10 h-10 rounded bg-white shadow-soft flex items-center justify-center text-zinc-400 group-hover:text-brand-orange transition-colors border border-zinc-100">
                {icon}
            </div>
            <div>
                <div className="text-sm font-bold text-brand-black tracking-tight font-mont uppercase">{title}</div>
                <div className="text-[10px] text-zinc-400 font-bold uppercase tracking-tighter mt-0.5">{desc}</div>
            </div>
        </button>
    );
}

