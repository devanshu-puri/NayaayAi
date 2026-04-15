import React from 'react';
import { Navbar } from '../components/layout/Navbar';

export const ODR = () => {
    return (
        <div className="min-h-screen bg-background text-white">
            <Navbar />
            <div className="max-w-5xl mx-auto px-6 py-12">
                <h1 className="text-3xl font-bold font-serif mb-2">AI Arbitrator (ODR)</h1>
                <p className="text-white/50 mb-12">Resolve commercial and civil disputes impartially outside of court.</p>
                
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-1 space-y-6">
                        <div className="border-l-2 border-primary pl-4 pb-8">
                            <h3 className="font-bold">1. File Claim</h3>
                            <p className="text-sm text-white/50">Submit claim amount and evidence</p>
                        </div>
                        <div className="border-l-2 border-white/20 pl-4 pb-8 opacity-50">
                            <h3 className="font-bold">2. Respondent Reply</h3>
                            <p className="text-sm text-white/50">Other party submits counter-statement</p>
                        </div>
                        <div className="border-l-2 border-white/20 pl-4 pb-8 opacity-50">
                            <h3 className="font-bold">3. Arbitrator Award</h3>
                            <p className="text-sm text-white/50">AI generates legally-binding award</p>
                        </div>
                    </div>
                    
                    <div className="lg:col-span-2 glass-card p-8 rounded-2xl border border-white/10">
                        <h2 className="text-xl font-bold mb-6 border-b border-white/10 pb-4">Initiate New Dispute</h2>
                        <input className="w-full bg-white/5 border border-white/10 p-3 rounded-lg mb-4 outline-none" placeholder="Respondent Email / Details" />
                        <div className="flex gap-4 mb-4">
                            <select className="flex-1 bg-white/5 border border-white/10 p-3 rounded-lg outline-none text-white">
                                <option>Freelance / Contract Dispute</option>
                                <option>Supplier Delay</option>
                            </select>
                            <input className="w-1/3 bg-white/5 border border-white/10 p-3 rounded-lg outline-none" placeholder="Claim Amount (₹)" />
                        </div>
                        <textarea className="w-full bg-white/5 border border-white/10 p-4 rounded-lg mb-4 outline-none" rows={4} placeholder="Detailed Statement of Claim..."></textarea>
                        <button className="bg-primary w-full py-3 rounded-xl font-bold">Send Notification to Respondent</button>
                    </div>
                </div>
            </div>
        </div>
    );
};
