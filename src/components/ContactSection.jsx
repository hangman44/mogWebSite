import React from 'react';

export default function ContactSection() {
  const handleWhatsAppRedirect = () => {
    const msg = "Merhaba Uzm. Psikolog Ayşegül Güleryüz, seanslar ve ön görüşme süreci hakkında bilgi almak istiyorum.";
    window.open(`https://wa.me/905386629939?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
  };

  const handleWhatsAppLocationRedirect = () => {
    const msg = "Merhaba Uzm. Psikolog Ayşegül Güleryüz, seanslar için çalışma ofislerinizin (Üsküdar / Gebze) konum bilgilerini rica edebilir miyim?";
    window.open(`https://wa.me/905386629939?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="iletisim" className="contact-section">
      {/* Improved Premium Header */}
      <div className="contact-premium-header">
        <span className="contact-badge">İletişim Kanalları</span>
        <h2>Bizimle İletişime Geçin</h2>
        <div className="contact-header-divider"></div>
        <p>Seans planlaması yapmak, süreç hakkında bilgi almak veya genel sorularınız için aşağıdaki doğrudan iletişim kanallarını kullanabilirsiniz.</p>
      </div>

      <div className="contact-direct-grid">
        {/* WhatsApp Card */}
        <div className="direct-card wa-card">
          <div className="direct-icon">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.197 1.45 4.817 1.45 5.348 0 9.7-4.344 9.704-9.684.002-2.585-1.001-5.016-2.825-6.84C16.516 2.257 14.093 1.25 11.512 1.25 6.165 1.25 1.812 5.592 1.808 10.933c0 1.673.447 3.303 1.294 4.743L2.09 19.98l4.557-1.196zm12.355-6.07c-.1-.15-.36-.25-.76-.45s-2.38-1.175-2.75-1.31-.63-.2-.9.2-.95 1.175-1.165 1.425-.43.275-.83.075c-.4-.2-1.685-.62-3.21-1.98-1.185-1.06-1.985-2.37-2.22-2.77s-.025-.615.175-.815c.18-.18.4-.45.6-.68.2-.23.27-.38.4-.65s.065-.51-.03-.71-.95-2.275-1.3-3.125c-.34-.82-.686-.71-.9-.72l-.76-.01c-.27 0-.71.1-1.085.52C5.035 6.25 4 7.215 4 9.175s1.425 3.85 1.625 4.125c.2.275 2.8 4.275 6.78 6 1.114.482 1.987.776 2.658.988.948.3 1.81.258 2.49.157.76-.113 2.38-.975 2.72-1.912.34-.94.34-1.745.24-1.912z" />
            </svg>
          </div>
          <h3>WhatsApp İletişim Hattı</h3>
          <p>Seans detayları ve hızlı randevu planlaması için anlık mesaj gönderebilirsiniz.</p>
          <button onClick={handleWhatsAppRedirect} className="btn-direct btn-wa">
            Mesaj Gönder &rarr;
          </button>
        </div>

        {/* Email Card */}
        <div className="direct-card mail-card">
          <div className="direct-icon">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
            </svg>
          </div>
          <h3>E-posta İletişimi</h3>
          <p>Detaylı bilgi talepleriniz, belgeler veya kurumsal sorularınız için mail atabilirsiniz.</p>
          <a href="mailto:bilgi@aysegulguleryuz.com.tr" className="btn-direct btn-mail">
            E-posta Gönder &rarr;
          </a>
        </div>

        {/* Instagram Card */}
        <div className="direct-card instagram-card">
          <div className="direct-icon">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
            </svg>
          </div>
          <h3>Instagram Paylaşımları</h3>
          <p>Psikoeğitsel içerikleri takip etmek ve doğrudan mesaj (DM) atmak için profilimizi inceleyin.</p>
          <a href="https://www.instagram.com/uskudarpsikologg/" target="_blank" rel="noopener noreferrer" className="btn-direct btn-ig">
            Profili İncele &rarr;
          </a>
        </div>
      </div>

      {/* Office Location Box at bottom */}
      <div className="contact-office-footer">
        <div className="office-icon-box">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
          </svg>
        </div>
        <div className="office-text-box">
          <h4>Çalışma Ofisleri</h4>
          <p style={{ margin: 0, fontWeight: '500' }}>İstanbul / Üsküdar</p>
          <p style={{ margin: 0, fontWeight: '500' }}>Kocaeli / Gebze</p>
          <p style={{ margin: '4px 0 0 0', fontSize: '0.85rem', color: 'var(--muted)', fontStyle: 'italic' }}>
            (Detaylı konum bilgisi iletişime geçildiğinde paylaşılacaktır)
          </p>
        </div>
        <button onClick={handleWhatsAppLocationRedirect} className="btn btn-secondary map-btn-direct">
          Konum Bilgisi Al
        </button>
      </div>

      <style>{`
        .contact-section {
          padding: 60px 0;
          border-bottom: 1px solid var(--surface-3);
        }

        /* Improved Premium Header styling */
        .contact-premium-header {
          text-align: center;
          margin-bottom: 40px;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .contact-badge {
          display: inline-block;
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--accent);
          background-color: var(--accent-light);
          padding: 6px 16px;
          border-radius: 99px;
          text-transform: uppercase;
          letter-spacing: 1.5px;
          margin-bottom: 14px;
          border: 1px solid rgba(181, 195, 169, 0.3);
        }

        .contact-premium-header h2 {
          font-size: 2.2rem;
          font-family: var(--font-serif);
          font-weight: 600;
          color: var(--text);
          margin-bottom: 16px;
          letter-spacing: -0.5px;
        }

        .contact-header-divider {
          width: 50px;
          height: 3px;
          background-color: var(--secondary);
          border-radius: 99px;
          margin-bottom: 18px;
        }

        .contact-premium-header p {
          font-size: 1.05rem;
          color: var(--muted);
          max-width: 600px;
          line-height: 1.6;
        }

        .contact-direct-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
          margin-bottom: 30px;
        }

        .direct-card {
          background-color: var(--surface);
          border: 1px solid var(--surface-3);
          border-radius: var(--radius-lg);
          padding: 30px;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          box-shadow: var(--shadow-sm);
          transition: var(--transition);
          border-top: 3px solid transparent;
        }

        .direct-card:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow-md);
        }

        .direct-card.wa-card:hover {
          border-color: #25D366;
          border-top-color: #25D366;
        }

        .direct-card.mail-card:hover {
          border-color: var(--accent);
          border-top-color: var(--accent);
        }

        .direct-card.instagram-card:hover {
          border-color: var(--secondary);
          border-top-color: var(--secondary);
        }

        .direct-icon {
          width: 58px;
          height: 58px;
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 20px;
          transition: var(--transition);
        }

        .wa-card .direct-icon {
          background-color: #e8f9ef;
          color: #25D366;
        }

        .mail-card .direct-icon {
          background-color: var(--accent-light);
          color: var(--accent);
        }

        .instagram-card .direct-icon {
          background-color: var(--secondary-light);
          color: var(--secondary);
        }

        .direct-card h3 {
          font-family: var(--font-sans);
          font-size: 1.15rem;
          font-weight: 700;
          margin-bottom: 10px;
          color: var(--text);
        }

        .direct-card p {
          font-size: 0.9rem;
          color: var(--muted);
          line-height: 1.5;
          margin-bottom: 24px;
          flex-grow: 1;
        }

        .btn-direct {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-family: var(--font-sans);
          font-weight: 600;
          font-size: 0.9rem;
          padding: 10px 20px;
          border-radius: 99px;
          cursor: pointer;
          transition: var(--transition);
          width: 100%;
          text-align: center;
          border: 1px solid transparent;
        }

        .btn-wa {
          background-color: #25D366;
          color: #fff;
          box-shadow: 0 4px 12px rgba(37, 211, 102, 0.2);
        }

        .btn-wa:hover {
          background-color: #20ba59;
          transform: translateY(-1px);
        }

        .btn-mail {
          background-color: var(--accent);
          color: var(--surface);
          box-shadow: 0 4px 12px rgba(181, 195, 169, 0.2);
        }

        .btn-mail:hover {
          background-color: var(--accent-hover);
          transform: translateY(-1px);
        }

        .btn-ig {
          background-color: var(--secondary);
          color: var(--surface);
          box-shadow: 0 4px 12px rgba(206, 142, 115, 0.2);
        }

        .btn-ig:hover {
          background-color: var(--secondary-hover);
          transform: translateY(-1px);
        }

        /* Office Footer */
        .contact-office-footer {
          background: var(--surface);
          border: 1px solid var(--surface-3);
          border-radius: var(--radius-lg);
          padding: 20px 30px;
          display: flex;
          align-items: center;
          gap: 20px;
          box-shadow: var(--shadow-sm);
        }

        .office-icon-box {
          width: 46px;
          height: 46px;
          border-radius: 12px;
          background-color: var(--accent-light);
          color: var(--accent);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .office-text-box {
          text-align: left;
          flex-grow: 1;
        }

        .office-text-box h4 {
          font-family: var(--font-sans);
          font-size: 1rem;
          font-weight: 700;
          margin-bottom: 2px;
        }

        .office-text-box p {
          font-size: 0.9rem;
          color: var(--muted);
          margin: 0;
        }

        .map-btn-direct {
          flex-shrink: 0;
          padding: 10px 20px;
          font-size: 0.88rem;
        }

        @media (max-width: 992px) {
          .contact-direct-grid {
            grid-template-columns: 1fr;
            gap: 20px;
          }
          
          .contact-office-footer {
            flex-direction: column;
            text-align: center;
            padding: 24px;
          }
          
          .office-text-box {
            text-align: center;
          }
          
          .map-btn-direct {
            width: 100%;
          }
        }
      `}</style>
    </section>
  );
}
