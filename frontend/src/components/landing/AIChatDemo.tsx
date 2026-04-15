import React, { useState } from 'react';

export const AIChatDemo = () => {
    const [query, setQuery] = useState('');

    return (
        <section className="py-24 px-6 max-w-4xl mx-auto">
            <div className="glass-card rounded-2xl overflow-hidden border-[rgba(255,255,255,0.1)] border">
                <div className="bg-[rgba(255,255,255,0.02)] p-4 border-b border-[rgba(255,255,255,0.05)] text-center text-sm font-semibold text-white">
                    Live NayaayAI Demo
                </div>
                <div className="h-96 p-6 flex flex-col justify-end">
                    <div className="flex space-x-2 mb-6 overflow-x-auto pb-2">
                        {['Delay in PF withdrawal', 'Divorce by mutual consent', 'Draft a rent agreement'].map((q, i) => (
                            <button key={i} onClick={() => setQuery(q)} className="whitespace-nowrap text-xs bg-[rgba(255,255,255,0.05)] text-white hover:bg-[rgba(255,255,255,0.1)] px-4 py-2 rounded-full transition-all">
                                {q}
                            </button>
                        ))}
                    </div>
                    <div className="flex items-center space-x-4 bg-[rgba(0,0,0,0.5)] rounded-full p-2 border border-[rgba(255,255,255,0.1)]">
                        <button className="w-10 h-10 rounded-full bg-[rgba(255,255,255,0.05)] flex items-center justify-center hover:bg-primary transition-all">
                            🎤
                        </button>
                        <input 
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Consult the AI Lawyer..." 
                            className="flex-1 bg-transparent border-none outline-none text-sm text-white"
                        />
                        <button className="px-6 py-2 bg-primary text-white rounded-full font-semibold hover:bg-[#E65A2A] transition-all">
                            Ask
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};
