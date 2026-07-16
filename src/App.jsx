import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Blog from './pages/Blog';
import BlogPostDetail from './pages/BlogPostDetail';
import Admin from './pages/Admin';
import FloatingSupport from './components/FloatingSupport';
import profileImg from './assets/profile.png';

export default function App() {
  const [currentView, setCurrentView] = useState({ type: 'home', slug: null });

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#/blog/')) {
        const slug = hash.substring(7);
        setCurrentView({ type: 'blog-detail', slug });
      } else if (hash === '#/blog') {
        setCurrentView({ type: 'blog', slug: null });
      } else if (hash === '#/admin') {
        setCurrentView({ type: 'admin', slug: null });
      } else {
        setCurrentView({ type: 'home', slug: null });
      }
    };

    // Run once on load
    handleHashChange();

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleWhatsAppRedirectGeneral = () => {
    const msg = "Merhaba Uzm. Psikolog Ayşegül Güleryüz, seanslar ve ön görüşme süreci hakkında bilgi almak istiyorum.";
    window.open(`https://wa.me/905386629939?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
  };

  const handleScrollToContact = () => {
    const el = document.getElementById('iletisim');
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
  };

  if (currentView.type === 'admin') {
    return (
      <div className="app-shell">
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 20px', width: '100%' }}>
          <Admin onBackToHome={() => { window.location.hash = ''; }} />
        </div>
        <style>{`
          .app-shell {
            min-height: 100vh;
            display: flex;
            flex-direction: column;
            background-color: var(--bg);
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="app-shell">
      {/* Header Navigation */}
      <Header 
        onOpenAppointment={handleScrollToContact} 
      />

      {/* Modern Split-Screen Dashboard Layout */}
      <div className="dashboard-container fade-in">
        {/* Left Sticky Panel */}
        <aside className="sidebar-panel">
          <div className="sidebar-avatar-wrapper">
            <img 
              src={profileImg} 
              alt="Uzm. Psikolog Ayşegül Güleryüz" 
              className="sidebar-avatar" 
            />
          </div>
          
          <div className="sidebar-info">
            <h3>Ayşegül Güleryüz</h3>
            <p className="title-sub">Uzman Psikolog</p>
            <p className="credentials">
              Marmara Üniversitesi İngilizce Psikoloji Lisans ve Mersin Toros Üniversitesi Psikoloji Tezli Yüksek Lisans mezunudur.
            </p>
          </div>

          <div className="sidebar-actions">
            {/* Primary CTA goes directly to WhatsApp */}
            <button onClick={handleWhatsAppRedirectGeneral} className="btn btn-primary">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" style={{ marginRight: '6px' }}>
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.197 1.45 4.817 1.45 5.348 0 9.7-4.344 9.704-9.684.002-2.585-1.001-5.016-2.825-6.84C16.516 2.257 14.093 1.25 11.512 1.25 6.165 1.25 1.812 5.592 1.808 10.933c0 1.673.447 3.303 1.294 4.743L2.09 19.98l4.557-1.196zm12.355-6.07c-.1-.15-.36-.25-.76-.45s-2.38-1.175-2.75-1.31-.63-.2-.9.2-.95 1.175-1.165 1.425-.43.275-.83.075c-.4-.2-1.685-.62-3.21-1.98-1.185-1.06-1.985-2.37-2.22-2.77s-.025-.615.175-.815c.18-.18.4-.45.6-.68.2-.23.27-.38.4-.65s.065-.51-.03-.71-.95-2.275-1.3-3.125c-.34-.82-.686-.71-.9-.72l-.76-.01c-.27 0-.71.1-1.085.52C5.035 6.25 4 7.215 4 9.175s1.425 3.85 1.625 4.125c.2.275 2.8 4.275 6.78 6 1.114.482 1.987.776 2.658.988.948.3 1.81.258 2.49.157.76-.113 2.38-.975 2.72-1.912.34-.94.34-1.745.24-1.912z"/>
              </svg>
              WhatsApp ile İletişim
            </button>
            
            {/* Secondary CTA goes directly to Mailto */}
            <a href="mailto:bilgi@aysegulguleryuz.com.tr" className="btn btn-success" style={{ width: '100%' }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" style={{ marginRight: '6px', verticalAlign: 'middle' }}>
                <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
              </svg>
              E-posta Gönder
            </a>
          </div>

          <div className="sidebar-contacts">
            <div className="contact-item">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
              </svg>
              <span>bilgi@aysegulguleryuz.com.tr</span>
            </div>
            <div className="contact-item" style={{ alignItems: 'flex-start' }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" style={{ marginTop: '2px', flexShrink: 0 }}>
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
              </svg>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                <span style={{ fontWeight: '500' }}>İstanbul / Üsküdar</span>
                <span style={{ fontWeight: '500' }}>Kocaeli / Gebze</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--muted-light)', fontStyle: 'italic', marginTop: '2px' }}>
                  (Detaylı konum iletişime geçildiğinde paylaşılacaktır)
                </span>
              </div>
            </div>
          </div>
        </aside>

        {/* Right Scrollable Panel */}
        {currentView.type === 'home' && (
          <Home 
            onOpenAppointment={handleScrollToContact}
            onOpenAppointmentWithService={(serviceName) => {
              // Since appointments are disabled, clicking a service booking action will directly redirect to WhatsApp with a prefilled message.
              const msg = `Merhaba Uzm. Psikolog Ayşegül Güleryüz,\n\n"${serviceName}" hizmetiniz hakkında seans detayları ve süreç hakkında görüşmek istiyorum.`;
              window.open(`https://wa.me/905386629939?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
            }}
          />
        )}

        {currentView.type === 'blog' && (
          <Blog 
            onSelectPost={(slug) => { window.location.hash = `#/blog/${slug}`; }}
            onBackToHome={() => { window.location.hash = ''; }}
          />
        )}

        {currentView.type === 'blog-detail' && (
          <BlogPostDetail 
            postSlug={currentView.slug}
            onBackToList={() => { window.location.hash = '#/blog'; }}
          />
        )}
      </div>

      {/* Footer Details */}
      <Footer 
        setCurrentPage={() => {}} 
        onOpenAppointment={handleScrollToContact} 
      />

      {/* Floating Live Support */}
      <FloatingSupport 
        onOpenAppointment={handleWhatsAppRedirectGeneral} 
      />

      <style>{`
        .app-shell {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          background-color: var(--bg);
        }
      `}</style>
    </div>
  );
}
