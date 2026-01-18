import React from 'react';
import { motion } from 'framer-motion';
import { Section, SectionTitle } from '../components/Section';
import { ShoppingBag, Wrench, FileCode, Car, Sparkles, Box } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const ICONS = [ShoppingBag, Wrench, FileCode, Car, Sparkles, Box];
const COLORS = ["bg-blue-500", "bg-indigo-500", "bg-purple-500", "bg-emerald-500", "bg-rose-500", "bg-orange-500"];

export const Services = () => {
    const { t } = useLanguage();

    return (
        <Section id="services">
            <SectionTitle subtitle={t.services.subtitle} align="center">
                {t.services.title}
            </SectionTitle>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
                {t.services.items.map((service, index) => {
                    const Icon = ICONS[index];
                    const color = COLORS[index];
                    return (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -5 }}
                            className="group p-8 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 relative overflow-hidden"
                        >
                            <div className={`absolute top-0 right-0 w-24 h-24 ${color} opacity-5 rounded-bl-full transform translate-x-4 -translate-y-4 group-hover:scale-150 transition-transform duration-500`} />

                            <div className={`w-14 h-14 rounded-xl ${color} bg-opacity-10 flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300`}>
                                <div className={`p-3 rounded-lg ${color} text-white`}>
                                    <Icon size={24} />
                                </div>
                            </div>

                            <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors">
                                {service.title}
                            </h3>
                            <p className="text-gray-600 leading-relaxed">
                                {service.description}
                            </p>
                        </motion.div>
                    );
                })}
            </div>
        </Section>
    );
};
