import React from 'react';

export const HowItWorks = () => {
    const steps = [
        { title: "Ask in your Language", icon: "🎤", text: "Speak naturally in regional languages." },
        { title: "AI Analyzes Law", icon: "🧠", text: "Claude cross-references millions of precedents." },
        { title: "Generate Strategy", icon: "📑", text: "Receive calculated probabilities and drafts." },
        { title: "Secure Evidence", icon: "⛓️", text: "Lock documents permanently on Blockchain." }
    ];

    return (
        <section className="py-24 px-6 text-center">
            <div className="max-w-5xl mx-auto">
                <h2 className="text-4xl font-serif font-bold mb-16 text-white">How Nayaay Works</h2>
                <div className="flex flex-col md:flex-row items-center justify-between relative">
                    {/* Connecting line */}
                    <div className="absolute top-1/2 left-0 w-full h-[1px] bg-[rgba(255,255,255,0.1)] hidden md:block -z-10"></div>
                    
                    {steps.map((step, i) => (
                        <div key={i} className="flex flex-col items-center mb-8 md:mb-0 bg-[#05050A] px-4">
                            <div className="w-20 h-20 rounded-full glass-card flex items-center justify-center text-3xl mb-6 shadow-[0_0_30px_rgba(255,104,53,0.2)]">
                                {step.icon}
                            </div>
                            <h3 className="font-bold text-lg mb-2 text-white">{step.title}</h3>
                            <p className="text-sm text-[rgba(255,255,255,0.5)] max-w-[150px]">{step.text}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
