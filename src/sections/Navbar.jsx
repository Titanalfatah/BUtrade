import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowRight, Globe } from 'lucide-react';
import { Button } from '../components/Button';
import { cn } from '../components/Button';
import { useLanguage } from '../context/LanguageContext';

export const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const { t, language, toggleLanguage } = useLanguage();

    const NAV_LINKS = [
        { name: t.nav.home, href: '#home' },
        { name: t.nav.about, href: '#about' },
        { name: t.nav.services, href: '#services' },
        { name: t.nav.howItWorks, href: '#how-it-works' },
        { name: t.nav.contact, href: '#contact' },
    ];

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
                scrolled ? "bg-white/90 backdrop-blur-md shadow-md py-4" : "bg-transparent py-6"
            )}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between">
                    <a href="#" className="flex items-center gap-2 group">
                        <img
                            src="/logo.png"
                            alt="BU Trade Logo"
                            className="h-12 w-auto object-contain transition-transform group-hover:scale-105"
                        />
                    </a>

                    {/* Desktop Menu */}
                    <nav className="hidden md:flex items-center gap-8">
                        {NAV_LINKS.map((link) => (
                            <a
                                key={link.href} // Use href as key because name changes
                                href={link.href}
                                className={cn(
                                    "text-sm font-medium transition-colors hover:text-primary",
                                    scrolled ? "text-gray-600" : "text-gray-200"
                                )}
                            >
                                {link.name}
                            </a>
                        ))}

                        <button
                            onClick={toggleLanguage}
                            className={cn(
                                "flex items-center gap-1 text-sm font-medium transition-colors hover:text-primary",
                                scrolled ? "text-gray-600" : "text-gray-200"
                            )}
                        >
                            <Globe size={18} />
                            <span>{language.toUpperCase()}</span>
                        </button>

                        <Button
                            href="https://wa.me/6287767170554"
                            variant={scrolled ? "primary" : "secondary"}
                            className="px-6 py-2 h-10 text-sm"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            {t.nav.getStarted}
                        </Button>
                    </nav>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden p-2 text-gray-600"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {isOpen ? <X className={scrolled ? "text-gray-900" : "text-white"} /> : <Menu className={scrolled ? "text-gray-900" : "text-white"} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-white border-t border-gray-100"
                    >
                        <div className="px-4 py-6 space-y-4">
                            {NAV_LINKS.map((link) => (
                                <a
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    className="block text-base font-medium text-gray-900 hover:text-primary p-2 rounded-md hover:bg-gray-50"
                                >
                                    {link.name}
                                </a>
                            ))}
                            <button
                                onClick={toggleLanguage}
                                className="flex items-center gap-2 text-base font-medium text-gray-900 hover:text-primary p-2"
                            >
                                <Globe size={18} />
                                <span>Switch via {language === 'en' ? 'Bahasa' : 'English'}</span>
                            </button>
                            <Button
                                href="https://wa.me/6287767170554"
                                className="w-full justify-center"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                {t.nav.getStarted}
                            </Button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};
