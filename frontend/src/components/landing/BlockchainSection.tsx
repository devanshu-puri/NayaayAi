import React from 'react';

export const BlockchainSection = () => {
    return (
        <section className="py-24 px-6 relative bg-[rgba(255,104,53,0.02)] border-y border-[rgba(255,104,53,0.1)]">
            <div className="max-w-6xl mx-auto text-center">
                <h2 className="text-4xl font-serif font-bold text-white mb-16">Tamper-Proof Evidence Vault</h2>
                <div className="flex flex-col md:flex-row items-center justify-center space-y-6 md:space-y-0 md:space-x-12">
                    <div className="glass-card p-6 rounded-xl border border-[rgba(255,104,53,0.3)]">
                        <span className="text-3xl mb-2 block">📄</span>
                        <h4 className="font-bold text-white">Document</h4>
                        <p className="text-xs text-[rgba(255,255,255,0.5)]">SHA-256 Hashing</p>
                    </div>
                    <div className="text-primary text-2xl">→</div>
                    <div className="glass-card p-6 rounded-xl border border-[rgba(201,168,76,0.3)]">
                        <span className="text-3xl mb-2 block">📦</span>
                        <h4 className="font-bold text-white">IPFS Storage</h4>
                        <p className="text-xs text-[rgba(255,255,255,0.5)]">Decentralized Web</p>
                    </div>
                    <div className="text-secondary text-2xl">→</div>
                    <div className="glass-card p-6 rounded-xl border border-[#8247E5]">
                        <span className="text-3xl mb-2 block">⛓️</span>
                        <h4 className="font-bold text-white">Polygon Network</h4>
                        <p className="text-xs text-[rgba(255,255,255,0.5)]">Immutable Smart Contract</p>
                    </div>
                </div>
            </div>
        </section>
    );
};
