import React, { useState } from 'react';
import { Navbar } from '../components/layout/Navbar';

export const Rights = () => {
    const [analyzed, setAnalyzed] = useState(false);

    return (
        <div className="min-h-screen bg-background text-white">
            <Navbar />
            <div className="max-w-4xl mx-auto px-6 py-12">
                <h1 className="text-3xl font-bold font-serif mb-8">Constitutional Rights Checker</h1>
                <div className="glass-card p-6 rounded-2xl border border-white/10 mb-8">
                    <h2 className="mb-4 font-bold">Describe your situation (Police interaction, workplace issue, etc.)</h2>
                    <textarea className="w-full bg-black/50 border border-white/5 p-4 rounded-xl mb-4 outline-none resize-none" rows={4} placeholder="E.g. Police stopped my car and took my keys without justification..."></textarea>
                    <button onClick={() => setAnalyzed(true)} className="w-full bg-primary/20 border border-primary text-primary py-3 rounded-xl font-bold mb-2">Analyze Legal Violations</button>
                </div>

                {analyzed && (
                    <div className="space-y-4">
                        <div className="border-l-4 border-accent bg-accent/10 p-4 rounded-r-xl">
                            <h3 className="font-bold text-accent font-serif text-lg">Violation of Article 21 (Right to Life & Personal Liberty)</h3>
                            <p className="text-sm text-white/70 mt-2">The confiscation of keys without a valid warrant or suspicion of cognizable offense violates Motor Vehicles Act guidelines and your fundamental rights.</p>
                        </div>
                        <button className="bg-secondary/20 border border-secondary text-secondary px-6 py-2 rounded-lg text-sm">Generate Formal Complaint Letter</button>
                    </div>
                )}
            </div>
        </div>
    );
};
