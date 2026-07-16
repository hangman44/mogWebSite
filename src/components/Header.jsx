import React, { useState, useEffect } from 'react';
import logoImg from '../assets/logo.png';

export default function Header({ onOpenAppointment }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNav = (sectionId = null) => {
    setMobileMenuOpen(false);
    
    if (window.location.hash && window.location.hash !== '') {
      window.location.hash = '';
      if (sectionId) {
        setTimeout(() => {
          const el = document.getElementById(sectionId);
          if (el) {
            const offset = 80;
            const bodyRect = document.body.getBoundingClientRect().top;
            const elementRect = el.getBoundingClientRect().top;
            const elementPosition = elementRect - bodyRect;
            const offsetPosition = elementPosition - offset;
            window.scrollTo({
              top: offsetPosition,
              behavior: 'smooth'
            });
          }
        }, 100);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } else {
      if (sectionId) {
        const el = document.getElementById(sectionId);
        if (el) {
          const offset = 80;
          const bodyRect = document.body.getBoundingClientRect().top;
          const elementRect = el.getBoundingClientRect().top;
          const elementPosition = elementRect - bodyRect;
          const offsetPosition = elementPosition - offset;

          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
        }
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  return (
    <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
      <div className="site-header-inner">
        <a href="#home" onClick={(e) => { e.preventDefault(); handleNav(); }} className="brand" aria-label="Uzm. Psikolog Ayşegül Güleryüz Ana Sayfa">
          <img src={logoImg} alt="Logo" className="brand-logo" />
          <div className="brand-text">
            <strong>Uzm. Psikolog Ayşegül Güleryüz</strong>
            <span>Çocuk • Ergen • Yetişkin Psikolojik Danışmanlık</span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="desktop-nav">
          <a href="#home" onClick={(e) => { e.preventDefault(); handleNav(); }}>
            Anasayfa
          </a>
          <a href="#hizmetler" onClick={(e) => { e.preventDefault(); handleNav('hizmetler'); }}>
            Hizmet Alanları
          </a>
          <a href="#hakkimda" onClick={(e) => { e.preventDefault(); handleNav('hakkimda'); }}>
            Özgeçmiş
          </a>
          <a href="#/blog">
            Blog
          </a>
          <button onClick={onOpenAppointment} className="btn btn-primary nav-cta">
            İletişime Geçin
          </button>
        </nav>

        {/* Mobile Menu Toggle */}
        <button 
          className={`hamburger ${mobileMenuOpen ? 'open' : ''}`} 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Menüyü Aç/Kapat"
          aria-expanded={mobileMenuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      {/* Mobile Navigation Dropdown */}
      <div className={`mobile-nav ${mobileMenuOpen ? 'open' : ''}`}>
        <a href="#home" onClick={(e) => { e.preventDefault(); handleNav(); }}>
          Anasayfa
        </a>
        <a href="#hizmetler" onClick={(e) => { e.preventDefault(); handleNav('hizmetler'); }}>
          Hizmet Alanları
        </a>
        <a href="#hakkimda" onClick={(e) => { e.preventDefault(); handleNav('hakkimda'); }}>
          Özgeçmiş
        </a>
        <a href="#/blog" onClick={() => setMobileMenuOpen(false)}>
          Blog
        </a>
        <button onClick={() => { setMobileMenuOpen(false); onOpenAppointment(); }} className="btn btn-primary nav-cta">
          İletişime Geçin
        </button>
      </div>

      <style>{`
        .site-header {
          position: sticky;
          top: 0;
          z-index: 1000;
          background: rgba(245, 241, 229, 0.85);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border-bottom: 1px solid var(--surface-3);
          transition: var(--transition);
        }
        
        .site-header.scrolled {
          background: rgba(245, 241, 229, 0.95);
          box-shadow: var(--shadow-sm);
          padding: 8px 0;
        }

        .site-header-inner {
          max-width: var(--container);
          margin: 0 auto;
          padding: 14px 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
        }

        .brand {
          display: flex;
          align-items: center;
          gap: 14px;
          color: var(--text);
        }

        .brand-logo {
          width: 52px;
          height: 52px;
          border-radius: 14px;
          background: #fff;
          border: 1px solid var(--surface-3);
          box-shadow: 0 4px 12px rgba(47, 51, 44, 0.08);
          padding: 4px;
          object-fit: contain;
          transition: var(--transition);
        }

        .brand:hover .brand-logo {
          transform: scale(1.05);
          border-color: var(--accent);
        }

        .brand-text {
          min-width: 0;
          text-align: left;
        }

        .brand-text strong {
          display: block;
          font-family: var(--font-serif);
          font-size: 1.25rem;
          font-weight: 700;
          line-height: 1.2;
        }

        .brand-text span {
          display: block;
          color: var(--muted);
          font-size: 0.8rem;
          margin-top: 2px;
          font-weight: 400;
        }

        .desktop-nav {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .desktop-nav a {
          font-size: 0.95rem;
          font-weight: 500;
          padding: 8px 16px;
          border-radius: 99px;
          color: var(--muted);
        }

        .desktop-nav a:hover {
          color: var(--accent);
          background-color: var(--accent-light);
        }

        .nav-cta {
          padding: 8px 20px;
          font-size: 0.9rem;
          margin-left: 10px;
        }

        .hamburger {
          display: none;
          flex-direction: column;
          justify-content: space-between;
          width: 24px;
          height: 18px;
          background: transparent;
          border: none;
          cursor: pointer;
          padding: 0;
          z-index: 1001;
        }

        .hamburger span {
          width: 100%;
          height: 2px;
          background-color: var(--text);
          border-radius: 99px;
          transition: var(--transition);
        }

        .hamburger.open span:nth-child(1) {
          transform: translateY(8px) rotate(45deg);
        }

        .hamburger.open span:nth-child(2) {
          opacity: 0;
        }

        .hamburger.open span:nth-child(3) {
          transform: translateY(-8px) rotate(-45deg);
        }

        .mobile-nav {
          display: none;
          position: absolute;
          top: 100%;
          left: 0;
          width: 100%;
          background: var(--surface);
          border-bottom: 1px solid var(--surface-3);
          box-shadow: var(--shadow-md);
          padding: 20px 24px;
          flex-direction: column;
          gap: 14px;
          transform: translateY(-10px);
          opacity: 0;
          pointer-events: none;
          transition: var(--transition);
        }

        .mobile-nav.open {
          transform: translateY(0);
          opacity: 1;
          pointer-events: auto;
        }

        .mobile-nav a {
          font-size: 1rem;
          font-weight: 500;
          padding: 10px 16px;
          border-radius: var(--radius-sm);
          color: var(--muted);
          text-align: left;
        }

        .mobile-nav a:hover {
          color: var(--accent);
          background-color: var(--accent-light);
        }

        .mobile-nav .nav-cta {
          margin: 10px 0 0 0;
          width: 100%;
        }

        @media (max-width: 992px) {
          .desktop-nav {
            display: none;
          }
          
          .hamburger {
            display: flex;
          }

          .mobile-nav {
            display: flex;
          }
          
          .brand-text strong {
            font-size: 1.1rem;
          }
          
          .brand-text span {
            font-size: 0.75rem;
          }
        }
      `}</style>
    </header>
  );
}
