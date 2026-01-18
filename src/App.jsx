import React, { useEffect } from 'react';
import { Navbar } from './sections/Navbar';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Services } from './sections/Services';
import { HowItWorks } from './sections/HowItWorks';
import { Testimonials } from './sections/Testimonials';
import { Advantages } from './sections/Advantages';
import { CTA } from './sections/CTA';
import { Footer } from './sections/Footer';
import { Stats } from './sections/Stats';
import { LanguageProvider } from './context/LanguageContext';

function App() {
  // Smooth scroll behavior for anchor links
  useEffect(() => {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth'
          });
        }
      });
    });
  }, []);

  return (
    <LanguageProvider>
      <div className="font-sans antialiased text-gray-900 bg-white selection:bg-primary/20 selection:text-primary-dark">
        <Navbar />
        <main>
          <Hero />
          <Stats />
          <About />
          <Services />
          <HowItWorks />
          <Testimonials />
          <Advantages />
          <CTA />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}

export default App;
