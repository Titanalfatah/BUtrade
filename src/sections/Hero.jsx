import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle } from 'lucide-react';
import { Button } from '../components/Button';
import { useLanguage } from '../context/LanguageContext';

export const Hero = () => {
    const { t } = useLanguage();

    return (
        <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-gray-900">
            {/* Background Gradients */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute -top-[20%] -right-[10%] w-[70%] h-[70%] rounded-full bg-primary/20 blur-[120px]" />
                <div className="absolute -bottom-[20%] -left-[10%] w-[70%] h-[70%] rounded-full bg-blue-500/10 blur-[120px]" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-white text-sm mb-6 border border-white/10 backdrop-blur-sm">
                            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                            {t.hero.trusted}
                        </div>

                        <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-white leading-tight mb-6">
                            {t.hero.titleStart} <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-primary-light">
                                {t.hero.titleEnd}
                            </span>
                        </h1>

                        <p className="text-xl text-gray-300 mb-8 max-w-lg leading-relaxed">
                            {t.hero.subtitle}
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 mb-12">
                            <Button
                                href="https://wa.me/6287767170554"
                                className="gap-2 text-lg px-8 py-4"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                {t.hero.ctaPrimary} <ArrowRight size={20} />
                            </Button>
                            <Button
                                href="#how-it-works"
                                variant="outline"
                                className="text-lg px-8 py-4"
                            >
                                {t.hero.ctaSecondary}
                            </Button>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-8 border-t border-white/10">
                            {t.hero.features.map((item, index) => (
                                <div key={index} className="flex items-center gap-2 text-gray-300">
                                    <CheckCircle className="text-primary-light" size={20} />
                                    <span className="text-sm font-medium">{item}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="relative hidden lg:block"
                    >
                        {/* Abstract UI Mockup representation */}
                        <div className="relative z-10 bg-gray-800/50 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500">
                            <div className="flex items-center gap-4 mb-6 border-b border-white/10 pb-4">
                                <div className="w-3 h-3 rounded-full bg-red-500" />
                                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                                <div className="w-3 h-3 rounded-full bg-green-500" />
                                <div className="flex-1 text-center text-xs text-gray-400 font-mono">dashboard.butrade.com</div>
                            </div>

                            <div className="space-y-4">
                                <div className="h-40 rounded-xl bg-gradient-to-br from-gray-700 to-gray-800 animate-pulse" />
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="h-24 rounded-xl bg-gray-700/50" />
                                    <div className="h-24 rounded-xl bg-gray-700/50" />
                                </div>
                                <div className="h-12 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center text-primary-light font-medium">
                                    {t.hero.mockup.status}
                                </div>
                            </div>
                        </div>

                        {/* Floating Elements */}
                        <motion.div
                            animate={{ y: [0, -20, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute -top-10 -right-10 bg-white p-4 rounded-xl shadow-xl z-20"
                        >
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                                    $
                                </div>
                                <div>
                                    <div className="text-xs text-gray-500">{t.hero.floating.sent}</div>
                                    <div className="text-lg font-bold text-gray-900">+$1,250.00</div>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};
