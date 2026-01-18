import React, { useEffect, useState } from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';
import { Section } from '../components/Section';
import { useLanguage } from '../context/LanguageContext';
import { Users, CheckCircle, TrendingUp, Heart } from 'lucide-react';

const STAT_ICONS = [Users, CheckCircle, TrendingUp, Heart];

const Counter = ({ value }) => {
    // Parse the numeric part (remove non-digits except for locale-specifics, but here we assume simple format)
    // For '5,000+', we want to animate to 5000.
    const number = parseInt(value.replace(/[^0-9]/g, ''));
    const suffix = value.replace(/[0-9.,]/g, ''); // Extract suffix like '+' or 'M+'

    // Simple counter animation
    const spring = useSpring(0, { mass: 0.8, stiffness: 75, damping: 15 });
    const display = useTransform(spring, (current) => {
        // Format based on locale manually or just round it
        return Math.floor(current).toLocaleString('id-ID'); // Use ID locale for dots/commas preference or standard
    });

    useEffect(() => {
        spring.set(number);
    }, [spring, number]);

    return (
        <motion.span>
            {display}
            {suffix}
        </motion.span>
    );
};

export const Stats = () => {
    const { t } = useLanguage();

    const statsData = [
        { ...t.stats.users, icon: Users, color: "text-blue-500", bg: "bg-blue-500/10" },
        { ...t.stats.transactions, icon: CheckCircle, color: "text-green-500", bg: "bg-green-500/10" },
        { ...t.stats.payouts, icon: TrendingUp, color: "text-purple-500", bg: "bg-purple-500/10" },
        { ...t.stats.satisfaction, icon: Heart, color: "text-rose-500", bg: "bg-rose-500/10" }
    ];

    return (
        <Section className="py-12 border-y border-gray-100 bg-white">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {statsData.map((stat, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1 }}
                        viewport={{ once: true }}
                        className="flex flex-col items-center text-center p-4 rounded-xl hover:bg-gray-50 transition-colors"
                    >
                        <div className={`w-12 h-12 rounded-full ${stat.bg} ${stat.color} flex items-center justify-center mb-4`}>
                            <stat.icon size={24} />
                        </div>
                        <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-1">
                            {stat.value}
                        </h3>
                        <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                            {stat.label}
                        </p>
                    </motion.div>
                ))}
            </div>
        </Section>
    );
};
