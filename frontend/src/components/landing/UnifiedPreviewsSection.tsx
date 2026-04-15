import React from 'react';

export const UnifiedPreviewsSection = () => {
    return (
        <section className="py-24 px-6">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="glass-card p-8 rounded-xl border border-red-500/20">
                    <h3 className="text-2xl font-bold text-red-400 mb-2">Women Safety (SOS)</h3>
                    <p className="text-[rgba(255,255,255,0.6)] text-sm mb-6">One continuous voice command initiates blockchain-verified audio recording and alerts trusted contacts.</p>
                </div>
                <div className="glass-card p-8 rounded-xl border border-secondary/20">
                    <h3 className="text-2xl font-bold text-secondary mb-2">AI Arbitrator (ODR)</h3>
                    <p className="text-[rgba(255,255,255,0.6)] text-sm mb-6">Resolve disputes out-of-court in hours using an impartial AI that generates legally-binding settlement awards.</p>
                </div>
                <div className="glass-card p-8 rounded-xl border border-accent/20">
                    <h3 className="text-2xl font-bold text-accent mb-2">Verified Lawyers</h3>
                    <p className="text-[rgba(255,255,255,0.6)] text-sm mb-6">Connect with Bar Council verified advocates if you decide to proceed to court, complete with transparent reviews.</p>
                </div>
            </div>
        </section>
    );
};
