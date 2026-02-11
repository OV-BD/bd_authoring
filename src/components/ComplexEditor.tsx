import React, { useState, useEffect } from 'react';
import {
    Layout,
    Play,
    MousePointer2,
    Type,
    Square,
    Image as ImageIcon,
    ChevronDown,
    Monitor,
    Clock,
    Plus,
    Zap,
    Layers as LayersIcon,
    Maximize2
} from 'lucide-react';
import { AssetLibrary } from './AssetLibrary';
import { Asset } from '../services/assetService';

interface ComplexEditorProps {
    initialData?: any;
    onChange: (data: any) => void;
}

export const ComplexEditor: React.FC<ComplexEditorProps> = ({ initialData, onChange }) => {
    const [title, setTitle] = useState(initialData?.title || "Untitled Complex Module");
    const [scenes, setScenes] = useState(initialData?.scenes || [
        { id: '1', title: 'Introduction Scene', slides: [{ id: 's1', title: 'Slide 1' }] }
    ]);
    const [selectedSlide, setSelectedSlide] = useState('s1');
    const [showAssetLibrary, setShowAssetLibrary] = useState(false);
    const [assetTypeFilter, setAssetTypeFilter] = useState<'image' | 'video' | 'all'>('all');

    useEffect(() => {
        onChange({ title, scenes });
    }, [title, scenes]);

    const handleAssetSelect = (asset: Asset) => {
        console.log("Selected asset for complex slide:", asset);
        // In a real impl, we'd add this object to the canvas
        setShowAssetLibrary(false);
    };

    return (
        <div className="flex-1 flex flex-col bg-slate-100 overflow-hidden">
            {/* Storyline-style Ribbon */}
            <div className="bg-white border-b border-slate-200">
                <div className="flex border-b border-slate-100">
                    <RibbonTab label="Home" active />
                    <RibbonTab label="Insert" />
                    <RibbonTab label="Slides" />
                    <RibbonTab label="Design" />
                </div>
                <div className="h-24 p-2 flex gap-8 items-center bg-slate-50/50">
                    <RibbonGroup label="Slides">
                        <div className="flex flex-col gap-1 items-center">
                            <div className="p-2 bg-white border border-slate-200 rounded shadow-sm hover:bg-slate-50 cursor-pointer text-blue-600">
                                <Plus size={20} />
                            </div>
                            <span className="text-[10px] text-slate-500 font-bold uppercase tracking-tighter">New Slide</span>
                        </div>
                    </RibbonGroup>

                    <RibbonGroup label="Insert">
                        <div className="flex gap-4">
                            <InsertItem icon={<Type size={18} />} label="Text Box" />
                            <InsertItem
                                icon={<ImageIcon size={18} />}
                                label="Picture"
                                onClick={() => { setAssetTypeFilter('image'); setShowAssetLibrary(true); }}
                            />
                            <InsertItem
                                icon={<Monitor size={18} />}
                                label="Video"
                                onClick={() => { setAssetTypeFilter('video'); setShowAssetLibrary(true); }}
                            />
                            <InsertItem icon={<Square size={18} />} label="Shape" />
                        </div>
                    </RibbonGroup>
                </div>
            </div>

            <div className="flex-1 flex overflow-hidden">
                {/* Left Panel: Scenes & Slides */}
                <div className="w-64 bg-white border-r border-slate-200 flex flex-col">
                    <div className="p-3 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                        Scenes
                        <ChevronDown size={14} />
                    </div>
                    <div className="flex-1 overflow-y-auto p-4 space-y-6">
                        {scenes.map((scene: any) => (
                            <div key={scene.id} className="space-y-2">
                                <div className="flex items-center gap-2 text-xs font-bold text-slate-700 uppercase tracking-tight">
                                    {scene.title}
                                </div>
                                <div className="pl-2 space-y-2">
                                    {scene.slides.map((slide: any) => (
                                        <div
                                            key={slide.id}
                                            onClick={() => setSelectedSlide(slide.id)}
                                            className={`p-3 rounded-xl border-2 transition-all cursor-pointer ${selectedSlide === slide.id ? 'border-blue-500 bg-blue-50/50 shadow-sm' : 'border-slate-100 hover:border-slate-200'
                                                }`}
                                        >
                                            <div className="aspect-video bg-white border border-slate-200 rounded-lg mb-2"></div>
                                            <div className="text-[10px] font-bold text-slate-500 text-center uppercase tracking-tighter">{slide.title}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Main Canvas Area */}
                <div className="flex-1 flex flex-col relative bg-slate-200/50 p-12 overflow-auto items-center justify-center">
                    <div className="bg-white shadow-2xl w-full max-w-4xl aspect-video rounded-sm relative border border-slate-300">
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-blue-500 p-8 min-w-[400px]">
                            <h1
                                contentEditable
                                suppressContentEditableWarning
                                onBlur={(e) => setTitle(e.currentTarget.textContent || "")}
                                className="text-5xl font-black text-slate-800 text-center outline-none"
                            >
                                {title}
                            </h1>
                            <div className="absolute -top-1.5 -left-1.5 w-3 h-3 bg-white border-2 border-blue-500"></div>
                            <div className="absolute -top-1.5 -right-1.5 w-3 h-3 bg-white border-2 border-blue-500"></div>
                            <div className="absolute -bottom-1.5 -left-1.5 w-3 h-3 bg-white border-2 border-blue-500"></div>
                            <div className="absolute -bottom-1.5 -right-1.5 w-3 h-3 bg-white border-2 border-blue-500"></div>
                        </div>
                    </div>
                </div>

                {/* Right Panel: Triggers */}
                <div className="w-80 bg-white border-l border-slate-200 flex flex-col">
                    <div className="p-3 border-b border-slate-200 bg-slate-50 text-[10px] font-bold text-slate-600 uppercase tracking-widest">
                        Triggers (Accionadores)
                    </div>
                    <div className="flex-1 p-4">
                        <div className="p-4 bg-blue-50 rounded-2xl border border-blue-100 mb-4">
                            <p className="text-[10px] text-blue-800 font-medium leading-relaxed uppercase">
                                <strong>Trigger:</strong> Mouse Click<br />
                                <strong>Action:</strong> Next Slide
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {showAssetLibrary && (
                <AssetLibrary
                    onClose={() => setShowAssetLibrary(false)}
                    onSelect={handleAssetSelect}
                    allowedType={assetTypeFilter}
                />
            )}
        </div>
    );
};

function RibbonTab({ label, active }: { label: string, active?: boolean }) {
    return (
        <div className={`px-6 py-2 text-[10px] font-bold uppercase tracking-widest cursor-pointer transition-colors ${active ? 'bg-slate-50 border-x border-t border-slate-200 text-blue-600' : 'text-slate-400 hover:text-slate-800'
            }`}>
            {label}
        </div>
    );
}

function RibbonGroup({ label, children }: { label: string, children: any }) {
    return (
        <div className="flex flex-col h-full border-r border-slate-200 pr-6 last:border-0">
            <div className="flex-1 flex items-center gap-6">{children}</div>
            <div className="text-[9px] text-slate-400 font-bold text-center mt-2 uppercase tracking-tighter">{label}</div>
        </div>
    );
}

function InsertItem({ icon, label, onClick }: any) {
    return (
        <div
            onClick={onClick}
            className="flex flex-col items-center gap-1 group cursor-pointer"
        >
            <div className="p-3 group-hover:bg-white rounded-xl transition-all group-hover:shadow-md text-slate-600 group-hover:text-blue-600">
                {icon}
            </div>
            <span className="text-[9px] text-slate-500 font-bold uppercase tracking-tighter">{label}</span>
        </div>
    );
}
