import React from 'react';
import { Hero } from '../components/landing/Hero';
import { ProblemStatement } from '../components/landing/ProblemStatement';
import { FeaturesGrid } from '../components/landing/FeaturesGrid';
import { HowItWorks } from '../components/landing/HowItWorks';
import { AIChatDemo } from '../components/landing/AIChatDemo';
import { BlockchainSection } from '../components/landing/BlockchainSection';
import { VoiceDemoSection } from '../components/landing/VoiceDemoSection';
import { CasePredictionSection } from '../components/landing/CasePredictionSection';
import { UnifiedPreviewsSection } from '../components/landing/UnifiedPreviewsSection';
import { MetricsTechFooterSection } from '../components/landing/MetricsTechFooterSection';
import { Navbar } from '../components/layout/Navbar';

export const Landing = () => {
    return (
        <div className="min-h-screen bg-background relative selection:bg-primary selection:text-white pb-24">
            <Navbar />
            <Hero />
            <ProblemStatement />
            <FeaturesGrid />
            <HowItWorks />
            <AIChatDemo />
            <BlockchainSection />
            <VoiceDemoSection />
            <CasePredictionSection />
            <UnifiedPreviewsSection />
            <MetricsTechFooterSection />
        </div>
    );
};
