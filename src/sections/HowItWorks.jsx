import React from 'react';
import { Section, SectionTitle } from '../components/Section';
import { MessageCircle, FileText, Search, Banknote } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const ICONS = [MessageCircle, FileText, Search, Banknote];

export const HowItWorks = () => {
    const { t } = useLanguage();

    return (
        <Section id="how-it-works" className="bg-gray-900 text-white" dark>
            <SectionTitle subtitle={t.howItWorks.subtitle} align="center" dark>
                {t.howItWorks.title}
            </SectionTitle>

            <div className="relative mt-16 max-w-5xl mx-auto">
                {/* Connector Line (Desktop) */}
                <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-gray-700 -translate-y-1/2 z-0" />

                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
                    {t.howItWorks.steps.map((step, index) => {
                        const Icon = ICONS[index];
                        return (
                            <div key={index} className="flex flex-col items-center text-center group">
                                <div className="w-16 h-16 rounded-full bg-gray-800 border-4 border-gray-900 flex items-center justify-center text-primary text-xl font-bold mb-6 relative group-hover:scale-110 transition-transform duration-300 shadow-xl">
                                    <Icon size={28} />
                                    <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white text-sm font-bold border-4 border-gray-900">
                                        {index + 1}
                                    </div>
                                </div>

                                <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                                <p className="text-gray-400 text-sm px-4">
                                    {step.description}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </Section>
    );
};
