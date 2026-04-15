import React from 'react';
import { motion } from 'framer-motion';

export const Hero = () => {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 px-6">
            {/* Animated Orbs */}
            <motion.div 
                animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
                transition={{ repeat: Infinity, duration: 8 }}
                className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary rounded-full filter blur-[150px] opacity-30 z-0"
            />
            <motion.div 
                animate={{ scale: [1, 1.5, 1], opacity: [0.2, 0.4, 0.2] }}
                transition={{ repeat: Infinity, duration: 10, delay: 2 }}
                className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-accent rounded-full filter blur-[150px] opacity-20 z-0"
            />

            <div className="max-w-7xl mx-auto z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                    <h1 className="text-5xl md:text-7xl font-serif font-bold leading-tight mb-6 text-foreground">
                        Justice for <span className="text-primary italic">1.4 Billion</span> Indians.
                    </h1>
                    <p className="text-xl md:text-2xl text-[rgba(255,255,255,0.7)] mb-8 font-light">
                        India's first completely autonomous, blockchain-secured, multi-lingual legal AI platform.
                    </p>
                    <div className="flex space-x-4">
                        <button className="bg-primary hover:bg-[#E65A2A] text-white px-8 py-4 rounded-md font-semibold transition-all">
                            Start Free Trial
                        </button>
                        <button className="glass-card px-8 py-4 rounded-md font-semibold hover:bg-[rgba(255,255,255,0.1)] transition-all text-white">
                            View Demo
                        </button>
                    </div>
                    <div className="mt-12 flex space-x-8 text-sm text-[rgba(255,255,255,0.5)]">
                        <div>
                            <p className="text-2xl font-bold text-secondary">5.03Cr</p>
                            <p>Pending Cases</p>
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-accent">10+</p>
                            <p>Languages</p>
                        </div>
                    </div>
                </div>
                
                {/* Chat Mockup */}
                <div className="glass-card rounded-2xl p-6 relative border-[rgba(255,255,255,0.1)] border group hover:border-[rgba(255,255,255,0.2)] transition-all">
                    <div className="flex items-center space-x-2 mb-4 pb-4 border-b border-[rgba(255,255,255,0.1)]">
                        <div className="w-3 h-3 rounded-full bg-red-500"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    </div>
                    <div className="space-y-4">
                        <div className="bg-[rgba(255,255,255,0.05)] text-white p-4 rounded-lg ml-8 text-sm">
                            Can my landlord evict me without notice in Delhi?
                        </div>
                        <div className="bg-[rgba(255,104,53,0.1)] border border-[rgba(255,104,53,0.2)] text-white p-4 rounded-lg mr-8 text-sm">
                            Under the Delhi Rent Control Act, 1958, a landlord cannot evict a tenant without serving a legal notice...
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
