import React from 'react';
import { Navbar } from '../components/layout/Navbar';

export const Safety = () => {
    return (
        <div className="min-h-screen bg-background text-white">
            <Navbar />
            <div className="max-w-5xl mx-auto px-6 py-12 text-center">
                <h1 className="text-4xl font-bold font-serif mb-4 text-red-500">Women Safety & SOS</h1>
                <p className="text-white/60 mb-12">One tap to alert contacts and record blockchain-verified audio evidence.</p>
                
                <div className="mb-16">
                    <button className="w-64 h-64 rounded-full bg-red-600/20 border-[8px] border-red-600 flex items-center justify-center text-4xl font-black shadow-[0_0_100px_rgba(220,38,38,0.5)] active:scale-95 transition-transform mx-auto">
                        SOS
                    </button>
                    <p className="mt-6 font-mono text-sm text-red-400">VOICE TRIGGER: "Help Nayaay" / "मुझे बचाओ"</p>
                </div>
                
                <h2 className="text-2xl font-serif mb-6 text-left border-b border-white/10 pb-2">Trusted Contacts</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="glass-card p-4 rounded-xl flex justify-between items-center bg-white/5 border border-white/10">
                        <div>
                            <p className="font-bold">Rahul Brother</p>
                            <p className="text-sm text-white/50">+91 9876543210</p>
                        </div>
                        <span className="bg-red-500 text-xs px-2 py-1 rounded">Primary</span>
                    </div>
                    <button className="border border-dashed border-white/20 rounded-xl flex items-center justify-center text-white/50 hover:bg-white/5 py-4">
                        + Add Contact
                    </button>
                </div>
            </div>
        </div>
    );
};
