import React from 'react';

export const ProblemStatement = () => {
    return (
        <section className="py-24 px-6 relative z-10 bg-[rgba(255,255,255,0.01)] border-y border-[rgba(255,255,255,0.05)]">
            <div className="max-w-7xl mx-auto text-center">
                <h2 className="text-3xl md:text-5xl font-serif font-bold mb-16 text-foreground">The Indian Judicial Crisis</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="glass-card p-10 rounded-xl hover:-translate-y-2 transition-transform duration-300">
                        <p className="text-primary text-6xl font-bold mb-4 font-mono">50M+</p>
                        <h3 className="text-xl font-semibold mb-2 text-white">Pending Cases</h3>
                        <p className="text-[rgba(255,255,255,0.6)] text-sm">Crippling the judicial system and delaying justice for generations.</p>
                    </div>
                    <div className="glass-card p-10 rounded-xl hover:-translate-y-2 transition-transform duration-300">
                        <p className="text-secondary text-6xl font-bold mb-4 font-mono">3,300</p>
                        <h3 className="text-xl font-semibold mb-2 text-white">Days Average Duration</h3>
                        <p className="text-[rgba(255,255,255,0.6)] text-sm">The time taken to resolve a standard civil dispute in India.</p>
                    </div>
                    <div className="glass-card p-10 rounded-xl hover:-translate-y-2 transition-transform duration-300">
                        <p className="text-accent text-6xl font-bold mb-4 font-mono">₹40k</p>
                        <h3 className="text-xl font-semibold mb-2 text-white">Minimum Legal Fees</h3>
                        <p className="text-[rgba(255,255,255,0.6)] text-sm">Placing basic legal defense out of reach for the common citizen.</p>
                    </div>
                </div>
            </div>
        </section>
    );
};
