import React from 'react';

const features = [
    { title: "RAG AI Engine", desc: "Trained on hundreds of thousands of Indian Supreme Court & High Court judgments." },
    { title: "Blockchain Vault", desc: "Tamper-proof evidence & document registration on the Polygon network." },
    { title: "Multilingual Voice Control", desc: "Speak in Hindi, Tamil, Telugu, and 7 other languages with real-time TTS." },
    { title: "Case Outcome Predictor", desc: "Calculate win probabilities, duration, and legal costs before filing." },
    { title: "AI ODR Arbitration", desc: "Instant Alternative Dispute Resolution acting as a neutral AI arbitrator." },
    { title: "Emergency SOS", desc: "One-tap Blockchain-verified SOS alerts with exact geolocation." },
    { title: "Constitutional Rights Checker", desc: "Analyze police interactions & CrPC violations instantly." },
    { title: "Smart Document Generator", desc: "Draft localized legal notices, affidavits, and RTI applications instantly." },
];

export const FeaturesGrid = () => {
    return (
        <section className="py-24 px-6 relative z-10">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-serif font-bold text-foreground mb-4">8 World-First Features</h2>
                    <p className="text-[rgba(255,255,255,0.6)]">Replacing standard manual processes with Deep Tech.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {features.map((f, i) => (
                        <div key={i} className="glass-card p-6 rounded-xl hover:bg-[rgba(255,255,255,0.05)] transition-all">
                            <div className="w-12 h-12 rounded-lg bg-[rgba(255,104,53,0.1)] mb-4 flex items-center justify-center text-primary font-bold">0{i+1}</div>
                            <h3 className="text-lg font-semibold mb-2 text-white">{f.title}</h3>
                            <p className="text-sm text-[rgba(255,255,255,0.5)]">{f.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
