import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Section, SectionTitle } from '../components/Section';
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const Testimonials = () => {
    const { t } = useLanguage();
    const scrollContainerRef = useRef(null);

    const scroll = (direction) => {
        if (scrollContainerRef.current) {
            const { current } = scrollContainerRef;
            const scrollAmount = direction === 'left' ? -300 : 300;
            current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        }
    };

    return (
        <Section id="testimonials" className="bg-white border-b border-gray-100">
            <SectionTitle subtitle={t.testimonials.subtitle} align="center">
                {t.testimonials.title}
            </SectionTitle>

            <div className="relative max-w-7xl mx-auto px-4 mt-12">
                {/* Navigation Buttons */}
                <button
                    onClick={() => scroll('left')}
                    className="absolute left-0 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-white shadow-lg border border-gray-100 text-gray-600 hover:text-primary hidden md:flex"
                >
                    <ChevronLeft size={24} />
                </button>
                <button
                    onClick={() => scroll('right')}
                    className="absolute right-0 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-white shadow-lg border border-gray-100 text-gray-600 hover:text-primary hidden md:flex"
                >
                    <ChevronRight size={24} />
                </button>

                {/* Testimonials Container */}
                <div
                    ref={scrollContainerRef}
                    className="flex gap-6 overflow-x-auto pb-8 snap-x snap-mandatory scrollbar-hide px-4"
                    style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                >
                    {t.testimonials.items.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="flex-shrink-0 w-80 md:w-96 snap-center bg-gray-50 rounded-2xl p-8 relative border border-gray-100"
                        >
                            <Quote className="text-primary/20 mb-4" size={40} />

                            <div className="flex gap-1 mb-4 text-yellow-400">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} size={16} fill="currentColor" />
                                ))}
                            </div>

                            <p className="text-gray-600 mb-6 italic leading-relaxed text-lg">
                                "{item.text}"
                            </p>

                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center text-white font-bold text-sm">
                                    {item.name.charAt(0)}
                                </div>
                                <div className="font-bold text-gray-900">
                                    {item.name}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </Section>
    );
};
