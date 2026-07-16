import React from 'react';
import logoImg from '../assets/logo.png';

export default function Footer({ setCurrentPage, onOpenAppointment }) {
  const handleNav = (page, sectionId = null) => {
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
        }, 150);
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
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="footer-column brand-column">
          <div className="footer-brand">
            <img src={logoImg} alt="Logo" className="footer-logo" />
            <div>
              <h3>Uzm. Psikolog Ayşegül Güleryüz</h3>
              <p className="footer-tagline">Çocuk • Ergen • Yetişkin Psikolojik Danışmanlık</p>
            </div>
          </div>
          <p className="footer-desc">
            Danışmanlık süreci; güvenli, etik ve gizlilik ilkelerine bağlı bir çerçevede yürütülür. 
            Yüz yüze ve online danışmanlık hizmeti sunulmaktadır.
          </p>
        </div>

        <div className="footer-column">
          <h4 className="footer-heading">Hızlı Bağlantılar</h4>
          <nav className="footer-nav">
            <a href="#home" onClick={(e) => { e.preventDefault(); handleNav('home'); }}>Anasayfa</a>
            <a href="#hizmetler" onClick={(e) => { e.preventDefault(); handleNav('home', 'hizmetler'); }}>Hizmet Alanları</a>
            <a href="#hakkimda" onClick={(e) => { e.preventDefault(); handleNav('home', 'hakkimda'); }}>Özgeçmiş</a>
            <a href="#/blog">Blog</a>
            <a href="#randevu" onClick={(e) => { e.preventDefault(); onOpenAppointment(); }} className="accent-link">Hızlı Randevu</a>
          </nav>
        </div>

        <div className="footer-column">
          <h4 className="footer-heading">İletişim Bilgileri</h4>
          <p className="footer-contact-item">
            <strong>E-posta:</strong> <a href="mailto:bilgi@aysegulguleryuz.com.tr">bilgi@aysegulguleryuz.com.tr</a>
          </p>
          <p className="footer-contact-item">
            <strong>Telefon / WhatsApp:</strong> <a href="https://wa.me/905386629939" target="_blank" rel="noopener noreferrer">+90 538 662 99 39</a>
          </p>
          <p className="footer-contact-item" style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
            <span><strong>Konum:</strong> İstanbul / Üsküdar — Kocaeli / Gebze</span>
            <span style={{ fontSize: '0.8rem', color: 'var(--muted-light)', fontStyle: 'italic' }}>
              (Detaylı konum bilgisi iletişime geçildiğinde iletilecektir)
            </span>
          </p>
          
          <div className="footer-socials">
            <a href="https://wa.me/905386629939" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp üzerinden iletişime geçin" className="social-icon whatsapp">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.197 1.45 4.817 1.45 5.348 0 9.7-4.344 9.704-9.684.002-2.585-1.001-5.016-2.825-6.84C16.516 2.257 14.093 1.25 11.512 1.25 6.165 1.25 1.812 5.592 1.808 10.933c0 1.673.447 3.303 1.294 4.743L2.09 19.98l4.557-1.196zm12.355-6.07c-.1-.15-.36-.25-.76-.45s-2.38-1.175-2.75-1.31-.63-.2-.9.2-.95 1.175-1.165 1.425-.43.275-.83.075c-.4-.2-1.685-.62-3.21-1.98-1.185-1.06-1.985-2.37-2.22-2.77s-.025-.615.175-.815c.18-.18.4-.45.6-.68.2-.23.27-.38.4-.65s.065-.51-.03-.71-.95-2.275-1.3-3.125c-.34-.82-.686-.71-.9-.72l-.76-.01c-.27 0-.71.1-1.085.52C5.035 6.25 4 7.215 4 9.175s1.425 3.85 1.625 4.125c.2.275 2.8 4.275 6.78 6 1.114.482 1.987.776 2.658.988.948.3 1.81.258 2.49.157.76-.113 2.38-.975 2.72-1.912.34-.94.34-1.745.24-1.912z"/>
              </svg>
            </a>
            <a href="https://www.instagram.com/uskudarpsikologg/" target="_blank" rel="noopener noreferrer" aria-label="Instagram sayfamızı ziyaret edin" className="social-icon instagram">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
              </svg>
            </a>
            <a href="mailto:bilgi@aysegulguleryuz.com.tr" aria-label="E-posta gönderin" className="social-icon mail">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <div className="site-footer-bottom">
        <div className="bottom-inner">
          <p>&copy; {new Date().getFullYear()} Uzm. Psikolog Ayşegül Güleryüz. Tüm hakları saklıdır.</p>
          <p className="privacy-note">Gizlilik İlkeleri & Etik Kurallar çerçevesinde hizmet verilmektedir.</p>
        </div>
      </div>

      <style>{`
        .site-footer {
          background-color: var(--surface);
          border-top: 1px solid var(--surface-3);
          padding: 60px 0 30px;
          margin-top: 60px;
          text-align: left;
        }

        .site-footer-inner {
          max-width: var(--container);
          margin: 0 auto;
          padding: 0 24px;
          display: grid;
          grid-template-columns: 1.2fr 0.8fr 1fr;
          gap: 40px;
        }

        .footer-brand {
          display: flex;
          align-items: center;
          gap: 14px;
          margin-bottom: 18px;
        }

        .footer-logo {
          width: 48px;
          height: 48px;
          border-radius: 12px;
          background: #fff;
          border: 1px solid var(--surface-3);
          padding: 4px;
          object-fit: contain;
        }

        .footer-brand h3 {
          font-family: var(--font-serif);
          font-size: 1.2rem;
          margin: 0;
          font-weight: 700;
        }

        .footer-tagline {
          font-size: 0.78rem;
          color: var(--muted);
          margin-top: 2px;
        }

        .footer-desc {
          font-size: 0.88rem;
          color: var(--muted);
          line-height: 1.6;
        }

        .footer-heading {
          font-family: var(--font-sans);
          font-size: 0.95rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.8px;
          color: var(--text);
          margin-bottom: 22px;
          border-bottom: 2px solid var(--surface-2);
          padding-bottom: 6px;
          display: inline-block;
        }

        .footer-nav {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .footer-nav a {
          font-size: 0.92rem;
          color: var(--muted);
          transition: var(--transition);
        }

        .footer-nav a:hover {
          color: var(--accent);
          padding-left: 4px;
        }

        .footer-nav a.accent-link {
          color: var(--accent);
          font-weight: 600;
        }

        .footer-contact-item {
          font-size: 0.9rem;
          color: var(--muted);
          margin-bottom: 12px;
          line-height: 1.5;
        }

        .footer-contact-item a:hover {
          color: var(--accent);
          text-decoration: underline;
        }

        .footer-socials {
          display: flex;
          gap: 10px;
          margin-top: 20px;
        }

        .social-icon {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          border: 1px solid var(--surface-3);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--muted);
          background-color: var(--bg);
          transition: var(--transition);
        }

        .social-icon:hover {
          transform: translateY(-2px);
          color: #fff;
        }

        .social-icon.whatsapp:hover {
          background-color: #25D366;
          border-color: #25D366;
        }

        .social-icon.instagram:hover {
          background-color: var(--secondary);
          border-color: var(--secondary);
        }

        .social-icon.mail:hover {
          background-color: var(--accent);
          border-color: var(--accent);
        }

        .site-footer-bottom {
          border-top: 1px solid var(--surface-3);
          margin-top: 40px;
          padding-top: 24px;
        }

        .bottom-inner {
          max-width: var(--container);
          margin: 0 auto;
          padding: 0 24px;
          display: flex;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 12px;
          font-size: 0.82rem;
          color: var(--muted-light);
        }

        @media (max-width: 900px) {
          .site-footer-inner {
            grid-template-columns: 1fr;
            gap: 30px;
          }
          
          .bottom-inner {
            flex-direction: column;
            align-items: center;
            text-align: center;
          }
          
          .footer-heading {
            margin-bottom: 14px;
          }
        }
      `}</style>
    </footer>
  );
}
