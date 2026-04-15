import React from 'react';
import { Navbar } from '../components/layout/Navbar';

export const Documents = () => {
    return (
        <div className="min-h-screen bg-background text-white">
            <Navbar />
            <div className="max-w-6xl mx-auto px-6 py-12">
                <h1 className="text-3xl font-bold font-serif mb-8">Blockchain Document Vault</h1>
                
                <div className="border-2 border-dashed border-white/20 rounded-2xl p-12 text-center mb-12 bg-white/5">
                    <div className="text-4xl mb-4">📤</div>
                    <h3 className="text-xl mb-2">Drag and drop documents here</h3>
                    <p className="text-white/50 text-sm mb-6">Documents will be hashed and registered on Polygon automatically via IPFS.</p>
                    <button className="bg-primary px-6 py-2 rounded-full">Browse Files</button>
                </div>

                <h2 className="text-2xl font-serif mb-6">Your Vault</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Mock Vault Item */}
                    <div className="glass-card p-6 rounded-xl border border-white/10">
                        <div className="text-3xl mb-4">📄</div>
                        <h4 className="font-bold">Rent_Agreement.pdf</h4>
                        <p className="text-xs text-white/50 mb-4 mt-2">Registered: Today 10:00 AM</p>
                        <div className="text-[10px] break-all bg-black/50 p-2 rounded font-mono text-secondary">
                            Tx: 0xabc123...def456
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
