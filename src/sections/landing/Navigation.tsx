import { useState, useEffect } from 'react';
import { Menu as MenuIcon, X } from 'lucide-react';

const navLinks = [
  { href: '#about', label: 'О нас' },
  { href: '#menu', label: 'Меню' },
  { href: '#events', label: 'Мастер-классы' },
  { href: '#subscription', label: 'Подписка' },
  { href: '#contact', label: 'Контакты' },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileOpen(false);
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'py-2' : 'py-4'
        }`}
        style={{
          background: scrolled ? 'rgba(62,39,35,0.95)' : 'transparent',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
            <img src="/images/logo.png" alt="" className="w-8 h-8" />
            <span
              className="font-bold text-sm hidden sm:inline"
              style={{ color: '#FFF3E0' }}
            >
              Варим кофе
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 hover:bg-white/10"
                style={{ color: '#D7CCC8' }}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA + Mobile toggle */}
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="hidden sm:inline-flex px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300 hover:scale-105"
              style={{
                background: 'linear-gradient(135deg, #B71C1C, #3E2723)',
                color: '#FFF3E0',
              }}
            >
              Забронировать
            </a>
            <button
              className="md:hidden p-1.5 rounded-lg"
              onClick={() => setMobileOpen(!mobileOpen)}
              style={{ color: '#FFF3E0' }}
            >
              {mobileOpen ? <X size={24} /> : <MenuIcon size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 pt-16"
          style={{ background: 'rgba(62,39,35,0.98)', backdropFilter: 'blur(20px)' }}
        >
          <div className="flex flex-col items-center gap-4 pt-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-xl font-medium py-2"
                style={{ color: '#FFF3E0' }}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="mt-4 px-8 py-3 rounded-full text-base font-medium"
              style={{
                background: 'linear-gradient(135deg, #B71C1C, #3E2723)',
                color: '#FFF3E0',
              }}
            >
              Забронировать столик
            </a>
          </div>
        </div>
      )}
    </>
  );
}
