import React from 'react';
import { Section, SectionTitle } from '../components/Section';
import { Zap, Wallet, Handshake, CheckSquare } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const ICONS = [Zap, Wallet, Handshake, CheckSquare];

export const Advantages = () => {
    const { t } = useLanguage();

    return (
        <Section id="advantages">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
                <div>
                    <SectionTitle subtitle={t.advantages.subtitle} align="left">
                        {t.advantages.title}
                    </SectionTitle>
                    <p className="text-lg text-gray-600 mb-8 max-w-xl">
                        {t.advantages.description}
                    </p>

                    <div className="grid sm:grid-cols-2 gap-x-8 gap-y-10">
                        {t.advantages.items.map((adv, index) => {
                            const Icon = ICONS[index];
                            return (
                                <div key={index} className="flex flex-col gap-3">
                                    <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                                        <Icon size={24} />
                                    </div>
                                    <h4 className="text-lg font-bold text-gray-900">{adv.title}</h4>
                                    <p className="text-sm text-gray-600 leading-relaxed">
                                        {adv.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>

                <div className="relative">
                    <div className="absolute inset-0 bg-primary/5 rounded-3xl transform rotate-6 scale-95" />
                    <div className="relative bg-white p-8 rounded-3xl shadow-xl border border-gray-100">
                        <div className="space-y-6">
                            <div className="flex items-center justify-between border-b border-gray-100 pb-4">
                                <span className="font-semibold text-gray-500">{t.advantages.comparison.traditional}</span>
                                <span className="font-bold text-red-500">{t.advantages.comparison.slow}</span>
                            </div>
                            <div className="flex items-center justify-between border-b border-gray-100 pb-4">
                                <span className="font-semibold text-gray-500">{t.advantages.comparison.marketplaces}</span>
                                <span className="font-bold text-yellow-500">{t.advantages.comparison.fees}</span>
                            </div>
                            <div className="flex items-center justify-between p-4 bg-primary/5 rounded-xl border border-primary/20">
                                <span className="font-bold text-primary">BU Trade</span>
                                <span className="font-bold text-primary flex items-center gap-2">
                                    <Zap size={16} /> {t.advantages.comparison.fast}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Section>
    );
};
