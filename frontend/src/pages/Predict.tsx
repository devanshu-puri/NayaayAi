import React, { useState } from 'react';
import { Navbar } from '../components/layout/Navbar';

export const Predict = () => {
    const [step, setStep] = useState(1);
    
    return (
        <div className="min-h-screen bg-background text-white">
            <Navbar />
            <div className="max-w-4xl mx-auto px-6 py-12">
                <h1 className="text-3xl font-bold font-serif mb-8 text-center">Case Outcome Predictor</h1>
                
                {step === 1 ? (
                    <div className="glass-card p-8 rounded-2xl max-w-2xl mx-auto border border-white/10">
                        <h2 className="text-xl mb-4">Step 1: Case Details</h2>
                        <textarea className="w-full bg-black/50 border border-white/10 p-4 rounded-xl mb-4 outline-none" rows={5} placeholder="Describe the case details here..."></textarea>
                        <button onClick={()=>setStep(2)} className="w-full bg-primary py-3 rounded-xl font-bold">Predict Outcome</button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="glass-card p-8 rounded-2xl text-center flex flex-col items-center justify-center border border-white/10">
                            <div className="w-48 h-48 rounded-full border-8 border-accent flex items-center justify-center text-5xl font-black mb-4">78%</div>
                            <h3 className="text-xl">Probability of Success</h3>
                        </div>
                        <div className="space-y-4">
                            <div className="glass-card p-6 rounded-xl border border-white/10">
                                <h4 className="font-bold text-secondary mb-2">Estimated Duration</h4>
                                <p className="text-2xl">14 - 18 Months</p>
                            </div>
                            <div className="glass-card p-6 rounded-xl border border-white/10">
                                <h4 className="font-bold text-red-400 mb-2">Estimated Legal Cost</h4>
                                <p className="text-2xl">₹40,000 - ₹1,20,000</p>
                            </div>
                            <button className="w-full border border-primary text-primary py-3 rounded-xl hover:bg-primary/10">Export Prediction PDF</button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};
