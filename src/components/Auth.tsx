import React, { useState } from 'react';
import {
    Mail,
    Lock,
    ArrowRight,
    Loader2,
    ShieldCheck,
    BrainCircuit,
    AlertCircle,
    Zap
} from 'lucide-react';
import { loginUser, registerUser } from '../services/authService';

interface AuthProps {
    onSuccess: () => void;
}

export const Auth: React.FC<AuthProps> = ({ onSuccess }) => {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            if (isLogin) {
                await loginUser(email, password);
            } else {
                await registerUser(email, password);
            }
            onSuccess();
        } catch (err: any) {
            console.error(err);
            setError(err.message || "An unexpected error occurred. Please check your credentials.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-brand-black flex items-center justify-center p-6 relative overflow-hidden font-inter">
            {/* AMBIENT LIGHTING */}
            <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-brand-orange/[0.07] rounded-full blur-[150px] pointer-events-none"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-brand-blue/[0.05] rounded-full blur-[120px] pointer-events-none"></div>

            <div className="w-full max-w-5xl bg-white rounded-lg shadow-premium flex flex-col md:flex-row overflow-hidden relative z-10 border border-white/10">

                {/* INFO COLUMN */}
                <div className="md:w-[45%] section-blush p-12 md:p-16 flex flex-col justify-between relative border-r border-zinc-100">
                    <div className="relative z-10">
                        <div className="flex items-center gap-3 mb-16 px-4 py-2 bg-white rounded-md border border-zinc-200 shadow-sm self-start inline-flex">
                            <BrainCircuit className="text-brand-orange" size={20} />
                            <span className="eyebrow text-[10px] text-brand-black m-0">LMS Studio</span>
                        </div>

                        <div className="space-y-8">
                            <h1 className="brand-h1 text-5xl leading-[1.1] m-0">
                                Architect<br />
                                The Future
                            </h1>
                            <p className="text-xl text-brand-slate leading-relaxed max-w-sm font-medium">
                                Synthesize complex data into immersive learning trajectories for the global agile workforce.
                            </p>
                        </div>
                    </div>

                    <div className="relative z-10 pt-8 border-t border-zinc-200">
                        <div className="flex items-center gap-3">
                            <ShieldCheck className="text-brand-orange" size={20} />
                            <p className="text-[9px] font-bold uppercase tracking-[0.25em] text-zinc-400">Cloud Architecture v4.0</p>
                        </div>
                    </div>
                </div>

                {/* FORM COLUMN */}
                <div className="flex-1 p-12 md:p-20 bg-white flex flex-col justify-center">
                    <div className="max-w-sm mx-auto w-full">
                        <div className="mb-12">
                            <span className="eyebrow text-brand-orange mb-3 block">Access Control</span>
                            <h3 className="text-4xl font-bold text-brand-black mb-4 tracking-tight font-mont">
                                {isLogin ? "Authentication" : "Registration"}
                            </h3>
                            <p className="text-brand-slate text-base leading-relaxed font-medium">
                                {isLogin ? "Verify your credentials to initialize your workspace." : "Establish your professional identity in our ecosystem."}
                            </p>
                        </div>

                        {error && (
                            <div className="mb-8 p-4 bg-red-50 border border-red-100 rounded flex gap-3 items-center animate-in fade-in slide-in-from-top-1">
                                <AlertCircle className="text-red-500 shrink-0" size={18} />
                                <p className="text-[11px] text-red-700 font-bold uppercase tracking-widest">{error}</p>
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="space-y-3">
                                <label className="eyebrow text-[9px] text-zinc-400 block ml-1">Work Email</label>
                                <div className="relative group">
                                    <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-zinc-300 group-focus-within:text-brand-orange transition-fluid" size={18} />
                                    <input
                                        type="email"
                                        required
                                        placeholder="specialist@bairesdev.com"
                                        className="w-full bg-zinc-50 border border-zinc-200 rounded py-4 pl-14 pr-8 text-sm font-medium text-brand-black transition-fluid outline-none focus:bg-white focus:border-brand-orange/40"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                    />
                                </div>
                            </div>

                            <div className="space-y-3">
                                <label className="eyebrow text-[9px] text-zinc-400 block ml-1">Keyphrase</label>
                                <div className="relative group">
                                    <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-zinc-300 group-focus-within:text-brand-orange transition-fluid" size={18} />
                                    <input
                                        type="password"
                                        required
                                        placeholder="••••••••"
                                        className="w-full bg-zinc-50 border border-zinc-200 rounded py-4 pl-14 pr-8 text-sm font-medium text-brand-black transition-fluid outline-none focus:bg-white focus:border-brand-orange/40"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="btn btn-primary w-full py-5 text-sm gap-3 group"
                            >
                                {loading ? <Loader2 className="animate-spin" size={20} /> : (
                                    <>
                                        <span>Initialize Session</span>
                                        <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                                    </>
                                )}
                            </button>
                        </form>

                        <div className="mt-12 pt-8 border-t border-zinc-100 flex flex-col items-center gap-4">
                            <span className="text-zinc-400 font-bold text-[10px] uppercase tracking-widest">
                                {isLogin ? "Need access?" : "Return to Log In"}
                            </span>
                            <button
                                onClick={() => { setIsLogin(!isLogin); setError(null); }}
                                className="text-brand-orange font-bold text-[11px] uppercase tracking-[0.2em] hover:opacity-80 transition-opacity"
                            >
                                {isLogin ? "Generate Identity" : "Sign In"}
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* BRAND LABEL */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/20 font-bold tracking-[0.8em] text-[10px] uppercase pointer-events-none select-none text-center w-full">
                BairesDev Architecture Stack
            </div>
        </div>
    );
};
