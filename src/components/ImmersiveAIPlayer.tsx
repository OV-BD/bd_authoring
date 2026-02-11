import React, { useState } from 'react';
import {
    Plus,
    Mic,
    Square,
    Send,
    Bot,
    User,
    BrainCircuit,
    MessageSquare,
    BarChart3,
    ChevronRight,
    Play
} from 'lucide-react';
import { useMicrophone } from '../hooks/useMicrophone';

export const ImmersiveAIPlayer: React.FC = () => {
    const [messages, setMessages] = useState<{ role: 'ai' | 'user', content: string }[]>([
        { role: 'ai', content: "Hello! I'm Maya Rodriguez, your AI Masterclass instructor. Are you ready to dive into the RTE Situation Room simulation?" }
    ]);
    const [isThinking, setIsThinking] = useState(false);
    const { isRecording, startRecording, stopRecording } = useMicrophone();

    const handleSend = (text: string) => {
        setMessages(prev => [...prev, { role: 'user', content: text }]);
        setIsThinking(true);

        // Simulate AI response
        setTimeout(() => {
            setMessages(prev => [...prev, { role: 'ai', content: "That's a great approach. In a PI Planning session, managing stakeholder expectations while maintaining team velocity is critical. How would you handle a sudden change in priority from the Product Manager?" }]);
            setIsThinking(false);
        }, 2000);
    };

    return (
        <div className="flex flex-col h-full bg-slate-900 text-white rounded-2xl overflow-hidden border border-slate-700 shadow-2xl">
            {/* Simulation Header */}
            <div className="p-4 bg-slate-800/50 border-b border-slate-700 flex justify-between items-center">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-teal/20 rounded-lg">
                        <Bot className="text-teal" size={20} />
                    </div>
                    <div>
                        <h3 className="font-bold text-sm">RTE Masterclass Simulation</h3>
                        <p className="text-[10px] text-teal uppercase tracking-tighter font-bold">Live AI Roleplay</p>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <div className="flex -space-x-2">
                        {[1, 2, 3].map(i => (
                            <div key={i} className="w-6 h-6 rounded-full bg-slate-600 border-2 border-slate-800 flex items-center justify-center text-[8px]">
                                {i}
                            </div>
                        ))}
                    </div>
                    <span className="text-[10px] text-slate-400 font-medium">Session ID: AI-481518</span>
                </div>
            </div>

            {/* Main Experience Area */}
            <div className="flex-1 flex overflow-hidden">
                {/* Interaction Feed */}
                <div className="flex-1 p-6 overflow-y-auto space-y-6 flex flex-col">
                    {messages.map((msg, i) => (
                        <div key={i} className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                            <div className={`shrink-0 w-10 h-10 rounded-xl flex items-center justify-center ${msg.role === 'ai' ? 'bg-navy border border-teal/30' : 'bg-orange/20 border border-orange/30'}`}>
                                {msg.role === 'ai' ? <Bot size={20} className="text-teal" /> : <User size={20} className="text-orange" />}
                            </div>
                            <div className={`max-w-[80%] p-4 rounded-2xl ${msg.role === 'ai' ? 'bg-slate-800 text-slate-100 rounded-tl-none' : 'bg-blue-600 text-white rounded-tr-none'}`}>
                                <p className="text-sm leading-relaxed">{msg.content}</p>
                            </div>
                        </div>
                    ))}

                    {isThinking && (
                        <div className="flex gap-4">
                            <div className="shrink-0 w-10 h-10 rounded-xl bg-navy border border-teal/30 flex items-center justify-center">
                                <Bot size={20} className="text-teal animate-pulse" />
                            </div>
                            <div className="bg-slate-800 p-4 rounded-2xl rounded-tl-none flex gap-1 items-center">
                                <span className="w-1.5 h-1.5 bg-teal rounded-full animate-bounce"></span>
                                <span className="w-1.5 h-1.5 bg-teal rounded-full animate-bounce delay-75"></span>
                                <span className="w-1.5 h-1.5 bg-teal rounded-full animate-bounce delay-150"></span>
                            </div>
                        </div>
                    )}
                </div>

                {/* Perspective / Masterclass View (Small Sidebar inside) */}
                <div className="w-80 bg-slate-800/30 border-l border-slate-700 p-6 flex flex-col gap-6">
                    <div className="aspect-video bg-navy rounded-xl overflow-hidden relative border border-slate-700 group cursor-pointer">
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <Play fill="white" className="text-white" size={32} />
                        </div>
                        <div className="absolute bottom-3 left-3 flex items-center gap-2">
                            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                            <span className="text-[10px] font-bold uppercase tracking-tight">Active Scene</span>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Active Objectives</h4>
                        <ObjectiveItem label="Stakeholder Management" complete />
                        <ObjectiveItem label="Conflict Resolution" active />
                        <ObjectiveItem label="PI Planning Logistics" />
                    </div>

                    <div className="mt-auto bg-navy/50 p-4 rounded-xl border border-teal/10">
                        <div className="flex items-center gap-2 mb-2 text-teal">
                            <BrainCircuit size={16} />
                            <span className="text-xs font-bold">AI Insight</span>
                        </div>
                        <p className="text-[11px] text-slate-300 leading-relaxed italic">
                            "Focus on using the PI Objectives to anchor your response to the Product Manager."
                        </p>
                    </div>
                </div>
            </div>

            {/* Interaction Bar */}
            <div className="p-6 bg-slate-800/80 border-t border-slate-700 flex items-center gap-4">
                <button
                    onMouseDown={startRecording}
                    onMouseUp={stopRecording}
                    className={`shrink-0 w-14 h-14 rounded-full flex items-center justify-center transition-all shadow-lg ${isRecording ? 'bg-red-500 animate-pulse scale-110' : 'bg-teal/20 text-teal hover:bg-teal/30 outline outline-2 outline-teal/50'
                        }`}
                >
                    {isRecording ? <Square fill="white" size={20} className="text-white" /> : <Mic size={24} />}
                </button>

                <div className="flex-1 relative">
                    <input
                        type="text"
                        placeholder={isRecording ? "Recording your voice..." : "Type your response or hold the mic to speak..."}
                        className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-6 py-4 focus:outline-none focus:border-teal/50 transition-colors text-sm"
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' && e.currentTarget.value) {
                                handleSend(e.currentTarget.value);
                                e.currentTarget.value = '';
                            }
                        }}
                    />
                    <button className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-teal transition-colors">
                        <Send size={20} />
                    </button>
                </div>
            </div>
        </div>
    );
};

function ObjectiveItem({ label, active, complete }: { label: string, active?: boolean, complete?: boolean }) {
    return (
        <div className={`flex items-center gap-3 p-3 rounded-xl border transition-all ${active ? 'bg-teal/10 border-teal/30 scale-[1.02]' :
                complete ? 'bg-slate-800/50 border-slate-700 opacity-60' :
                    'border-transparent text-slate-500'
            }`}>
            <div className={`w-5 h-5 rounded-full flex items-center justify-center ${complete ? 'bg-teal text-navy' : 'border border-slate-600'
                }`}>
                {complete && <Plus size={12} className="rotate-45" />}
            </div>
            <span className="text-xs font-semibold">{label}</span>
            {active && <span className="ml-auto w-1.5 h-1.5 bg-teal rounded-full animate-ping"></span>}
        </div>
    );
}
