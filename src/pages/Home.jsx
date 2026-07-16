import React, { useState } from 'react';
import ContactSection from '../components/ContactSection';

export default function Home() {
  const [expandedId, setExpandedId] = useState(null);
  const [childAdolescentTab, setChildAdolescentTab] = useState('ergen'); // 'ergen' or 'cocuk'
  const [activeSubAreaId, setActiveSubAreaId] = useState(null);

  const toggleAccordion = (id) => {
    setExpandedId(expandedId === id ? null : id);
    setActiveSubAreaId(null);
  };

  const toggleSubAccordion = (id) => {
    setActiveSubAreaId(activeSubAreaId === id ? null : id);
  };

  const services = [
    {
      id: 'individual',
      title: "Bireysel Psikolojik Danışmanlık (Yetişkin)",
      badge: "Yetişkin Danışmanlığı",
      heroText: "Yetişkin bireylerin yaşam süreçlerinde karşılaştıkları duygusal, zihinsel ve davranışsal zorluklarla başa çıkmalarını hedefleyen profesyonel bir danışmanlık sürecidir.",
      paragraphs: [
        "Bireysel psikolojik danışmanlık; kişinin yaşadığı güçlükleri anlamlandırmasına, duygusal yükünü düzenlemesine, ilişkilerini ve yaşam kalitesini güçlendirmesine yardımcı olmayı amaçlayan bir süreçtir.",
        "Danışmanlık sürecinde danışanın yaşam öyküsü, mevcut stres kaynakları, düşünce kalıpları, duygusal tepkileri ve baş etme biçimleri birlikte değerlendirilir. Amaç yalnızca mevcut sorunu hafifletmek değil; bireyin kendisini daha iyi tanıması, içgörü kazanması ve daha işlevsel psikolojik beceriler geliştirmesidir."
      ],
      features: [
        {
          title: "Odak Alanları",
          desc: "Kaygı, stres yönetimi, özgüven sorunları, ilişki problemleri, yaşam geçişleri ve duygusal zorlanmalar gibi başlıklarda çalışılır."
        },
        {
          title: "Terapötik Amaç",
          desc: "Bireyin içgörü kazanmasını desteklemek, düşünce-duygu-davranış örüntülerini fark etmesine yardımcı olmak ve psikolojik dayanıklılığını güçlendirmektir."
        }
      ],
      subAreas: [
        {
          id: 'yetiskin_kaygi',
          title: "Kaygı Bozuklukları",
          desc: "Yaygın anksiyete, panik atak, sosyal kaygı, fobi ve yoğun endişe süreçleri."
        },
        {
          id: 'yetiskin_depresyon',
          title: "Depresyon ve Duygudurum Zorlukları",
          desc: "Kronik mutsuzluk, isteksizlik, çökkünlük ve motivasyon kaybı."
        },
        {
          id: 'yetiskin_gecmis',
          title: "Geçmiş Yaşantılar ve Zorluklar",
          desc: "Geçmişe ait olumsuz anılar, sarsıcı olayların etkileri ve yaşamı zorlaştıran döngüler."
        },
        {
          id: 'yetiskin_kisisel',
          title: "Kişisel ve İlişkisel Zorluklar",
          desc: "Kendini değersiz/yetersiz hissetme, kronik ilişki problemleri ve iletişim sorunları."
        },
        {
          id: 'yetiskin_stres',
          title: "Stres ve Öfke Yönetimi",
          desc: "Günlük yaşam stresiyle baş etme ve duyguları düzenleme."
        }
      ],
      note: "Görüşmeler etik ilkelere ve gizlilik esasına bağlı şekilde yürütülür."
    },
    {
      id: 'child_adolescent',
      title: "Çocuk ve Ergen Psikolojik Danışmanlık",
      badge: "Çocuk & Ergen",
      heroText: "Çocukların ve ergenlerin gelişimsel dönemlerine özgü sorunlarını, aile ve okul ortamındaki zorluklarını ele alan uzmanlık alanıdır.",
      paragraphs: [
        "Çocukluk ve ergenlik dönemi; duygusal gelişim, kimlik oluşumu, okul yaşantısı, aile ilişkileri ve sosyal çevre açısından oldukça hassas bir süreçtir. Bu dönemde yaşanan güçlükler, çocuğun ya da ergenin iç dünyasında kaygı, öfke, içe çekilme ya da davranışsal zorlanmalar şeklinde ortaya çıkabilir.",
        "Danışmanlık sürecinde çocuğun/ergenin bireysel özellikleri, gelişim düzeyi, aile sistemi ve okul yaşantısı birlikte ele alınır. Gerektiğinde ebeveyn görüşmeleriyle süreç daha bütüncül biçimde desteklenir."
      ],
      features: [
        {
          title: "Odak Alanları",
          desc: "Okul başarısızlığı, akran zorbalığı, sınav kaygısı, kimlik arayışı, ergenlik dönemi uyum sorunları ve duygusal düzenleme güçlükleri."
        },
        {
          title: "Terapötik Amaç",
          desc: "Gelişimsel evrelere uygun destek sağlayarak bireyin duygusal sağlığını korumak ve sosyal adaptasyonunu güçlendirmektir."
        }
      ],
      subAreasGrouped: {
        ergen: [
          {
            id: 'ergen_sinav',
            title: "Sınav ve Gelecek Kaygısı",
            desc: "Akademik başarı baskısı, okul ve performans odaklı endişeler."
          },
          {
            id: 'ergen_duygusal',
            title: "Duygusal Zorlanmalar",
            desc: "Ergenlik dönemine özgü çökkünlük, öfke patlamaları ve ani duygu değişimleri."
          },
          {
            id: 'ergen_kimlik',
            title: "Kimlik ve Uyum Süreçleri",
            desc: "Akran ilişkilerinde yaşanan sorunlar, sosyal kaygılar ve kendini ifade etme zorlukları."
          },
          {
            id: 'ergen_aile',
            title: "Aile İçi İletişim Problemleri",
            desc: "Ebeveyn-çocuk çatışmaları, anlaşılamama hissi ve sınırların belirlenmesi."
          }
        ],
        cocuk: [
          {
            id: 'cocuk_uyum',
            title: "Uyum ve Davranış Bozuklukları",
            desc: "İnatçılık, sınır ve kurallara uymakta zorlanma, hırçınlık."
          },
          {
            id: 'cocuk_tuvalet',
            title: "Tuvalet Alışkanlığı Sorunları",
            desc: "Psikolojik kaynaklı alt ıslatma ve kaka kaçırma."
          },
          {
            id: 'cocuk_korku',
            title: "Korku ve Kaygılar",
            desc: "Okul korkusu, bakım verenden ayrılma kaygısı, gece korkuları ve yoğun endişe."
          },
          {
            id: 'cocuk_aile',
            title: "Aile İçi Değişimlere Uyum",
            desc: "Kardeş kıskançlığı, anne-baba ayrılığı veya taşınma gibi süreçlerin yönetimi."
          },
          {
            id: 'cocuk_ofke',
            title: "Öfke ve Duygu Yönetimi",
            desc: "Duyguları tanıma, uygun yollarla ifade etme ve dürtü kontrolü."
          },
          {
            id: 'cocuk_zorlayici',
            title: "Zorlayıcı Yaşam Olayları",
            desc: "Kayıp, yas veya sarsıcı yaşantılar sonrasında psikolojik destek ve uyum çalışmaları."
          }
        ]
      },
      note: "Çocuk ve ergen danışmanlığında süreç; bireysel görüşmelerin yanı sıra gerektiğinde ebeveynle yürütülen destekleyici görüşmeleri de içerebilir."
    },
    {
      id: 'play_therapy',
      title: "Çocuk Merkezli Oyun Danışmanlığı",
      badge: "Oyun Temelli Çalışma",
      heroText: "Çocuğun kendi dilini, yani oyunu kullanarak duygusal dünyasını ifade etmesini ve yaşadığı çatışmaları çözmesini destekleyen terapötik bir yaklaşımdır.",
      paragraphs: [
        "Çocuklar ve bebekler yetişkinler gibi duygularını ve yaşadıkları zorlayıcı deneyimleri her zaman sözel olarak ifade edemezler. Oyun, child için yalnızca eğlence değil; aynı zamanda duygu, ihtiyaç, korku ve çatışmaların dışa vurum alanıdır.",
        "Çocuk merkezli oyun danışmanlığında amaç; çocuğun güvenli, kabul edici ve yargısız bir ortamda kendisini oyun aracılığıyla ifade etmesine olanak tanımaktır. Böylece çocuk duygusal yükünü boşaltabilir, yaşadığı zorlanmaları anlamlandırabilir ve kendi baş etme becerilerini güçlendirebilir."
      ],
      features: [
        {
          title: "Odak Alanları",
          desc: "Travmalar, ayrılık kaygısı, alt ıslatma, parmak emme, öfke nöbetleri ve sosyal içedönüklük gibi durumlar üzerinde çalışılır."
        },
        {
          title: "Terapötik Amaç",
          desc: "Çocuğun terapötik bir ortamda yargılanmadan, sembolik ifadelerle duygusal yükünü boşaltmasını ve kendi başa çıkma stratejilerini geliştirmesini sağlamaktır."
        }
      ],
      note: "Oyun danışmanlığı süreci, çocuğun ihtiyaçlarına göre ebeveyn görüşmeleriyle desteklenebilir."
    },
    {
      id: 'family',
      title: "Aile Danışmanlığı",
      badge: "Aile Sistemi",
      heroText: "Aile sistemini bir bütün olarak ele alarak, üyeler arasındaki etkileşim biçimlerini ve iletişim dinamiklerini iyileştirmeye odaklanan danışmanlık yaklaşımıdır.",
      paragraphs: [
        "Aile danışmanlığı; aile üyelerinin birbirleriyle kurdukları ilişki biçimlerini, iletişim örüntülerini ve yaşanan çatışmaları daha bütüncül bir bakışla ele alır. Burada amaç, tek bir kişiyi değil, aile sisteminin tamamını anlamaktır.",
        "Aile içinde yaşanan tıkanıklıklar; zamanla iletişim sorunlarına, duygusal uzaklaşmaya, ebeveynlikte zorlanmalara ya da çift ilişkisinde yıpranmaya neden olabilir. Danışmanlık sürecinde aile üyelerinin birbirlerini daha iyi anlamaları, duygularını daha sağlıklı ifade etmeleri ve işlevsel ilişki biçimleri geliştirmeleri hedeflenir."
      ],
      features: [
        {
          title: "Odak Alanları",
          desc: "Aile içi çatışmalar, ebeveynlik tarzları, boşanma süreci, yas, kuşaklar arası aktarılan sorunlar ve çiftler arası ilişki dinamikleri."
        },
        {
          title: "Terapötik Amaç",
          desc: "Sistemdeki tıkanıklıkları gidermek, aile üyelerinin birbirlerini empatiyle anlamalarını sağlamak ve daha işlevsel bir aile yapısı oluşturmaktır."
        }
      ],
      note: "Aile danışmanlığı süreci; aile yapısına ve ihtiyaçlara göre bireysel, çift veya aile üyeleriyle birlikte planlanabilir."
    },
    {
      id: 'online',
      title: "Online Danışmanlık",
      badge: "Çevrim İçi Terapi",
      heroText: "Online danışmanlık; geleneksel yüz yüze psikolojik danışmanlık hizmetinin internet üzerinden sesli ve görüntülü iletişim teknolojileri kullanılarak gerçekleştirilmesidir.",
      paragraphs: [
        "Online danışmanlık, özellikle pandemi sonrası dönemde daha görünür hale gelen; günümüzde ise mekândan bağımsız, erişilebilir ve profesyonel bir destek biçimi olarak yaygınlaşan bir çalışma yöntemidir. Yüz yüze danışmanlıkta olduğu gibi etik sınırlar ve gizlilik ilkeleri online süreçte de temel çerçeveyi oluşturur.",
        "Görüşmeler güvenli platformlar üzerinden yürütülür. Danışanın bulunduğu ortamın sessiz, özel ve güvenli olması; görüşmenin kalitesini ve terapötik sürecin verimliliğini destekler."
      ],
      features: [
        {
          title: "Nasıl Gerçekleşir?",
          desc: "Görüşmeler güvenli video görüşme altyapıları üzerinden gerçekleştirilir. Gizlilik, uygun ortam ve kesintisiz iletişim kalitesi sürecin temel unsurlarıdır."
        },
        {
          title: "Avantajları",
          desc: "Uzak bölgelerde yaşayan, ulaşım sorunu yaşayan veya yoğun tempo nedeniyle zaman planlaması zor olan kişiler için erişilebilir ve sürdürülebilir bir danışmanlık imkânı sunar."
        }
      ],
      note: "Online danışmanlık seansları da yüz yüze görüşmelerde olduğu gibi gizlilik ve etik çerçevede yürütülür."
    }
  ];

  const educations = [
    {
      univ: "Mersin Toros Üniversitesi",
      deg: "Psikoloji Tezli Yüksek Lisans",
      desc: "Psikoloji alanında yüksek lisans eğitimini tamamlayarak uzmanlığını akademik düzeyde güçlendirmiştir."
    },
    {
      univ: "Marmara Üniversitesi",
      deg: "İngilizce Psikoloji Lisans",
      desc: "Psikoloji biliminin kuramsal ve uygulamalı temellerini lisans düzeyinde edinmiştir."
    },
    {
      univ: "İstanbul Üniversitesi",
      deg: "Çocuk Gelişimi Lisans",
      desc: "Çocukların gelişimsel özellikleri, ihtiyaçları ve psikososyal süreçlerine ilişkin ikinci lisans eğitimini tamamlamıştır."
    }
  ];

  const certifications = [
    "Bilişsel Davranışçı Terapi (BDT) Temel Eğitimi – [Prof. Dr. Itır Tari Cömert]",
    "EMDR (Göz Hareketleri ile Duyarsızlaştırma ve Yeniden İşleme) 1. Düzey Eğitimi [DBE Davranış Bilimleri Enstitüsü-Emre Konuk]",
    "Şema Terapi Eğitimi – [Terapi Okulum]",
    "Çocuk Merkezli Oyun Terapisi [Dr. Mehmet Teber-Ahenk Psikoloji]",
    "Bilişsel Davranışçı Oyun Terapisi – [Dr. Mehmet Teber-Ahenk Psikoloji]",
    "Çocuk Psikolojisi [Dr. Mehmet Teber-Ahenk Psikoloji]",
    "Pedagojik Formasyon [Marmara Üniversitesi]",
    "Travma Sonrası Çocuklara İlk Yardım [Oyun Terapileri Enstitüsü]",
    "Çocuk Psikoterapisinde Bedenle Çalışmak [Oyun Terapileri Enstitüsü]",
    "Aile Danışmanlığı Eğitimi – [Üsküdar Üniversitesi]",
    "Çocuk Değerlendirme Testleri Uygulayıcı Eğitimi – [Psikoloji Enstitüsü]",
    "Çocuk ve Ergenlerde Kısa Süreli Çözüm Odaklı Terapi Uygulayıcı Eğitimi /Psikoloji Enstitüsü",
    "Çocuklarda Öfke ve Duygu Regülasyonu [Oyun Terapileri Enstitüsü]",
    "Terapide Ergenlerle Çalışmak [Oyun Terapileri Enstitüsü]",
    "Otizm ve Oyun Terapisi [Oyun Terapileri Enstitüsü]",
    "Çocuklarda Uyum Davranış Sorunları ve Müdahale Teknikleri Eğitimi [Psikoloji Enstitüsü]",
    "Çocuk Resim Analizi ve Psikolojik Resim Testleri Eğitimi [Psikoloji Enstitüsü]"
  ];

  const handleWhatsAppRedirect = (serviceTitle) => {
    const msg = `Merhaba Uzm. Psikolog Ayşegül Güleryüz,\n\n"${serviceTitle}" hakkında seans planlaması ve bilgi almak istiyorum.`;
    window.open(`https://wa.me/905386629939?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="content-panel fade-in">
      {/* Intro Hero Section */}
      <section className="section-card">
        <h2>Güvenli, Etik ve Profesyonel Destek</h2>
        <p style={{ fontSize: '1.05rem', lineHeight: '1.7', marginBottom: '0' }}>
          Danışmanlık sürecinde temel amaç; kişinin duygusal yükünü anlamlandırmasına, içgörü kazanmasına, baş etme becerilerini güçlendirmesine ve yaşamındaki ilişkileri daha sağlıklı bir zeminde yeniden kurmasına profesyonel olarak destek olmaktır.
        </p>
      </section>

      {/* Services Section */}
      <section id="hizmetler" className="section-card">
        <h2>Hizmet Alanları</h2>
        <p style={{ marginBottom: '20px' }}>
          Gelişim dönemine ve başvuru nedenine uygun yapılandırılmış psikolojik danışmanlık hizmetleri. Detayları görmek ve incelemek için hizmet başlığına tıklayabilirsiniz.
        </p>

        <div className="accordion-wrapper">
          {services.map((srv) => {
            const isExpanded = expandedId === srv.id;
            return (
              <div 
                key={srv.id} 
                className={`accordion-item ${isExpanded ? 'expanded' : ''}`}
              >
                <div 
                  className="accordion-header" 
                  onClick={() => toggleAccordion(srv.id)}
                  role="button"
                  aria-expanded={isExpanded}
                >
                  <div className="accordion-title-block">
                    <div className="accordion-icon-box">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h-2v2h2v4h2v-4h-2zm0-8h-2V7h2v2z" />
                      </svg>
                    </div>
                    <div className="accordion-title-text">
                      <h3>{srv.title}</h3>
                      <span>{srv.badge}</span>
                    </div>
                  </div>
                  <div className="accordion-arrow">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="6 9 12 15 18 9"></polyline>
                    </svg>
                  </div>
                </div>

                <div className="accordion-content">
                  <div className="accordion-inner-body">
                    <p className="accordion-desc-text">{srv.heroText}</p>
                    
                    {srv.paragraphs.map((p, idx) => (
                      <p key={idx} className="desc-paragraph" style={{ marginBottom: '16px' }}>{p}</p>
                    ))}

                    <div className="accordion-detail-grid">
                      {srv.features.map((feat, idx) => (
                        <div key={idx} className="accordion-mini-card">
                          <h4>{feat.title}</h4>
                          <p>{feat.desc}</p>
                        </div>
                      ))}
                    </div>

                    {srv.subAreas && (
                      <>
                        <h4 style={{ fontSize: '1.1rem', margin: '24px 0 16px', color: 'var(--text)', fontWeight: '600', fontFamily: 'var(--font-sans)' }}>
                          Detaylı Çalışma Alanları
                        </h4>
                        <div className="sub-accordion-list">
                          {srv.subAreas.map((sub) => {
                            const isSubActive = activeSubAreaId === sub.id;
                            return (
                              <div key={sub.id} className={`sub-accordion-item ${isSubActive ? 'active' : ''}`}>
                                <div 
                                  className="sub-accordion-header"
                                  onClick={(e) => { e.stopPropagation(); toggleSubAccordion(sub.id); }}
                                  role="button"
                                  aria-expanded={isSubActive}
                                >
                                  <h4>{sub.title}</h4>
                                  <div className="sub-accordion-icon">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                      <line x1="12" y1="5" x2="12" y2="19"></line>
                                      <line x1="5" y1="12" x2="19" y2="12"></line>
                                    </svg>
                                  </div>
                                </div>
                                <div className="sub-accordion-content">
                                  <div className="sub-accordion-desc">
                                    {sub.desc}
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </>
                    )}

                    {srv.subAreasGrouped && (
                      <>
                        <h4 style={{ fontSize: '1.1rem', margin: '24px 0 16px', color: 'var(--text)', fontWeight: '600', fontFamily: 'var(--font-sans)' }}>
                          Detaylı Çalışma Alanları
                        </h4>
                        <div className="sub-area-tabs">
                          <button 
                            type="button"
                            className={`tab-btn ${childAdolescentTab === 'ergen' ? 'active' : ''}`}
                            onClick={(e) => { e.stopPropagation(); setChildAdolescentTab('ergen'); setActiveSubAreaId(null); }}
                          >
                            Ergen Danışmanlığı
                          </button>
                          <button 
                            type="button"
                            className={`tab-btn ${childAdolescentTab === 'cocuk' ? 'active' : ''}`}
                            onClick={(e) => { e.stopPropagation(); setChildAdolescentTab('cocuk'); setActiveSubAreaId(null); }}
                          >
                            Çocuk Danışmanlığı
                          </button>
                        </div>
                        <div className="sub-accordion-list">
                          {srv.subAreasGrouped[childAdolescentTab].map((sub) => {
                            const isSubActive = activeSubAreaId === sub.id;
                            return (
                              <div key={sub.id} className={`sub-accordion-item ${isSubActive ? 'active' : ''}`}>
                                <div 
                                  className="sub-accordion-header"
                                  onClick={(e) => { e.stopPropagation(); toggleSubAccordion(sub.id); }}
                                  role="button"
                                  aria-expanded={isSubActive}
                                >
                                  <h4>{sub.title}</h4>
                                  <div className="sub-accordion-icon">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                      <line x1="12" y1="5" x2="12" y2="19"></line>
                                      <line x1="5" y1="12" x2="19" y2="12"></line>
                                    </svg>
                                  </div>
                                </div>
                                <div className="sub-accordion-content">
                                  <div className="sub-accordion-desc">
                                    {sub.desc}
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </>
                    )}

                    <div className="accordion-note-box">
                      {srv.note}
                    </div>

                    <div className="accordion-actions">
                      <button 
                        onClick={() => handleWhatsAppRedirect(srv.title)} 
                        className="btn btn-success"
                        style={{ padding: '8px 18px', fontSize: '0.85rem' }}
                      >
                        WhatsApp ile Bilgi Al
                      </button>
                      
                      <a 
                        href={`mailto:bilgi@aysegulguleryuz.com.tr?subject=${encodeURIComponent(`Hizmet Detayı Bilgi Talebi: ${srv.title}`)}`}
                        className="btn btn-secondary"
                        style={{ padding: '8px 18px', fontSize: '0.85rem', display: 'inline-flex', alignItems: 'center' }}
                      >
                        E-posta Gönder
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* CV Section */}
      <section id="hakkimda" className="section-card">
        <h2>Özgeçmiş & Çalışma Alanları</h2>
        
        <div className="cv-intro-full" style={{ marginBottom: '30px' }}>
          <p style={{ marginBottom: '16px', fontSize: '1.05rem', lineHeight: '1.7' }}>
            Marmara Üniversitesi İngilizce Psikoloji bölümünden mezun olmuş, ardından İstanbul Üniversitesi Çocuk Gelişimi lisans eğitimini tamamlamıştır. 
            Mersin Toros Üniversitesi Psikoloji Tezli Yüksek Lisans programını başarıyla bitirmiştir. 
            Çocuk, ergen ve yetişkin alanlarında özel kliniklerde aktif psikolojik danışmanlık hizmeti sunmaktadır.
          </p>
          <p style={{ marginBottom: '16px', fontSize: '1.05rem', lineHeight: '1.7' }}>
            Uzm. Psikolog Ayşegül Güleryüz; çocuk, ergen ve yetişkinlerin duygusal, davranışsal ve ilişkisel güçlükleri üzerine çalışan; 
            psikolojik danışmanlık sürecini bireyin ihtiyacına göre yapılandıran bir uzmanlık yaklaşımını benimsemektedir.
          </p>
          <p style={{ fontSize: '1.05rem', lineHeight: '1.7' }}>
            Çalışmalarında; danışanın yaşam öyküsünü, gelişimsel dönemini, ilişki örüntülerini ve baş etme biçimlerini bütüncül olarak ele almayı; 
            güvenli bir danışmanlık ilişkisi içerisinde içgörü, duygusal farkındalık ve psikolojik dayanıklılığı desteklemeyi hedeflemektedir.
          </p>
        </div>

        {/* Education Timeline */}
        <h3 style={{ fontSize: '1.3rem', marginBottom: '20px', fontWeight: '700', borderBottom: '2px solid var(--surface-2)', paddingBottom: '8px' }}>
          Eğitim Bilgileri
        </h3>
        <div className="timeline" style={{ display: 'flex', flexDirection: 'column', gap: '20px', borderLeft: '2px solid var(--surface-3)', paddingLeft: '20px', margin: '20px 0 30px 10px' }}>
          {educations.map((edu, idx) => (
            <div key={idx} style={{ position: 'relative', textAlign: 'left' }}>
              <div style={{ position: 'absolute', left: '-27px', top: '6px', width: '12px', height: '12px', borderRadius: '50%', backgroundColor: 'var(--accent)', border: '2px solid var(--surface)' }}></div>
              <h4 style={{ fontSize: '1.1rem', fontWeight: '700', color: 'var(--text)' }}>{edu.univ}</h4>
              <span style={{ fontSize: '0.85rem', color: 'var(--secondary)', fontWeight: '600' }}>{edu.deg}</span>
              <p style={{ fontSize: '0.9rem', color: 'var(--muted)', marginTop: '4px' }}>{edu.desc}</p>
            </div>
          ))}
        </div>

        {/* Areas of Practice */}
        <h3 style={{ fontSize: '1.3rem', marginBottom: '20px', fontWeight: '700', borderBottom: '2px solid var(--surface-2)', paddingBottom: '8px' }}>
          Çalışma Detayları
        </h3>
        <div className="list-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '30px' }}>
          <div className="list-card" style={{ backgroundColor: 'var(--accent-light)', border: '1px solid var(--surface-3)', borderRadius: 'var(--radius-md)', padding: '20px' }}>
            <h4 style={{ fontSize: '1.05rem', fontWeight: '700', color: 'var(--text)', marginBottom: '12px' }}>Danışmanlık Başlıkları</h4>
            <ul style={{ paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '8px', color: 'var(--muted)', fontSize: '0.92rem' }}>
              <li>Bireysel psikolojik danışmanlık (yetişkin)</li>
              <li>Çocuk ve ergen psikolojik danışmanlığı</li>
              <li>Çocuk merkezli oyun danışmanlığı</li>
              <li>Aile danışmanlığı</li>
              <li>Online danışmanlık</li>
            </ul>
          </div>
          
          <div className="list-card" style={{ backgroundColor: 'var(--secondary-light)', border: '1px solid var(--surface-3)', borderRadius: 'var(--radius-md)', padding: '20px' }}>
            <h4 style={{ fontSize: '1.05rem', fontWeight: '700', color: 'var(--text)', marginBottom: '12px' }}>Sıklıkla Çalışılan Konular</h4>
            <ul style={{ paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '8px', color: 'var(--muted)', fontSize: '0.92rem' }}>
              <li>Kaygı, stres ve duygusal zorlanmalar</li>
              <li>Özgüven sorunları ve ilişki güçlükleri</li>
              <li>Gelişimsel dönem sorunları ve uyum problemleri</li>
              <li>Davranışsal güçlükler, sınır koyma ve ebeveynlik süreçleri</li>
              <li>Aile içi iletişim ve ilişki dinamikleri</li>
            </ul>
          </div>
        </div>

        {/* Certificates & Trainings */}
        <h3 style={{ fontSize: '1.3rem', marginBottom: '20px', fontWeight: '700', borderBottom: '2px solid var(--surface-2)', paddingBottom: '8px' }}>
          Sertifikalar ve Terapi Eğitimleri
        </h3>
        <div style={{ background: 'rgba(255,255,255,0.6)', border: '1px solid var(--surface-3)', borderRadius: 'var(--radius-md)', padding: '24px', marginBottom: '30px' }}>
          <ul className="certifications-list" style={{ listStyle: 'none', display: 'grid', gridTemplateColumns: '1fr', gap: '12px' }}>
            {certifications.map((cert, idx) => (
              <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '0.95rem', color: 'var(--muted)' }}>
                <span style={{ color: 'var(--accent)', fontWeight: 'bold', fontSize: '1.1rem', lineHeight: '1' }}>&#10003;</span>
                <span>{cert}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Therapeutic Approach Section */}
        <h3 style={{ fontSize: '1.3rem', marginBottom: '20px', fontWeight: '700', borderBottom: '2px solid var(--surface-2)', paddingBottom: '8px' }}>
          Danışmanlık Yaklaşımı
        </h3>
        <div className="approach-block" style={{ fontStyle: 'italic', borderLeft: '4px solid var(--secondary)', paddingLeft: '18px', color: 'var(--muted)', fontSize: '1rem', lineHeight: '1.7' }}>
          <p style={{ marginBottom: '12px' }}>
            Psikolojik danışmanlık süreci; bireyin yaşam öyküsünü, mevcut zorluklarını, ilişki örüntülerini ve duygusal ihtiyaçlarını anlamaya dayalı bir iş birliği sürecidir. 
            Bu süreçte amaç yalnızca mevcut belirtileri hafifletmek değil; aynı zamanda kişinin kendilik farkındalığını artırmak, daha işlevsel baş etme yolları geliştirmesine destek olmak ve içsel kaynaklarını güçlendirmektir.
          </p>
          <p>
            Çocuklarla yapılan çalışmalarda gelişimsel ihtiyaçlar ve oyun temelli ifade alanı önemsenirken; ergen ve yetişkinlerde bireyin yaşam bağlamı, ilişki dinamikleri, duygusal düzenleme kapasitesi ve kişisel hedefleri birlikte ele alınır. 
            Tüm süreçlerde gizlilik, etik ilkelere bağlılık ve güven ilişkisi temel çerçeveyi oluşturur.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <ContactSection />

      <style>{`
        @media (max-width: 768px) {
          .list-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
