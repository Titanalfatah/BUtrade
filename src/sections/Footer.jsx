import React from 'react';
import { Mail, Phone, MapPin, Instagram, Facebook, Twitter } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const Footer = () => {
    const { t } = useLanguage();

    return (
        <footer className="bg-gray-900 text-gray-300 pt-20 pb-10" id="contact">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    <div className="space-y-4">
                        <img
                            src="/logo.png"
                            alt="BU Trade Logo"
                            className="h-12 w-auto mb-4"
                        />
                        <p className="text-gray-400 leading-relaxed">
                            {t.footer.description}
                        </p>
                    </div>

                    <div>
                        <h4 className="text-lg font-bold text-white mb-6">{t.footer.quickLinks}</h4>
                        <ul className="space-y-3">
                            {[t.nav.home, t.nav.about, t.nav.services, t.nav.howItWorks].map((link, index) => {
                                // Map translated names back to original IDs mostly for simplicity, 
                                // but ideally we keep IDs constant.
                                const ids = ['#home', '#about', '#services', '#how-it-works'];
                                return (
                                    <li key={link}>
                                        <a href={ids[index]} className="hover:text-primary transition-colors">
                                            {link}
                                        </a>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-lg font-bold text-white mb-6">{t.footer.contact}</h4>
                        <ul className="space-y-4">
                            <li className="flex items-center gap-3 hover:text-white transition-colors">
                                <Phone size={20} className="text-primary" />
                                <span>+62 877-6717-0554</span>
                            </li>
                            <li className="flex items-center gap-3 hover:text-white transition-colors">
                                <Mail size={20} className="text-primary" />
                                <span>hello@butrade.com</span>
                            </li>
                            <li className="flex items-center gap-3 hover:text-white transition-colors">
                                <MapPin size={20} className="text-primary" />
                                <span>Wonosobo, Indonesia</span>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-lg font-bold text-white mb-6">{t.footer.socials}</h4>
                        <div className="flex gap-4">
                            {[Instagram, Facebook, Twitter].map((Icon, i) => (
                                <a key={i} href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary text-white transition-all duration-300">
                                    <Icon size={20} />
                                </a>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-500">
                    <p>&copy; {new Date().getFullYear()} BU Trade. {t.footer.rights}</p>
                </div>
            </div>
        </footer>
    );
};
