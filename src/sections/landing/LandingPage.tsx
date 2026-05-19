import { useEffect } from 'react';
import Navigation from './Navigation';
import Hero from './Hero';
import About from './About';
import Menu from './Menu';
import Events from './Events';
import Subscription from './Subscription';
import Contact from './Contact';
import Footer from './Footer';

export default function LandingPage() {
  // Handle scroll to section from URL params
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const scrollTo = params.get('scrollTo');
    if (scrollTo) {
      setTimeout(() => {
        const el = document.getElementById(scrollTo);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
        // Clean URL
        window.history.replaceState({}, '', window.location.pathname);
      }, 300);
    }
  }, []);

  return (
    <div className="min-h-screen" style={{ background: '#FFF3E0' }}>
      <Navigation />
      <Hero />
      <About />
      <Menu />
      <Events />
      <Subscription />
      <Contact />
      <Footer />

      {/* Floating chat button */}
      <button
        className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-xl"
        style={{
          background: 'linear-gradient(135deg, #B71C1C, #3E2723)',
          color: '#FFF3E0',
        }}
        onClick={() => {
          const el = document.getElementById('contact');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
        title="Спросите бариста"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      </button>
    </div>
  );
}
