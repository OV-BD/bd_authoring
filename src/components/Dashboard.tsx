import React, { useEffect, useState, useMemo } from 'react';
import {
    Plus,
    Layout,
    Layers,
    BrainCircuit,
    Search,
    List,
    Grid,
    ArrowUpDown,
    RefreshCcw,
    Database,
    ArrowUpRight
} from 'lucide-react';
import { getModules, LearningModule } from '../services/moduleService';

interface DashboardProps {
    onSelectType: (type: 'linear' | 'complex' | 'immersive') => void;
    onModuleClick: (module: LearningModule) => void;
}

type ViewMode = 'grid' | 'list';
type SortField = 'title' | 'lastModified' | 'type' | 'status';
type SortOrder = 'asc' | 'desc';

export const Dashboard: React.FC<DashboardProps> = ({ onSelectType, onModuleClick }) => {
    const [modules, setModules] = useState<LearningModule[]>([]);
    const [loading, setLoading] = useState(true);

    // View & Search & Sort State
    const [viewMode, setViewMode] = useState<ViewMode>('grid');
    const [searchQuery, setSearchQuery] = useState('');
    const [sortField, setSortField] = useState<SortField>('lastModified');
    const [sortOrder, setSortOrder] = useState<SortOrder>('desc');
    const [filterType, setFilterType] = useState<string>('all');

    const [showCreateMenu, setShowCreateMenu] = useState(false);

    // Pagination State
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(12);

    const fetchModules = async () => {
        setLoading(true);
        try {
            const data = await getModules();
            setModules(data);
        } catch (error) {
            console.error("Failed to fetch modules:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchModules();
    }, []);

    const processedModules = useMemo(() => {
        let result = [...modules];

        if (searchQuery) {
            const query = searchQuery.toLowerCase();
            result = result.filter(m =>
                m.title.toLowerCase().includes(query) ||
                m.type.toLowerCase().includes(query) ||
                m.status.toLowerCase().includes(query)
            );
        }

        if (filterType !== 'all') {
            result = result.filter(m => m.type === filterType);
        }

        result.sort((a, b) => {
            let valA: any = a[sortField];
            let valB: any = b[sortField];

            if (sortField === 'lastModified') {
                valA = a.lastModified?.toMillis() || 0;
                valB = b.lastModified?.toMillis() || 0;
            }

            if (valA < valB) return sortOrder === 'asc' ? -1 : 1;
            if (valA > valB) return sortOrder === 'asc' ? 1 : -1;
            return 0;
        });

        return result;
    }, [modules, searchQuery, sortField, sortOrder, filterType]);

    const totalPages = Math.ceil(processedModules.length / pageSize);
    const paginatedModules = processedModules.slice(
        (currentPage - 1) * pageSize,
        currentPage * pageSize
    );

    const handleSort = (field: SortField) => {
        if (sortField === field) {
            setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
        } else {
            setSortField(field);
            setSortOrder('asc');
        }
    };

    return (
        <div className="flex-1 overflow-y-auto bg-white flex flex-col font-inter">
            {/* BRAND HEADER SECTION */}
            <section className="bg-white px-12 pt-20 pb-24 relative z-30 shrink-0">
                <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand-bg-soft rounded-full -mr-96 -mt-96 pointer-events-none"></div>

                <header className="relative z-[30] flex flex-col lg:flex-row lg:items-end justify-between gap-10">
                    <div className="max-w-3xl">
                        <span className="eyebrow">Project Lifecycle Console</span>
                        <h1 className="brand-h1 m-0 mb-6">
                            Knowledge Architecture
                        </h1>
                        <p className="text-xl text-brand-slate leading-relaxed mb-0 font-medium">
                            Synthesize complex data into immersive learning trajectories for the global agile workforce.
                        </p>
                    </div>
                    <div className="flex items-center gap-4 relative">
                        <button
                            onClick={fetchModules}
                            className="p-4 bg-white border border-zinc-200 text-brand-slate rounded hover:text-brand-orange hover:border-brand-orange/20 transition-all duration-300 group shadow-sm"
                        >
                            <RefreshCcw size={20} className={loading ? 'animate-spin' : 'group-hover:rotate-180 transition-transform duration-500'} />
                        </button>

                        <div className="relative">
                            <button
                                onClick={() => setShowCreateMenu(!showCreateMenu)}
                                className="btn btn-primary gap-3"
                            >
                                <Plus size={20} />
                                <span>Create</span>
                            </button>

                            {showCreateMenu && (
                                <div className="absolute right-0 mt-4 w-72 bg-white rounded-lg shadow-[0_20px_50px_rgba(0,0,0,0.25)] border border-zinc-100 p-2 z-[200] animate-in fade-in slide-in-from-top-4 duration-300">
                                    <div className="px-4 py-3 border-b border-zinc-50 mb-1">
                                        <span className="eyebrow text-[8px] text-zinc-400 m-0">Trajectory Flow Selection</span>
                                    </div>
                                    <button
                                        onClick={() => { onSelectType('linear'); setShowCreateMenu(false); }}
                                        className="w-full flex items-center gap-4 p-4 rounded-md hover:bg-zinc-100 transition-all group text-left"
                                    >
                                        <div className="w-10 h-10 bg-brand-bg-soft rounded flex items-center justify-center text-brand-orange transition-colors">
                                            <Layout size={20} />
                                        </div>
                                        <div>
                                            <p className="text-[11px] font-bold text-brand-black uppercase tracking-wider font-mont m-0">Linear Trajectory</p>
                                            <p className="text-[9px] text-zinc-400 font-medium m-0 mt-0.5">Procedural & Rapid Flow</p>
                                        </div>
                                    </button>
                                    <button
                                        onClick={() => { onSelectType('complex'); setShowCreateMenu(false); }}
                                        className="w-full flex items-center gap-4 p-4 rounded-md hover:bg-zinc-100 transition-all group text-left"
                                    >
                                        <div className="w-10 h-10 bg-brand-bg-soft rounded flex items-center justify-center text-brand-orange transition-colors">
                                            <Layers size={20} />
                                        </div>
                                        <div>
                                            <p className="text-[11px] font-bold text-brand-black uppercase tracking-wider font-mont m-0">Complex Matrix</p>
                                            <p className="text-[9px] text-zinc-400 font-medium m-0 mt-0.5">Branching & Scenarios</p>
                                        </div>
                                    </button>
                                    <button
                                        onClick={() => { onSelectType('immersive'); setShowCreateMenu(false); }}
                                        className="w-full flex items-center gap-4 p-4 rounded-md hover:bg-zinc-100 transition-all group text-left"
                                    >
                                        <div className="w-10 h-10 bg-brand-bg-soft rounded flex items-center justify-center text-brand-orange transition-colors">
                                            <BrainCircuit size={20} />
                                        </div>
                                        <div>
                                            <p className="text-[11px] font-bold text-brand-black uppercase tracking-wider font-mont m-0">Immersive Hybrid</p>
                                            <p className="text-[9px] text-zinc-400 font-medium m-0 mt-0.5">AI-Led Interactions</p>
                                        </div>
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </header>
            </section>

            {/* ACTION & FILTER BAR ON SOFT BLUSH */}
            <section className="section-blush px-12 py-8 border-y border-zinc-100 relative z-20">
                <div className="flex flex-wrap items-center gap-6">
                    <div className="flex-1 relative min-w-[320px]">
                        <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-zinc-400" size={18} />
                        <input
                            type="text"
                            placeholder="Filter library trajectories..."
                            className="w-full bg-white border border-zinc-200 rounded py-4 pl-14 pr-8 text-sm font-medium text-brand-black outline-none placeholder:text-zinc-400 focus:border-brand-orange/40 transition-fluid"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="flex bg-white p-1 rounded border border-zinc-200 shadow-sm">
                            <button
                                onClick={() => setViewMode('grid')}
                                className={`p-3 rounded transition-fluid ${viewMode === 'grid' ? 'btn-dark' : 'text-zinc-500 hover:text-brand-black'}`}
                            >
                                <Grid size={18} />
                            </button>
                            <button
                                onClick={() => setViewMode('list')}
                                className={`p-3 rounded transition-fluid ${viewMode === 'list' ? 'btn-dark' : 'text-zinc-500 hover:text-brand-black'}`}
                            >
                                <List size={18} />
                            </button>
                        </div>

                        <div className="relative">
                            <ArrowUpDown size={14} className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none" />
                            <select
                                className="pr-10"
                                value={sortField}
                                onChange={(e) => handleSort(e.target.value as SortField)}
                            >
                                <option value="lastModified">Date Modified</option>
                                <option value="title">Alphabetical</option>
                                <option value="type">Type</option>
                                <option value="status">Status</option>
                            </select>
                        </div>

                        <div className="relative">
                            <Layout size={14} className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none" />
                            <select
                                className="pr-10"
                                value={filterType}
                                onChange={(e) => setFilterType(e.target.value)}
                            >
                                <option value="all">All Models</option>
                                <option value="linear">Linear</option>
                                <option value="complex">Complex</option>
                                <option value="immersive">Immersive</option>
                            </select>
                        </div>
                    </div>
                </div>
            </section>

            {/* MAIN REPOSITORY GRID */}
            <section className="px-12 pt-16 pb-32 flex-1">
                <div className="flex justify-between items-center mb-12">
                    <div className="flex items-center gap-4">
                        <div className="w-1.5 h-6 bg-brand-orange rounded-full"></div>
                        <h2 className="text-sm font-bold text-brand-black uppercase tracking-[0.2em] m-0 font-mont">
                            {processedModules.length} Active Records
                        </h2>
                    </div>
                </div>

                {loading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                        {[1, 2, 3, 4].map(i => (
                            <div key={i} className="h-64 bg-zinc-50 rounded animate-pulse border border-zinc-100"></div>
                        ))}
                    </div>
                ) : paginatedModules.length > 0 ? (
                    <>
                        {viewMode === 'grid' ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                                {paginatedModules.map(module => (
                                    <ProjectCard
                                        key={module.id}
                                        module={module}
                                        onClick={() => onModuleClick(module)}
                                    />
                                ))}
                            </div>
                        ) : (
                            <div className="bg-white border border-zinc-100 rounded overflow-hidden shadow-soft">
                                <table className="w-full text-left border-collapse">
                                    <thead>
                                        <tr className="bg-zinc-50/50 border-b border-zinc-100">
                                            <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-zinc-400">Framework</th>
                                            <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-zinc-400">Status</th>
                                            <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-zinc-400">Type</th>
                                            <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-zinc-400">Last Modified</th>
                                            <th className="px-8 py-5"></th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-zinc-50">
                                        {paginatedModules.map(module => (
                                            <ProjectRow
                                                key={module.id}
                                                module={module}
                                                onClick={() => onModuleClick(module)}
                                            />
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}

                        {totalPages > 1 && (
                            <div className="mt-20 flex items-center justify-center gap-3">
                                <button
                                    disabled={currentPage === 1}
                                    onClick={() => setCurrentPage(v => v - 1)}
                                    className="px-6 py-3 border border-zinc-200 rounded text-[11px] font-bold uppercase tracking-widest text-zinc-400 hover:text-brand-orange disabled:opacity-30 transition-fluid"
                                >
                                    Prev
                                </button>
                                {[...Array(totalPages)].map((_, i) => (
                                    <button
                                        key={i}
                                        onClick={() => setCurrentPage(i + 1)}
                                        className={`w-12 h-12 rounded text-[11px] font-bold transition-fluid ${currentPage === i + 1 ? 'bg-brand-black text-white shadow-lg' : 'hover:bg-zinc-50 text-zinc-400'}`}
                                    >
                                        {String(i + 1).padStart(2, '0')}
                                    </button>
                                ))}
                                <button
                                    disabled={currentPage === totalPages}
                                    onClick={() => setCurrentPage(v => v + 1)}
                                    className="px-6 py-3 border border-zinc-200 rounded text-[11px] font-bold uppercase tracking-widest text-zinc-400 hover:text-brand-orange disabled:opacity-30 transition-fluid"
                                >
                                    Next
                                </button>
                            </div>
                        )}
                    </>
                ) : (
                    <div className="bg-brand-bg-soft border border-dashed border-zinc-200 rounded p-24 text-center">
                        <Database className="text-zinc-200 mx-auto mb-8" size={48} />
                        <h4 className="text-2xl font-bold text-brand-black mb-3 font-mont">Empty Repository</h4>
                        <p className="text-brand-slate max-w-sm mx-auto mb-10 text-lg">No intellectual property assets match your search parameters.</p>
                        <button
                            onClick={() => { setSearchQuery(''); setFilterType('all'); }}
                            className="text-[11px] font-bold uppercase tracking-[0.3em] text-brand-orange hover:underline"
                        >
                            Reset System Filters
                        </button>
                    </div>
                )}
            </section>
        </div>
    );
};

function ProjectCard({ module, onClick }: { module: LearningModule, onClick: () => void }) {
    const dateStr = module.lastModified?.toDate().toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }) || 'Pending';

    return (
        <div
            onClick={onClick}
            className="card-premium group cursor-pointer flex flex-col h-[340px]"
        >
            <div className="h-2 bg-zinc-50 flex items-center px-6">
                <div className="w-full h-[1px] bg-zinc-100"></div>
            </div>
            <div className="p-8 flex flex-col flex-1 relative">
                <div className="flex items-center justify-between mb-8">
                    <span className="eyebrow m-0 text-[10px] text-brand-orange">{module.type}</span>
                    <div className="flex items-center gap-2">
                        {module.status === 'Published' && <div className="w-2 h-2 rounded-full bg-brand-green animate-pulse"></div>}
                        <span className={`text-[10px] uppercase font-bold tracking-widest ${module.status === 'Published' ? 'text-brand-green' : 'text-zinc-400'}`}>
                            {module.status}
                        </span>
                    </div>
                </div>

                <h4 className="text-2xl font-bold text-brand-black leading-tight mb-6 flex-1 transition-fluid group-hover:text-brand-orange">
                    {module.title}
                </h4>

                <div className="pt-8 border-t border-zinc-100 flex justify-between items-end">
                    <div className="flex flex-col gap-1.5">
                        <span className="text-[9px] uppercase tracking-widest text-zinc-500 font-bold">Modified</span>
                        <span className="text-[12px] font-bold text-brand-slate uppercase tracking-tighter">{dateStr}</span>
                    </div>
                    <div className="w-14 h-14 rounded bg-zinc-50 flex items-center justify-center text-brand-black group-hover:bg-zinc-200 transition-fluid shadow-sm">
                        <ArrowUpRight size={24} strokeWidth={2.5} />
                    </div>
                </div>
            </div>
        </div>
    );
}

function ProjectRow({ module, onClick }: { module: LearningModule, onClick: () => void }) {
    const Icon = module.type === 'linear' ? Layout : module.type === 'complex' ? Layers : BrainCircuit;
    const dateStr = module.lastModified?.toDate().toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }) || '--';

    return (
        <tr
            onClick={onClick}
            className="hover:bg-brand-bg-soft/50 cursor-pointer transition-fluid group"
        >
            <td className="px-8 py-6">
                <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-white border border-zinc-100 rounded flex items-center justify-center text-zinc-400 group-hover:bg-brand-orange group-hover:text-white group-hover:border-brand-orange transition-fluid shadow-sm">
                        <Icon size={18} />
                    </div>
                    <span className="text-base font-bold text-brand-black tracking-tight">{module.title}</span>
                </div>
            </td>
            <td className="px-8 py-6">
                <div className="flex items-center gap-2">
                    <div className={`w-1.5 h-1.5 rounded-full ${module.status === 'Published' ? 'bg-brand-green' : 'bg-zinc-300'}`}></div>
                    <span className={`text-[10px] uppercase font-bold tracking-widest ${module.status === 'Published' ? 'text-brand-green' : 'text-zinc-500'}`}>
                        {module.status}
                    </span>
                </div>
            </td>
            <td className="px-8 py-6 text-[10px] font-bold text-brand-slate uppercase tracking-widest">{module.type}</td>
            <td className="px-8 py-6 text-[11px] font-bold text-brand-slate uppercase">{dateStr}</td>
            <td className="px-8 py-6 text-right">
                <div className="w-10 h-10 rounded-full bg-zinc-50 flex items-center justify-center text-brand-black group-hover:bg-zinc-200 transition-fluid">
                    <ArrowUpRight size={18} />
                </div>
            </td>
        </tr>
    );
}
