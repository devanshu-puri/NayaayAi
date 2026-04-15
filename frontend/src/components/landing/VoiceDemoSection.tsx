import React, { useState } from 'react';

export const VoiceDemoSection = () => {
    const [isPlaying, setIsPlaying] = useState(false);

    return (
        <section className="py-24 px-6">
            <div className="max-w-4xl mx-auto text-center">
                <h2 className="text-4xl font-serif font-bold text-white mb-6">Language is no longer a barrier</h2>
                <p className="text-[rgba(255,255,255,0.7)] mb-12">NayaayAI natively understands and speaks 10 Indian languages in real-time.</p>
                <div className="glass-card p-8 rounded-2xl inline-block">
                    <button 
                        onClick={() => setIsPlaying(!isPlaying)}
                        className={`w-20 h-20 rounded-full flex items-center justify-center text-3xl transition-all ${isPlaying ? 'bg-red-500 animate-pulse' : 'bg-primary hover:scale-110'}`}
                    >
                        {isPlaying ? '🛑' : '🎤'}
                    </button>
                    <p className="mt-4 text-sm text-[rgba(255,255,255,0.6)]">
                        {isPlaying ? '"मुझे पुलिस ने बिना वारंट के गिरफ्तार कर लिया है..."' : 'Tap to simulate speaking in Hindi'}
                    </p>
                </div>
            </div>
        </section>
    );
};
