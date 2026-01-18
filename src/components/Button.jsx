import React from 'react';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
    return twMerge(clsx(inputs));
}

export const Button = ({
    children,
    variant = 'primary',
    className,
    href,
    onClick,
    ...props
}) => {
    const baseStyles = "inline-flex items-center justify-center px-6 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2";

    const variants = {
        primary: "bg-primary text-white hover:bg-primary-light hover:shadow-lg focus:ring-primary",
        secondary: "bg-white text-primary border-2 border-primary hover:bg-gray-50 focus:ring-white",
        outline: "bg-transparent text-white border-2 border-white hover:bg-white/10 focus:ring-white",
        ghost: "bg-transparent text-gray-600 hover:text-primary hover:bg-gray-100",
    };

    const Component = href ? 'a' : 'button';

    return (
        <Component
            href={href}
            onClick={onClick}
            className={cn(baseStyles, variants[variant], className)}
            {...props}
        >
            {children}
        </Component>
    );
};
