import React from 'react';
import profileImg from '../assets/profile.png';

export default function About({ onOpenAppointment }) {
  const educations = [
    {
      university: "Mersin Toros Üniversitesi",
      degree: "Psikoloji Tezli Yüksek Lisans",
      desc: "Psikoloji alanında yüksek lisans eğitimini tamamlayarak uzmanlığını akademik düzeyde güçlendirmiştir."
    },
    {
      university: "Marmara Üniversitesi",
      degree: "İngilizce Psikoloji Lisans",
      desc: "Psikoloji biliminin kuramsal ve uygulamalı temellerini lisans düzeyinde edinmiştir."
    },
    {
      university: "İstanbul Üniversitesi",
      degree: "Çocuk Gelişimi Lisans",
      desc: "Çocukların gelişimsel özellikleri, ihtiyaçları ve psikososyal süreçlerine ilişkin ikinci lisans eğitimini tamamlamıştır."
    }
  ];

  const focusAreas = [
    "Bireysel psikolojik danışmanlık (yetişkin)",
    "Çocuk ve ergen psikolojik danışmanlığı",
    "Çocuk merkezli oyun danışmanlığı",
    "Aile danışmanlığı",
    "Online danışmanlık"
  ];

  const commonIssues = [
    "Kaygı, stres ve duygusal zorlanmalar",
    "Özgüven sorunları ve ilişki güçlükleri",
    "Gelişimsel dönem sorunları ve uyum problemleri",
    "Davranışsal güçlükler, sınır koyma ve ebeveynlik süreçleri",
    "Aile içi iletişim ve ilişki dinamikleri"
  ];

  const therapies = [
    "Çocuk Merkezli Oyun Danışmanlığı / Oyun Terapisi odaklı eğitimler",
    "Çocuk ve ergen psikolojisi alanında uygulamaya dönük mesleki eğitimler",
    "Gelişimsel değerlendirme, ebeveyn danışmanlığı ve çocukla çalışma odaklı eğitimler",
    "Psikolojik danışmanlık sürecinde etik ilke, gizlilik ve profesyonel sınırlar temelli mesleki gelişim çalışmaları"
  ];

  const certificates = [
    "Psikoloji ve çocuk gelişimi alanında tamamlanan seminer, eğitim ve sertifika programları",
    "Çocuk, ergen ve yetişkinlerle psikolojik danışmanlık süreçlerine katkı sağlayan güncel eğitim içerikleri",
    "Aile danışmanlığı, gelişimsel süreçler ve psikoeğitsel yaklaşımlar üzerine mesleki gelişim programları",
    "Alanla ilgili güncel literatür ve uygulama eğitimleriyle desteklenen sürekli mesleki gelişim yaklaşımı"
  ];

  return (
    <div className="about-page fade-in">
      {/* Hero Intro */}
      <section className="about-hero-section">
        <div className="about-hero-grid">
          <div className="profile-image-card">
            <img src={profileImg} alt="Uzm. Psikolog Ayşegül Güleryüz" className="profile-img" />
            <p className="profile-name-caption">Uzm. Psikolog Ayşegül Güleryüz</p>
          </div>

          <div className="about-hero-content">
            <span className="about-badge">Özgeçmiş</span>
            <h1>Uzm. Psikolog Ayşegül Güleryüz</h1>
            <p className="about-subtitle">Çocuk, Ergen ve Yetişkin Psikolojik Danışmanlığı</p>
            <p className="about-intro-text">
              Marmara Üniversitesi İngilizce Psikoloji bölümünden mezun olmuş, ardından İstanbul Üniversitesi Çocuk Gelişimi lisans eğitimini tamamlamıştır. 
              Mersin Toros Üniversitesi Psikoloji Tezli Yüksek Lisans programını başarıyla bitirmiştir. 
              Çocuk, ergen ve yetişkin alanlarında özel kliniklerde aktif psikolojik danışmanlık hizmeti sunmaktadır.
            </p>

            <div className="quick-summary-grid">
              <div className="summary-card">
                <h5>Çalışma Alanları</h5>
                <p>Çocuk, ergen, yetişkin, aile ve çevrim içi danışmanlık.</p>
              </div>
              <div className="summary-card">
                <h5>Hizmet Şekli</h5>
                <p>Yüz yüze ve online (çevrim içi) görüşme seçenekleri.</p>
              </div>
              <div className="summary-card">
                <h5>Çalışma İlkeleri</h5>
                <p>Etik ilkelere bağlılık, gizlilik ve güven esaslı profesyonel yaklaşım.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Professional Summary */}
      <section className="about-text-block">
        <h2>Profesyonel Özet</h2>
        <p>
          Uzm. Psikolog Ayşegül Güleryüz; çocuk, ergen ve yetişkinlerin duygusal, davranışsal ve ilişkisel güçlükleri üzerine çalışan; 
          psikolojik danışmanlık sürecini bireyin ihtiyacına göre yapılandıran bir uzmanlık yaklaşımını benimsemektedir.
        </p>
        <p>
          Çalışmalarında; danışanın yaşam öyküsünü, gelişimsel dönemini, ilişki örüntülerini ve baş etme biçimlerini bütüncül olarak ele almayı; 
          güvenli bir danışmanlık ilişkisi içerisinde içgörü, duygusal farkındalık ve psikolojik dayanıklılığı desteklemeyi hedeflemektedir.
        </p>
      </section>

      {/* Education Timeline */}
      <section className="about-text-block">
        <h2>Eğitim Bilgileri</h2>
        <div className="timeline">
          {educations.map((edu, index) => (
            <div key={index} className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <h3>{edu.university}</h3>
                <span className="timeline-meta">{edu.degree}</span>
                <p>{edu.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Areas of Practice */}
      <section className="about-text-block">
        <h2>Çalışma Alanları</h2>
        <div className="about-lists-grid">
          <div className="list-card-alt">
            <h3>Danışmanlık Başlıkları</h3>
            <ul>
              {focusAreas.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="list-card-alt">
            <h3>Sıklıkla Çalışılan Konular</h3>
            <ul>
              {commonIssues.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Certificates and Trainings */}
      <section className="about-text-block">
        <h2>Sertifikalar ve Terapi Eğitimleri</h2>
        <div className="about-lists-grid">
          <div className="list-card-alt">
            <h3>Terapi / Uygulama Eğitimleri</h3>
            <ul>
              {therapies.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="list-card-alt">
            <h3>Mesleki Gelişim ve Sertifikalar</h3>
            <ul>
              {certificates.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Approach Block */}
      <section className="about-text-block">
        <h2>Danışmanlık Yaklaşımı</h2>
        <p>
          Psikolojik danışmanlık süreci; bireyin yaşam öyküsünü, mevcut zorluklarını, ilişki örüntülerini ve duygusal ihtiyaçlarını anlamaya dayalı bir iş birliği sürecidir. 
          Bu süreçte amaç yalnızca mevcut belirtileri hafifletmek değil; aynı zamanda kişinin kendilik farkındalığını artırmak, daha işlevsel baş etme yolları geliştirmesine destek olmak ve içsel kaynaklarını güçlendirmektir.
        </p>
        <p>
          Çocuklarla yapılan çalışmalarda gelişimsel ihtiyaçlar ve oyun temelli ifade alanı önemsenirken; ergen ve yetişkinlerde bireyin yaşam bağlamı, ilişki dinamikleri, duygusal düzenleme kapasitesi ve kişisel hedefleri birlikte ele alınır. 
          Tüm süreçlerde gizlilik, etik ilkelere bağlılık ve güven ilişkisi temel çerçeveyi oluşturur.
        </p>
        
        <div className="about-cta-container">
          <button onClick={onOpenAppointment} className="btn btn-primary">
            Ön Görüşme / Randevu Talebi Oluşturun
          </button>
        </div>
      </section>

      <style>{`
        .about-page {
          padding: 40px 0;
        }

        /* Hero section details */
        .about-hero-section {
          background-color: var(--surface);
          border: 1px solid var(--surface-3);
          border-radius: var(--radius-lg);
          padding: 40px;
          box-shadow: var(--shadow-md);
          margin-bottom: 30px;
        }

        .about-hero-grid {
          display: grid;
          grid-template-columns: 300px 1fr;
          gap: 40px;
          align-items: start;
        }

        .profile-image-card {
          background-color: var(--bg);
          border: 1px solid var(--surface-3);
          border-radius: var(--radius-md);
          padding: 16px;
          box-shadow: var(--shadow-sm);
        }

        .profile-img {
          width: 100%;
          border-radius: var(--radius-sm);
          aspect-ratio: 4/5;
          object-fit: cover;
          border: 1px solid var(--surface-3);
          box-shadow: var(--shadow-sm);
        }

        .profile-name-caption {
          margin-top: 14px;
          font-size: 0.9rem;
          font-weight: 500;
          color: var(--muted);
          text-align: center;
        }

        .about-hero-content {
          text-align: left;
        }

        .about-badge {
          display: inline-block;
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--accent);
          background-color: var(--accent-light);
          padding: 6px 14px;
          border-radius: 99px;
          margin-bottom: 16px;
        }

        .about-hero-content h1 {
          font-size: 2.5rem;
          margin-bottom: 6px;
        }

        .about-subtitle {
          font-size: 1.15rem;
          color: var(--accent);
          font-weight: 500;
          margin-bottom: 20px;
        }

        .about-intro-text {
          font-size: 1.05rem;
          line-height: 1.7;
          color: var(--muted);
          margin-bottom: 28px;
        }

        .quick-summary-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
        }

        .summary-card {
          background-color: var(--bg);
          border: 1px solid var(--surface-3);
          border-radius: var(--radius-md);
          padding: 16px;
        }

        .summary-card h5 {
          font-family: var(--font-sans);
          font-size: 0.95rem;
          font-weight: 600;
          color: var(--text);
          margin-bottom: 6px;
        }

        .summary-card p {
          font-size: 0.85rem;
          color: var(--muted);
          line-height: 1.4;
          margin: 0;
        }

        /* General text blocks */
        .about-text-block {
          background-color: var(--surface);
          border: 1px solid var(--surface-3);
          border-radius: var(--radius-lg);
          padding: 40px;
          box-shadow: var(--shadow-sm);
          margin-bottom: 30px;
          text-align: left;
        }

        .about-text-block h2 {
          font-size: 1.8rem;
          margin-bottom: 20px;
          position: relative;
          padding-bottom: 8px;
        }

        .about-text-block h2::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 40px;
          height: 3px;
          background-color: var(--accent);
          border-radius: 99px;
        }

        .about-text-block p {
          font-size: 1.05rem;
          line-height: 1.7;
          color: var(--muted);
          margin-bottom: 16px;
        }

        .about-text-block p:last-child {
          margin-bottom: 0;
        }

        /* Timeline styling */
        .timeline {
          display: flex;
          flex-direction: column;
          gap: 24px;
          position: relative;
          padding-left: 20px;
          border-left: 2px solid var(--surface-2);
        }

        .timeline-item {
          position: relative;
        }

        .timeline-dot {
          position: absolute;
          left: -27px;
          top: 6px;
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background-color: var(--accent);
          border: 2px solid var(--surface);
          box-shadow: 0 0 0 3px var(--accent-light);
        }

        .timeline-content {
          background-color: var(--bg);
          border: 1px solid var(--surface-3);
          border-radius: var(--radius-md);
          padding: 20px;
        }

        .timeline-content h3 {
          font-family: var(--font-sans);
          font-size: 1.15rem;
          font-weight: 600;
          margin-bottom: 4px;
        }

        .timeline-meta {
          display: inline-block;
          font-size: 0.9rem;
          font-weight: 500;
          color: var(--accent);
          margin-bottom: 10px;
        }

        .timeline-content p {
          font-size: 0.95rem;
          color: var(--muted);
          margin: 0;
        }

        /* Lists layout */
        .about-lists-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 24px;
        }

        .list-card-alt {
          background-color: var(--bg);
          border: 1px solid var(--surface-3);
          border-radius: var(--radius-md);
          padding: 24px;
        }

        .list-card-alt h3 {
          font-family: var(--font-sans);
          font-size: 1.15rem;
          font-weight: 600;
          margin-bottom: 16px;
          border-bottom: 2px solid var(--surface-2);
          padding-bottom: 8px;
        }

        .list-card-alt ul {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .list-card-alt li {
          font-size: 0.95rem;
          color: var(--muted);
          position: relative;
          padding-left: 20px;
          line-height: 1.5;
        }

        .list-card-alt li::before {
          content: '•';
          color: var(--accent);
          font-weight: bold;
          position: absolute;
          left: 6px;
          top: 0;
        }

        .about-cta-container {
          margin-top: 36px;
          text-align: center;
        }

        @media (max-width: 992px) {
          .about-hero-grid {
            grid-template-columns: 1fr;
            gap: 30px;
          }
          
          .profile-image-card {
            max-width: 320px;
            margin: 0 auto;
          }
          
          .quick-summary-grid {
            grid-template-columns: 1fr;
          }
          
          .about-lists-grid {
            grid-template-columns: 1fr;
          }
          
          .about-hero-section,
          .about-text-block {
            padding: 24px;
          }
        }
      `}</style>
    </div>
  );
}
