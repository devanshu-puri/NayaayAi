import React from 'react';
import { Navbar } from '../components/layout/Navbar';

export const Schemes = () => {
    return (
        <div className="min-h-screen bg-background text-white">
            <Navbar />
            <div className="max-w-6xl mx-auto px-6 py-12">
                <h1 className="text-3xl font-bold font-serif mb-4 text-secondary">Govt Schemes Eligibility</h1>
                <p className="text-white/50 mb-12">Discover legal aid and compliance schemes you are eligible for.</p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="glass-card p-6 rounded-xl border border-secondary/30 bg-secondary/5">
                        <h3 className="font-bold text-lg mb-2">Free Legal Aid (NALSA)</h3>
                        <p className="text-sm text-white/60 mb-6">Free legal services for women, children, SC/ST, and individuals earning below ₹3,00,000 p.a.</p>
                        <button className="w-full bg-secondary/20 text-secondary py-2 border border-secondary/50 rounded hover:bg-secondary hover:text-black font-bold transition-all">Check Eligibility</button>
                    </div>
                </div>
            </div>
        </div>
    );
};
