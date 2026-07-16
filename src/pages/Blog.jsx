import React, { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';

export default function Blog({ onSelectPost, onBackToHome }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);
        const { data, error } = await supabase
          .from('blogs')
          .select('*')
          .order('date', { ascending: false });

        if (error) throw error;
        setPosts(data || []);
      } catch (err) {
        console.error('Bloglar yüklenirken hata:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  const filteredPosts = posts.filter(post => 
    post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    post.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    post.body.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('tr-TR', options);
  };

  return (
    <div className="content-panel fade-in">
      {/* Blog Hero Header */}
      <section className="section-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <h2>Blog & Yazılar</h2>
          <button 
            onClick={onBackToHome}
            className="btn btn-secondary"
            style={{ padding: '8px 16px', fontSize: '0.85rem', borderRadius: '99px' }}
          >
            &larr; Anasayfa
          </button>
        </div>
        <p style={{ fontSize: '1.05rem', lineHeight: '1.7', marginBottom: '24px' }}>
          Çocuk, ergen, yetişkin psikolojisi ve güncel ruh sağlığı konularında bilgilendirici paylaşımlar.
        </p>

        {/* Search Bar */}
        <div className="blog-search-box">
          <input 
            type="text" 
            className="form-control" 
            placeholder="Yazılarda ara..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ width: '100%', padding: '12px 20px', borderRadius: '99px' }}
          />
        </div>
      </section>

      {/* Loading / Error States */}
      {loading ? (
        <div className="section-card" style={{ textAlign: 'center', padding: '40px' }}>
          <div className="spinner"></div>
          <p style={{ marginTop: '16px', color: 'var(--muted)' }}>Yazılar yükleniyor...</p>
        </div>
      ) : error && posts.length === 0 ? (
        <div className="section-card" style={{ textAlign: 'center', padding: '40px', borderColor: 'rgba(206, 142, 115, 0.4)' }}>
          <p style={{ color: 'var(--secondary)', fontWeight: '600' }}>Bağlantı Kurulamadı</p>
          <p style={{ fontSize: '0.9rem', color: 'var(--muted)', marginTop: '8px' }}>
            Supabase bağlantı anahtarları henüz tanımlanmamış olabilir veya veri tabanı tablosu oluşturulmamıştır.
          </p>
        </div>
      ) : (
        /* Blog Cards Grid */
        <div className="blog-grid">
          {filteredPosts.length > 0 ? (
            filteredPosts.map((post, idx) => (
              <article key={idx} className="blog-card" onClick={() => onSelectPost(post.slug)}>
                {post.image ? (
                  <div className="blog-card-image-box">
                    <img src={post.image} alt={post.title} className="blog-card-img" />
                  </div>
                ) : (
                  <div className="blog-card-image-box placeholder">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/>
                    </svg>
                  </div>
                )}
                <div className="blog-card-body">
                  <div className="blog-card-meta">
                    <span className="blog-card-date">{formatDate(post.date)}</span>
                  </div>
                  <h3 className="blog-card-title">{post.title}</h3>
                  <p className="blog-card-desc">{post.description}</p>
                  <span className="blog-card-more">Devamını Oku &rarr;</span>
                </div>
              </article>
            ))
          ) : (
            <div className="section-card" style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '40px' }}>
              <p style={{ margin: 0, fontStyle: 'italic' }}>Aradığınız kriterlere uygun yazı bulunamadı.</p>
            </div>
          )}
        </div>
      )}

      <style>{`
        .blog-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 24px;
        }

        .blog-card {
          background: var(--surface);
          border: 1px solid var(--surface-3);
          border-radius: var(--radius-md);
          overflow: hidden;
          cursor: pointer;
          transition: var(--transition);
          display: flex;
          flex-direction: column;
          box-shadow: var(--shadow-sm);
        }

        .blog-card:hover {
          transform: translateY(-4px);
          border-color: var(--accent);
          box-shadow: var(--shadow-md);
        }

        .blog-card-image-box {
          width: 100%;
          height: 180px;
          overflow: hidden;
          background-color: var(--surface-2);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .blog-card-image-box.placeholder {
          color: var(--muted-light);
        }

        .blog-card-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: var(--transition);
        }

        .blog-card:hover .blog-card-img {
          transform: scale(1.05);
        }

        .blog-card-body {
          padding: 24px;
          display: flex;
          flex-direction: column;
          flex-grow: 1;
          text-align: left;
        }

        .blog-card-meta {
          font-size: 0.8rem;
          color: var(--muted-light);
          font-weight: 500;
          margin-bottom: 8px;
        }

        .blog-card-title {
          font-family: var(--font-sans);
          font-size: 1.2rem;
          font-weight: 600;
          line-height: 1.4;
          margin-bottom: 12px;
          color: var(--text);
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .blog-card-desc {
          font-size: 0.92rem;
          color: var(--muted);
          line-height: 1.5;
          margin-bottom: 20px;
          flex-grow: 1;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .blog-card-more {
          font-size: 0.88rem;
          font-weight: 600;
          color: var(--accent);
          transition: var(--transition);
          display: inline-block;
          margin-top: auto;
        }

        .blog-card:hover .blog-card-more {
          color: var(--accent-hover);
          transform: translateX(4px);
        }

        /* Spinner */
        .spinner {
          width: 40px;
          height: 40px;
          border: 4px solid var(--surface-2);
          border-top: 4px solid var(--accent);
          border-radius: 50%;
          animation: spin 1s linear infinite;
          margin: 0 auto;
        }

        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
