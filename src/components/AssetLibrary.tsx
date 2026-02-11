import React, { useState, useEffect, useRef } from 'react';
import {
    X,
    Upload,
    Image as ImageIcon,
    Video,
    Music,
    Search,
    Plus,
    Sparkles,
    FileText,
    Loader2,
    Check,
    CheckCircle2,
    Trash2,
    Zap
} from 'lucide-react';
import { getAssets, uploadAsset, Asset, generateAIAsset } from '../services/assetService';

interface AssetLibraryProps {
    onSelect: (asset: Asset) => void;
    onClose: () => void;
    allowedType?: 'image' | 'video' | 'audio' | 'all';
}

export const AssetLibrary: React.FC<AssetLibraryProps> = ({ onSelect, onClose, allowedType = 'all' }) => {
    const [assets, setAssets] = useState<Asset[]>([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState<'library' | 'upload' | 'ai'>('library');
    const [filter, setFilter] = useState<string>(allowedType === 'all' ? '' : allowedType);
    const [searchQuery, setSearchQuery] = useState('');
    const [uploading, setUploading] = useState(false);
    const [aiPrompt, setAiPrompt] = useState('');
    const [isGenerating, setIsGenerating] = useState(false);

    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        fetchAssets();
    }, []);

    const fetchAssets = async () => {
        setLoading(true);
        const data = await getAssets();
        setAssets(data);
        setLoading(false);
    };

    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setUploading(true);
        try {
            const newAsset = await uploadAsset(file);
            setAssets([newAsset, ...assets]);
            setActiveTab('library');
        } catch (error) {
            alert("Asset Architecture Failed. Check storage connectivity.");
        } finally {
            setUploading(false);
        }
    };

    const handleAiGenerate = async () => {
        if (!aiPrompt) return;
        setIsGenerating(true);
        try {
            const result = await generateAIAsset(aiPrompt, (allowedType === 'all' || allowedType === 'image') ? 'image' : allowedType as any);
            if (result.url) {
                onSelect(result as Asset);
            }
        } catch (error: any) {
            alert(error.message || "Engine Generation Error");
        } finally {
            setIsGenerating(false);
        }
    };

    const filteredAssets = assets.filter(asset => {
        const matchesType = filter ? asset.type === filter : true;
        const matchesSearch = asset.name.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesType && matchesSearch;
    });

    return (
        <div className="fixed inset-0 z-[300] flex items-center justify-center p-4 bg-[#1A1A1A]/90 backdrop-blur-xl animate-in fade-in duration-300">
            <div className="bg-white w-full max-w-6xl h-[90vh] rounded-[4rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col border border-white/10">

                {/* HEADER */}
                <header className="px-16 py-10 border-b border-slate-50 flex items-center justify-between bg-[#F9F3F0]/50 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-[#F25A29]/5 rounded-full blur-[80px] -mr-32 -mt-32"></div>
                    <div className="relative z-10">
                        <span className="eyebrow brand-period">Multimedia Repository</span>
                        <h2 className="text-4xl font-black text-[#1A1A1A] m-0 tracking-tight leading-none">
                            Asset Central<span className="text-[#F25A29]">.</span>
                        </h2>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-4 hover:bg-white rounded-2xl text-slate-300 hover:text-[#1A1A1A] transition-all shadow-sm active:scale-95 z-10 border border-transparent hover:border-slate-100"
                    >
                        <X size={24} />
                    </button>
                </header>

                <div className="flex-1 flex overflow-hidden">
                    {/* Sidebar Navigation */}
                    <aside className="w-80 border-r border-slate-50 p-10 flex flex-col gap-3 bg-[#F9F3F0]/20">
                        <TabButton
                            active={activeTab === 'library'}
                            onClick={() => setActiveTab('library')}
                            icon={<ImageIcon size={20} />}
                            label="All Assets"
                        />
                        <TabButton
                            active={activeTab === 'upload'}
                            onClick={() => setActiveTab('upload')}
                            icon={<Upload size={20} />}
                            label="Import Local"
                        />
                        <TabButton
                            active={activeTab === 'ai'}
                            onClick={() => setActiveTab('ai')}
                            icon={<Sparkles size={20} />}
                            label="AI Generator"
                        />

                        <div className="mt-auto p-8 bg-[#1A1A1A] rounded-[2.5rem] relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-24 h-24 bg-[#F25A29]/20 rounded-full blur-[40px] -mr-12 -mt-12"></div>
                            <div className="relative z-10">
                                <div className="flex items-center gap-2 text-[#F25A29] font-black text-[10px] uppercase tracking-widest mb-4">
                                    <Zap size={14} className="fill-[#F25A29]" /> Nano-Banana
                                </div>
                                <p className="text-[11px] text-white font-medium leading-relaxed opacity-80 italic">Architect stock visuals instantly using our proprietary Generative Engine.</p>
                            </div>
                        </div>
                    </aside>

                    {/* Content Area */}
                    <main className="flex-1 flex flex-col overflow-hidden bg-white">
                        {activeTab === 'library' && (
                            <>
                                <div className="p-10 border-b border-slate-50 flex gap-6 items-center">
                                    <div className="flex-1 relative group">
                                        <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-[#F25A29] transition-colors" size={20} />
                                        <input
                                            type="text"
                                            placeholder="Search architectural assets..."
                                            className="w-full pl-16 pr-6 py-5 bg-[#F9F3F0] border-2 border-transparent focus:border-[#F25A29]/20 rounded-2xl text-sm font-bold text-[#1A1A1A] transition-all outline-none placeholder:text-slate-300"
                                            value={searchQuery}
                                            onChange={(e) => setSearchQuery(e.target.value)}
                                        />
                                    </div>
                                    <div className="flex bg-[#F9F3F0] p-1.5 rounded-2xl border border-slate-100">
                                        <FilterButton label="All" active={filter === ''} onClick={() => setFilter('')} />
                                        <FilterButton label="Images" active={filter === 'image'} onClick={() => setFilter('image')} />
                                        <FilterButton label="Video" active={filter === 'video'} onClick={() => setFilter('video')} />
                                        <FilterButton label="Audio" active={filter === 'audio'} onClick={() => setFilter('audio')} />
                                    </div>
                                </div>

                                <div className="flex-1 overflow-y-auto p-10">
                                    {loading ? (
                                        <div className="h-full flex flex-col items-center justify-center opacity-20">
                                            <Loader2 className="animate-spin text-[#1A1A1A]" size={64} />
                                            <span className="mt-8 font-black uppercase tracking-[0.3em] text-[10px]">Syncing Enterprise Vault</span>
                                        </div>
                                    ) : filteredAssets.length > 0 ? (
                                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                                            {filteredAssets.map(asset => (
                                                <AssetCard key={asset.id} asset={asset} onSelect={() => onSelect(asset)} />
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="h-full flex flex-col items-center justify-center text-center p-20 border-2 border-dashed border-slate-100 rounded-[3rem]">
                                            <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mb-10">
                                                <ImageIcon className="text-slate-200" size={48} />
                                            </div>
                                            <h4 className="text-2xl font-black text-[#1A1A1A]">Repository Empty</h4>
                                            <p className="text-slate-400 max-w-sm mt-4 font-medium italic leading-relaxed">No high-fidelity assets found. Use the sidebar to import or generate new content.</p>
                                        </div>
                                    )}
                                </div>
                            </>
                        )}

                        {activeTab === 'upload' && (
                            <div className="flex-1 p-20 flex flex-col items-center justify-center">
                                <div
                                    onClick={() => fileInputRef.current?.click()}
                                    className="w-full max-w-2xl aspect-video border-4 border-dashed border-[#F9F3F0] rounded-[4rem] hover:border-[#F25A29]/30 hover:bg-[#F9F3F0]/50 transition-all cursor-pointer flex flex-col items-center justify-center group relative overflow-hidden"
                                >
                                    {uploading ? (
                                        <>
                                            <Loader2 className="animate-spin text-[#F25A29] mb-8" size={64} />
                                            <h4 className="text-3xl font-black text-[#1A1A1A]">Transferring...</h4>
                                            <p className="text-slate-400 font-bold uppercase tracking-widest mt-2">Cloud Ingestion Active</p>
                                        </>
                                    ) : (
                                        <>
                                            <div className="w-24 h-24 bg-white rounded-[2rem] shadow-2xl shadow-orange-900/10 flex items-center justify-center mb-10 group-hover:scale-110 group-hover:bg-[#F25A29] transition-all duration-500">
                                                <Upload className="text-[#F25A29] group-hover:text-white" size={40} />
                                            </div>
                                            <h4 className="text-3xl font-black text-[#1A1A1A] mb-4">Cloud Transfer API</h4>
                                            <p className="text-slate-400 text-center px-20 font-medium leading-relaxed italic">Drag & Drop master assets here. Supports 4K RAW, MP4, and optimized WAV containers.</p>
                                            <input
                                                type="file"
                                                className="hidden"
                                                ref={fileInputRef}
                                                onChange={handleFileUpload}
                                            />
                                            <div className="absolute bottom-10 px-8 py-3 bg-white border border-slate-100 rounded-full text-[9px] font-black text-slate-300 uppercase tracking-widest">Supports Files up to 2GB</div>
                                        </>
                                    )}
                                </div>
                            </div>
                        )}

                        {activeTab === 'ai' && (
                            <div className="flex-1 p-20 flex flex-col items-center justify-center text-center">
                                <div className="w-20 h-20 bg-[#F25A29]/10 text-[#F25A29] rounded-[2rem] flex items-center justify-center mb-10 shadow-xl shadow-orange-500/10">
                                    <Sparkles size={40} />
                                </div>
                                <h3 className="text-5xl font-black text-[#1A1A1A] mb-4 tracking-tighter">Nano-Banana Alpha</h3>
                                <p className="text-slate-400 max-w-lg mb-12 font-medium text-lg italic leading-relaxed">Brief our generative engine with your architectural requirements to create high-fidelity stock visuals.</p>

                                <div className="p-4 bg-orange-50 text-[#F25A29] rounded-2xl mb-12 flex items-center justify-center gap-3 text-[10px] font-black uppercase tracking-widest border border-orange-100 px-10">
                                    <Zap size={14} className="fill-[#F25A29]" /> Engine Status: Active • gemini-2.5-flash-image
                                </div>

                                <div className="w-full max-w-3xl bg-[#F9F3F0] p-12 rounded-[3.5rem] relative border border-slate-100 shadow-2xl shadow-orange-900/5">
                                    <textarea
                                        placeholder="e.g. A minimalist corporate boardroom with floor-to-ceiling glass, orange BairesDev accents, sunset lighting, high-contrast, professional photography."
                                        className="w-full bg-transparent border-none outline-none text-2xl font-black text-[#1A1A1A] min-h-[160px] placeholder:text-slate-200 resize-none leading-tight"
                                        value={aiPrompt}
                                        onChange={(e) => setAiPrompt(e.target.value)}
                                    />
                                    <div className="flex justify-between items-center mt-10">
                                        <div className="flex gap-3">
                                            <span className="px-5 py-2 bg-white rounded-full text-[9px] font-black text-slate-400 border border-slate-100 uppercase tracking-widest shadow-sm">4K RAW RENDER</span>
                                            <span className="px-5 py-2 bg-white rounded-full text-[9px] font-black text-slate-400 border border-slate-100 uppercase tracking-widest shadow-sm">LXD OPTIMIZED</span>
                                        </div>
                                        <button
                                            onClick={handleAiGenerate}
                                            disabled={isGenerating || !aiPrompt}
                                            className="px-12 py-5 bg-[#F25A29] text-white rounded-2xl font-black uppercase tracking-[0.2em] text-xs shadow-2xl shadow-orange-900/40 hover:scale-105 active:scale-95 transition-all flex items-center gap-3 disabled:opacity-50"
                                        >
                                            {isGenerating ? <Loader2 className="animate-spin" size={24} /> : <Zap size={20} className="fill-white" />}
                                            {isGenerating ? 'Synthesizing...' : 'Initialize Generation'}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}
                    </main>
                </div>
            </div>
        </div>
    );
};

function TabButton({ active, onClick, icon, label }: any) {
    return (
        <button
            onClick={onClick}
            className={`flex items-center gap-4 px-6 py-5 rounded-2xl text-[11px] font-black uppercase tracking-widest transition-all ${active
                ? 'bg-[#1A1A1A] text-white shadow-2xl shadow-black/20'
                : 'text-slate-400 hover:text-[#1A1A1A] hover:bg-white bg-transparent'
                }`}
        >
            <span className={active ? 'text-[#F25A29]' : 'text-slate-300 transition-colors'}>{icon}</span>
            {label}
        </button>
    );
}

function FilterButton({ label, active, onClick }: any) {
    return (
        <button
            onClick={onClick}
            className={`px-6 py-3 text-[10px] font-black uppercase tracking-widest transition-all rounded-xl ${active ? 'bg-white text-[#F25A29] shadow-md' : 'text-slate-400 hover:text-[#1A1A1A]'
                }`}
        >
            {label}
        </button>
    );
}

function AssetCard({ asset, onSelect }: { asset: Asset, onSelect: () => void }) {
    const Icon = asset.type === 'image' ? ImageIcon : asset.type === 'video' ? Video : Music;

    return (
        <div
            onClick={onSelect}
            className="group bg-white rounded-[2.5rem] overflow-hidden border border-slate-100 hover:border-[#F25A29]/40 hover:shadow-2xl hover:shadow-orange-900/10 hover:-translate-y-2 transition-all cursor-pointer relative flex flex-col"
        >
            <div className="aspect-square flex items-center justify-center bg-[#F9F3F0]/50 overflow-hidden relative">
                {asset.type === 'image' ? (
                    <img src={asset.url} alt={asset.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                ) : (
                    <div className="flex flex-col items-center gap-4">
                        <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center">
                            <Icon size={32} className="text-[#F25A29] opacity-40" />
                        </div>
                    </div>
                )}
                <div className="absolute inset-0 bg-[#F25A29]/0 group-hover:bg-[#F25A29]/10 transition-colors pointer-events-none"></div>
            </div>
            <div className="p-8 pb-10">
                <p className="text-[11px] font-black text-[#1A1A1A] truncate mb-2 uppercase tracking-tight">{asset.name}</p>
                <div className="flex justify-between items-center border-t border-slate-50 pt-4">
                    <span className="text-[9px] font-black text-slate-300 uppercase tracking-widest">{asset.type} • {(asset.size / (1024 * 1024)).toFixed(1)}MB</span>
                    <div className="w-6 h-6 bg-slate-50 text-slate-200 rounded-lg flex items-center justify-center group-hover:bg-[#F25A29] group-hover:text-white transition-all">
                        <Plus size={14} />
                    </div>
                </div>
            </div>
        </div>
    );
}
