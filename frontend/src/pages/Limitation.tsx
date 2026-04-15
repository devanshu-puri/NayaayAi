import React, { useState } from 'react';
import { Navbar } from '../components/layout/Navbar';

export const Limitation = () => {
    return (
        <div className="min-h-screen bg-background text-white">
            <Navbar />
            <div className="max-w-3xl mx-auto px-6 py-12">
                <h1 className="text-3xl font-bold font-serif mb-8 text-center">Limitation Act Calculator</h1>
                <div className="glass-card p-8 rounded-2xl border border-white/10 text-center">
                    <div className="grid grid-cols-2 gap-4 mb-6 text-left">
                        <div>
                            <label className="block text-sm text-white/50 mb-2">Case Type</label>
                            <select className="w-full bg-black/50 border border-white/10 p-3 rounded-xl outline-none">
                                <option>Recovery of Money</option>
                                <option>Breach of Contract</option>
                                <option>Defamation</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm text-white/50 mb-2">Date of Cause of Action</label>
                            <input type="date" className="w-full bg-black/50 border border-white/10 p-3 rounded-xl outline-none text-white" />
                        </div>
                    </div>
                    <button className="bg-primary px-8 py-3 rounded-xl font-bold mb-8">Calculate Time Left</button>
                    
                    <div className="border-t border-white/10 pt-8 mt-4">
                        <h3 className="text-sm text-white/50 uppercase tracking-widest mb-4">Time Remaining to File</h3>
                        <div className="flex justify-center space-x-4">
                            <div className="text-center"><div className="text-4xl font-mono mb-1">02</div><div className="text-xs text-white/50">Years</div></div><div className="text-4xl font-mono">:</div>
                            <div className="text-center"><div className="text-4xl font-mono mb-1">11</div><div className="text-xs text-white/50">Months</div></div><div className="text-4xl font-mono">:</div>
                            <div className="text-center"><div className="text-4xl font-mono text-accent mb-1">14</div><div className="text-xs text-white/50 text-accent">Days</div></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
