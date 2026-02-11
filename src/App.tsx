import { useState, useEffect } from 'react'
import {
    Plus,
    Layers,
    MessageSquare,
    Layout,
    Settings,
    LogOut,
    User as UserIcon,
    BrainCircuit,
    Zap
} from 'lucide-react'
import { Dashboard } from './components/Dashboard'
import { ModuleCreator } from './components/ModuleCreator'
import { Editor } from './components/Editor'
import { Auth } from './components/Auth'
import { LearningModule } from './services/moduleService'
import { subscribeToAuth, logoutUser } from './services/authService'
import { User } from 'firebase/auth'

type ViewState = 'dashboard' | 'editor'

function App() {
    const [user, setUser] = useState<User | null>(null)
    const [authLoading, setAuthLoading] = useState(true)
    const [view, setView] = useState<ViewState>('dashboard')
    const [activeTab, setActiveTab] = useState('dashboard')
    const [showCreator, setShowCreator] = useState(false)
    const [moduleType, setModuleType] = useState<'linear' | 'complex' | 'immersive'>('linear')
    const [selectedModule, setSelectedModule] = useState<LearningModule | null>(null)

    useEffect(() => {
        const unsubscribe = subscribeToAuth((authUser) => {
            setUser(authUser)
            setAuthLoading(false)
        })
        return () => unsubscribe()
    }, [])

    const handleCreateNew = () => {
        setSelectedModule(null)
        setShowCreator(true)
    }

    const handleSelectType = (type: 'linear' | 'complex' | 'immersive') => {
        setModuleType(type)
        setSelectedModule(null)
        setShowCreator(false)
        setView('editor')
    }

    const handleModuleClick = (module: LearningModule) => {
        setSelectedModule(module)
        setModuleType(module.type)
        setView('editor')
    }

    const handleBackToDashboard = () => {
        setView('dashboard')
    }

    const handleLogout = async () => {
        await logoutUser()
        setView('dashboard')
    }

    if (authLoading) {
        return (
            <div className="min-h-screen bg-[#1A1A1A] flex flex-col items-center justify-center">
                <div className="w-16 h-16 bg-[#F25A29] rounded-2xl flex items-center justify-center shadow-2xl shadow-orange-900/40 animate-bounce">
                    <Zap className="text-white" size={32} />
                </div>
                <p className="mt-8 text-white font-bold uppercase tracking-[0.3em] text-[10px]">Initializing Architecture</p>
            </div>
        )
    }

    if (!user) {
        return <Auth onSuccess={() => { }} />
    }

    if (view === 'editor') {
        return (
            <Editor
                type={moduleType}
                onBack={handleBackToDashboard}
                initialModule={selectedModule}
            />
        )
    }

    return (
        <div className="flex h-screen bg-[#FDFDFD] font-inter">
            {/* BAIRESDEV SIDEBAR - Minimalist Fluid Navigation */}
            <aside className="w-64 bg-[#1A1A1A] text-white flex flex-col relative overflow-hidden transition-all duration-500 ease-fluid border-r border-white/5">
                {/* Subtle Ambient Glow */}
                <div className="absolute -top-20 -right-20 w-64 h-64 bg-brand-orange/5 rounded-full blur-[100px] pointer-events-none"></div>

                <div className="p-10 pb-12 relative z-10">
                    <h1 className="text-2xl font-bold tracking-tight flex items-center gap-1 m-0 text-white font-mont">
                        BairesDev<span className="text-brand-orange">.</span>
                    </h1>
                    <span className="eyebrow text-[9px] text-zinc-400 mt-2 block">Architecture Hub</span>
                </div>

                <nav className="flex-1 px-4 py-2 space-y-1 relative z-10">
                    <NavItem
                        icon={<Layout size={20} />}
                        label="Dashboard"
                        active={activeTab === 'dashboard'}
                        onClick={() => setActiveTab('dashboard')}
                    />
                    <NavItem
                        icon={<Layers size={20} />}
                        label="Asset Library"
                        active={activeTab === 'modules'}
                        onClick={() => setActiveTab('modules')}
                    />
                    <NavItem
                        icon={<BrainCircuit size={20} />}
                        label="AI Synthesizer"
                        active={activeTab === 'ai'}
                        onClick={() => setActiveTab('ai')}
                    />
                    <div className="pt-16 pb-4 px-6">
                        <span className="eyebrow text-[8px] text-zinc-400 block">Creator Tools</span>
                    </div>
                    <NavItem
                        icon={<Plus size={20} />}
                        label="New Trajectory"
                        active={activeTab === 'new'}
                        onClick={handleCreateNew}
                    />
                </nav>

                <div className="p-6 relative z-10">
                    <div className="flex items-center gap-3 mb-6 px-3 py-3 rounded-md bg-white/[0.03] border border-white/10 shadow-inner">
                        <div className="w-8 h-8 rounded bg-zinc-800 flex items-center justify-center border border-white/10 overflow-hidden">
                            {user.photoURL ? (
                                <img src={user.photoURL} alt="" className="w-full h-full object-cover" />
                            ) : (
                                <UserIcon size={16} className="text-zinc-400" />
                            )}
                        </div>
                        <div className="flex-1 truncate">
                            <p className="text-[11px] font-bold truncate text-white leading-tight">{user.email?.split('@')[0]}</p>
                            <p className="text-[9px] font-medium text-zinc-400 truncate tracking-wide mt-0.5">Specialist</p>
                        </div>
                    </div>
                    <div className="space-y-0.5">
                        <NavSubItem icon={<Settings size={14} />} label="Settings" onClick={() => { }} />
                        <NavSubItem icon={<LogOut size={14} />} label="Logout" onClick={handleLogout} danger />
                    </div>
                </div>
            </aside>

            {/* Main Content Area - Fluid & Minimal */}
            <main className="flex-1 overflow-auto relative">
                <Dashboard
                    onSelectType={handleSelectType}
                    onModuleClick={handleModuleClick}
                />
            </main>

            {/* Overlays */}
            {showCreator && (
                <ModuleCreator
                    onClose={() => setShowCreator(false)}
                    onSelectType={handleSelectType}
                />
            )}
        </div>
    )
}

function NavItem({ icon, label, active = false, onClick }: { icon: any, label: string, active?: boolean, onClick: () => void }) {
    return (
        <button
            onClick={onClick}
            className={`w-full flex items-center gap-4 px-6 py-4 rounded transition-fluid group relative ${active
                ? 'text-white bg-white/[0.04]'
                : 'text-zinc-400 hover:text-white hover:bg-white/5'
                }`}
        >
            {active && (
                <div className="absolute left-0 w-1 h-6 bg-brand-orange rounded-full"></div>
            )}
            <div className={`transition-fluid ${active ? 'text-brand-orange scale-110' : 'group-hover:text-brand-orange'}`}>
                {icon}
            </div>
            <span className={`eyebrow m-0 text-[10px] leading-none ${active ? 'text-white' : 'text-zinc-400 group-hover:text-zinc-200'}`}>{label}</span>
        </button>
    )
}

function NavSubItem({ icon, label, onClick, danger }: { icon: any, label: string, onClick: () => void, danger?: boolean }) {
    return (
        <button
            onClick={onClick}
            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded transition-all duration-300 text-zinc-400 text-[10px] font-bold uppercase tracking-widest ${danger ? 'hover:text-red-400 hover:bg-red-400/10' : 'hover:text-white hover:bg-white/5'
                }`}
        >
            {icon}
            {label}
        </button>
    )
}


export default App
