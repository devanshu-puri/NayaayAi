import React from 'react';
import { Navbar } from '../components/layout/Navbar';

export const Lawyers = () => {
    return (
        <div className="min-h-screen bg-background text-white">
            <Navbar />
            <div className="max-w-6xl mx-auto px-6 py-12">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-bold font-serif">Verified Lawyers Network</h1>
                    <div className="flex space-x-2">
                        <input className="bg-white/5 border border-white/10 px-4 py-2 rounded-full outline-none" placeholder="Search Specialization..." />
                        <button className="bg-white/10 px-4 py-2 rounded-full border border-white/20">Filter</button>
                    </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {/* Lawyer Card */}
                    <div className="glass-card p-6 rounded-2xl border border-white/10 group hover:border-primary/50 transition-all">
                        <div className="w-16 h-16 bg-white/10 rounded-full mb-4"></div>
                        <h3 className="text-xl w-full font-bold">Adv. Priya Mehta</h3>
                        <p className="text-sm text-white/50 mb-4">Supreme Court, Delhi HC • 12 Yrs Exp.</p>
                        <div className="flex gap-2 mb-6 border-t border-white/10 pt-4">
                            <span className="bg-primary/20 text-primary text-xs px-2 py-1 rounded">Family Law</span>
                            <span className="bg-primary/20 text-primary text-xs px-2 py-1 rounded">Constitutional</span>
                        </div>
                        <div className="flex justify-between items-center border-t border-white/10 pt-4">
                            <div className="text-sm"><span className="text-secondary font-bold">★ 4.9</span> (120)</div>
                            <button className="text-primary font-bold text-sm hover:underline">Book Consult →</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
