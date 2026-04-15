import React from 'react';

export const CasePredictionSection = () => {
    return (
        <section className="py-24 px-6 bg-[rgba(255,255,255,0.01)] border-t border-[rgba(255,255,255,0.05)]">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div>
                    <h2 className="text-4xl font-serif font-bold text-white mb-6">Know your outcome before paying a single Rupee.</h2>
                    <p className="text-[rgba(255,255,255,0.7)] mb-6">Our predictive engine analyzes historical judgments to estimate your probability of winning, expected duration, and financial cost.</p>
                </div>
                <div className="glass-card p-8 rounded-2xl text-center relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-accent rounded-full filter blur-[80px] opacity-20"></div>
                    <div className="text-6xl font-black text-accent mb-2">78%</div>
                    <p className="text-white font-bold text-lg">Win Probability</p>
                    <div className="flex justify-between mt-8 text-sm border-t border-[rgba(255,255,255,0.1)] pt-4">
                        <div>
                            <span className="block text-[rgba(255,255,255,0.5)]">Est. Duration</span>
                            <span className="text-white font-bold">14-18 Months</span>
                        </div>
                        <div>
                            <span className="block text-[rgba(255,255,255,0.5)]">Likelihood of Settlement</span>
                            <span className="text-white font-bold">High</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
