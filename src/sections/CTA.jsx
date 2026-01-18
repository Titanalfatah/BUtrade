import React from 'react';
import { Button } from '../components/Button';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const CTA = () => {
    const { t } = useLanguage();

    return (
        <section className="py-24 bg-primary relative overflow-hidden">
            <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2" />
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-[100px] translate-x-1/2 translate-y-1/2" />
            </div>

            <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
                    {t.cta.title}
                </h2>
                <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
                    {t.cta.text}
                </p>
                <Button
                    href="https://wa.me/6287767170554"
                    variant="secondary"
                    className="text-lg px-10 py-5 shadow-2xl hover:shadow-white/20"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    {t.cta.button} <ArrowRight className="ml-2" />
                </Button>
            </div>
        </section>
    );
};
