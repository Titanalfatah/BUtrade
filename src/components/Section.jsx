import React from 'react';
import { motion } from 'framer-motion';
import { cn } from './Button';

export const Section = ({
    children,
    id,
    className,
    containerClassName,
    dark = false
}) => {
    return (
        <section
            id={id}
            className={cn(
                "py-20 px-4 sm:px-6 lg:px-8 overflow-hidden",
                dark ? "bg-gray-900 text-white" : "bg-white text-gray-900",
                className
            )}
        >
            <div className={cn("max-w-7xl mx-auto relative", containerClassName)}>
                {children}
            </div>
        </section>
    );
};

export const SectionTitle = ({ children, subtitle, align = 'center', dark = false }) => {
    return (
        <div className={cn("mb-16", align === 'center' ? 'text-center' : 'text-left')}>
            {subtitle && (
                <motion.span
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-primary font-semibold tracking-wider uppercase text-sm"
                >
                    {subtitle}
                </motion.span>
            )}
            <motion.h2
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className={cn(
                    "text-3xl md:text-4xl lg:text-5xl font-bold mt-2",
                    dark ? "text-white" : "text-gray-900"
                )}
            >
                {children}
            </motion.h2>
            <div className={cn(
                "h-1.5 w-24 bg-primary rounded-full mt-4",
                align === 'center' ? 'mx-auto' : ''
            )} />
        </div>
    );
};
