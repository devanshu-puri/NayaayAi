import React from 'react';
import { Navbar } from '../components/layout/Navbar';

export const Dashboard = () => {
    return (
        <div className="min-h-screen bg-background text-white">
            <Navbar />
            <div className="max-w-7xl mx-auto px-6 py-12">
                <h1 className="text-2xl font-bold mb-8">Welcome back, User</h1>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                    <div className="glass-card p-6 rounded-xl border border-white/10"><p className="text-white/50 text-sm mb-2">Active Cases</p><h2 className="text-3xl font-mono">1</h2></div>
                    <div className="glass-card p-6 rounded-xl border border-white/10"><p className="text-white/50 text-sm mb-2">Documents</p><h2 className="text-3xl font-mono">4</h2></div>
                    <div className="glass-card p-6 rounded-xl border border-white/10"><p className="text-white/50 text-sm mb-2">ODR Disputes</p><h2 className="text-3xl font-mono">0</h2></div>
                    <div className="glass-card p-6 rounded-xl border border-white/10 bg-primary/10 border-primary/30"><p className="text-primary text-sm mb-2">Next Hearing</p><h2 className="text-3xl font-mono text-primary animate-pulse">12 Days</h2></div>
                </div>
                
                <h2 className="text-xl mb-4 border-b border-white/10 pb-2">Recent Activities</h2>
                <div className="space-y-2">
                    <div className="bg-white/5 p-4 rounded-lg flex justify-between"><span>Added Rent_Agreement.pdf to Vault</span><span className="text-white/40 text-sm">2 hours ago</span></div>
                    <div className="bg-white/5 p-4 rounded-lg flex justify-between"><span>AI Prediction completed for Property Dispute</span><span className="text-white/40 text-sm">Yesterday</span></div>
                </div>
            </div>
        </div>
    );
};
