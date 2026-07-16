import React, { useState } from 'react';
import logoImg from '../assets/logo.png';

export default function FloatingSupport() {
  const [isOpen, setIsOpen] = useState(false);

  const handleWhatsApp = () => {
    const message = "Merhaba, web siteniz üzerinden seanslar hakkında bilgi almak istiyorum.";
    window.open(`https://wa.me/905386629939?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="floating-support-container">
      {/* Expanded Support Chat Widget */}
      <div className={`support-chat-box ${isOpen ? 'open' : ''}`}>
        <div className="chat-header">
          <img src={logoImg} alt="Uzm. Psikolog Ayşegül Güleryüz" className="chat-avatar" />
          <div className="chat-header-text">
            <strong>Canlı Destek Hattı</strong>
            <span>Genelde birkaç dakika içinde yanıtlar</span>
          </div>
          <button className="chat-close-btn" onClick={() => setIsOpen(false)} aria-label="Kapat">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        <div className="chat-body">
          <div className="chat-message incoming">
            <p>Merhaba! 😊 Size nasıl yardımcı olabilirim? Seanslar, çalışma alanları veya süreç ile ilgili sorularınızı bana iletebilirsiniz.</p>
          </div>
        </div>

        <div className="chat-footer">
          {/* WhatsApp Direct Action */}
          <button onClick={() => { setIsOpen(false); handleWhatsApp(); }} className="chat-action-btn whatsapp-btn">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.197 1.45 4.817 1.45 5.348 0 9.7-4.344 9.704-9.684.002-2.585-1.001-5.016-2.825-6.84C16.516 2.257 14.093 1.25 11.512 1.25 6.165 1.25 1.812 5.592 1.808 10.933c0 1.673.447 3.303 1.294 4.743L2.09 19.98l4.557-1.196zm12.355-6.07c-.1-.15-.36-.25-.76-.45s-2.38-1.175-2.75-1.31-.63-.2-.9.2-.95 1.175-1.165 1.425-.43.275-.83.075c-.4-.2-1.685-.62-3.21-1.98-1.185-1.06-1.985-2.37-2.22-2.77s-.025-.615.175-.815c.18-.18.4-.45.6-.68.2-.23.27-.38.4-.65s.065-.51-.03-.71-.95-2.275-1.3-3.125c-.34-.82-.686-.71-.9-.72l-.76-.01c-.27 0-.71.1-1.085.52C5.035 6.25 4 7.215 4 9.175s1.425 3.85 1.625 4.125c.2.275 2.8 4.275 6.78 6 1.114.482 1.987.776 2.658.988.948.3 1.81.258 2.49.157.76-.113 2.38-.975 2.72-1.912.34-.94.34-1.745.24-1.912z"/>
            </svg>
            WhatsApp'ta Görüş
          </button>
          
          {/* Mailto Direct Action */}
          <a href="mailto:bilgi@aysegulguleryuz.com.tr" onClick={() => setIsOpen(false)} className="chat-action-btn appt-btn" style={{ textDecoration: 'none' }}>
            E-posta Gönder
          </a>
        </div>
      </div>

      {/* Floating Action Button */}
      <button 
        className={`floating-support-btn ${isOpen ? 'active' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Canlı destek hattını aç"
        aria-expanded={isOpen}
      >
        <span className="tooltip-text">Canlı Destek & WhatsApp</span>
        {isOpen ? (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        ) : (
          <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
            <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z"/>
          </svg>
        )}
      </button>

      <style>{`
        .floating-support-container {
          position: fixed;
          bottom: 24px;
          right: 24px;
          z-index: 1200;
          font-family: var(--font-sans);
        }

        .floating-support-btn {
          width: 58px;
          height: 58px;
          border-radius: 50%;
          background-color: var(--accent);
          color: var(--surface);
          border: none;
          box-shadow: var(--shadow-lg);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          transition: var(--transition);
        }

        .floating-support-btn:hover {
          background-color: var(--accent-hover);
          transform: scale(1.06);
        }

        .floating-support-btn.active {
          background-color: var(--text);
        }

        .tooltip-text {
          position: absolute;
          right: 76px;
          background-color: var(--text);
          color: var(--surface);
          font-size: 0.85rem;
          font-weight: 500;
          padding: 8px 16px;
          border-radius: 99px;
          white-space: nowrap;
          box-shadow: var(--shadow-md);
          opacity: 0;
          pointer-events: none;
          transform: translateX(10px);
          transition: var(--transition);
        }

        .floating-support-btn:hover .tooltip-text {
          opacity: 1;
          transform: translateX(0);
        }

        /* Expanded chat widget */
        .support-chat-box {
          position: absolute;
          bottom: 74px;
          right: 0;
          width: 340px;
          background-color: var(--surface);
          border: 1px solid var(--surface-3);
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-lg);
          display: flex;
          flex-direction: column;
          overflow: hidden;
          opacity: 0;
          transform: translateY(20px) scale(0.95);
          transform-origin: bottom right;
          pointer-events: none;
          transition: var(--transition);
        }

        .support-chat-box.open {
          opacity: 1;
          transform: translateY(0) scale(1);
          pointer-events: auto;
        }

        .chat-header {
          background-color: var(--accent);
          color: var(--surface);
          padding: 16px 20px;
          display: flex;
          align-items: center;
          gap: 12px;
          position: relative;
        }

        .chat-avatar {
          width: 42px;
          height: 42px;
          object-fit: contain;
          background-color: #fff;
          border-radius: 50%;
          border: 2px solid rgba(255, 255, 255, 0.4);
          padding: 2px;
        }

        .chat-header-text {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          text-align: left;
        }

        .chat-header-text strong {
          font-size: 0.95rem;
          font-weight: 600;
          line-height: 1.2;
        }

        .chat-header-text span {
          font-size: 0.75rem;
          color: rgba(255, 255, 255, 0.8);
          margin-top: 2px;
        }

        .chat-close-btn {
          position: absolute;
          top: 16px;
          right: 16px;
          background: transparent;
          border: none;
          color: rgba(255, 255, 255, 0.8);
          cursor: pointer;
          transition: var(--transition);
          padding: 0;
        }

        .chat-close-btn:hover {
          color: #fff;
          transform: scale(1.1);
        }

        .chat-body {
          padding: 20px;
          background-color: var(--bg);
          max-height: 200px;
          overflow-y: auto;
        }

        .chat-message {
          max-width: 85%;
          padding: 12px 14px;
          border-radius: var(--radius-md);
          font-size: 0.9rem;
          line-height: 1.45;
          text-align: left;
        }

        .chat-message.incoming {
          background-color: var(--surface);
          color: var(--text);
          border-bottom-left-radius: 4px;
          border: 1px solid var(--surface-3);
          box-shadow: var(--shadow-sm);
        }

        .chat-header-text span {
          color: var(--surface-2);
        }

        .chat-footer {
          padding: 16px 20px;
          background-color: var(--surface);
          border-top: 1px solid var(--surface-2);
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .chat-action-btn {
          width: 100%;
          padding: 11px;
          border-radius: 99px;
          font-family: var(--font-sans);
          font-size: 0.9rem;
          font-weight: 600;
          cursor: pointer;
          border: none;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          transition: var(--transition);
        }

        .whatsapp-btn {
          background-color: var(--secondary);
          color: var(--surface);
          box-shadow: 0 4px 12px rgba(206, 142, 115, 0.2);
        }

        .whatsapp-btn:hover {
          background-color: var(--secondary-hover);
          transform: translateY(-1px);
        }

        .appt-btn {
          background-color: var(--accent-light);
          color: var(--accent);
          border: 1px solid var(--surface-3);
        }

        .appt-btn:hover {
          background-color: var(--accent);
          color: var(--surface);
          border-color: var(--accent);
          transform: translateY(-1px);
        }

        @media (max-width: 576px) {
          .floating-support-container {
            bottom: 16px;
            right: 16px;
          }
          
          .support-chat-box {
            width: 290px;
            bottom: 68px;
          }
          
          .tooltip-text {
            display: none;
          }
        }
      `}</style>
    </div>
  );
}
