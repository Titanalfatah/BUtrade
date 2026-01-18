import React from 'react';
import { Section, SectionTitle } from '../components/Section';
import { Target, Lightbulb, Shield } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const About = () => {
    const { t } = useLanguage();

    const ABOUT_ITEMS = [
        {
            icon: Target,
            title: t.about.mission.title,
            desc: t.about.mission.desc
        },
        {
            icon: Lightbulb,
            title: t.about.vision.title,
            desc: t.about.vision.desc
        },
        {
            icon: Shield,
            title: t.about.values.title,
            desc: t.about.values.desc
        }
    ];

    return (
        <Section id="about" className="bg-gray-50">
            <SectionTitle subtitle={t.about.subtitle} align="center">
                {t.about.title}
            </SectionTitle>

            <div className="grid md:grid-cols-2 gap-12 items-center mt-12">
                <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
                    <p>
                        <strong className="text-gray-900">BU Trade</strong> {t.about.p1.replace('BU Trade', '')}
                    </p>
                    <p>
                        {t.about.p2}
                    </p>
                </div>

                <div className="grid gap-6">
                    {ABOUT_ITEMS.map((item, idx) => (
                        <div key={idx} className="flex gap-4 p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100">
                            <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                                <item.icon size={24} />
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900 mb-1">{item.title}</h3>
                                <p className="text-sm text-gray-600">{item.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </Section>
    );
};
