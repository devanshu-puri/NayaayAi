import React from 'react';
import { Footer } from '../layout/Footer';

export const MetricsTechFooterSection = () => {
    return (
        <>
            <section className="py-24 px-6 text-center border-t border-[rgba(255,255,255,0.05)] bg-[rgba(255,104,53,0.02)]">
                <h2 className="text-4xl font-serif font-bold text-white mb-12">The Impact So Far</h2>
                <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="p-4">
                        <div className="text-3xl font-bold text-primary">10k+</div>
                        <div className="text-xs text-[rgba(255,255,255,0.5)]">Documents Generated</div>
                    </div>
                    <div className="p-4">
                        <div className="text-3xl font-bold text-secondary">5M+</div>
                        <div className="text-xs text-[rgba(255,255,255,0.5)]">Precedents Indexed</div>
                    </div>
                    <div className="p-4">
                        <div className="text-3xl font-bold text-accent">100%</div>
                        <div className="text-xs text-[rgba(255,255,255,0.5)]">Impartiality</div>
                    </div>
                    <div className="p-4">
                        <div className="text-3xl font-bold text-white">0₹</div>
                        <div className="text-xs text-[rgba(255,255,255,0.5)]">Cost per basic query</div>
                    </div>
                </div>
                
                <div className="mt-24">
                    <h3 className="text-sm font-bold text-[rgba(255,255,255,0.4)] uppercase tracking-widest mb-6 border-b inline-block border-[rgba(255,255,255,0.1)] pb-2">Powered By</h3>
                    <div className="flex flex-wrap justify-center gap-8 text-[rgba(255,255,255,0.6)] font-mono text-sm">
                        <span>Anthropic Claude</span>
                        <span>Polygon PoS</span>
                        <span>Qdrant VectorDB</span>
                        <span>PostgreSQL</span>
                        <span>IPFS</span>
                    </div>
                </div>
            </section>
            <Footer />
        </>
    );
};
