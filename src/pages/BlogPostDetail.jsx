import React, { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';

// Simple, lightweight, zero-dependency Markdown parser
const parseMarkdown = (markdownText) => {
  if (!markdownText) return '';
  
  // Split into blocks by double newlines
  const blocks = markdownText.split(/\n\s*\n/);
  
  return blocks.map((block, idx) => {
    const trimmed = block.trim();
    if (!trimmed) return null;
    
    // Check for Headings
    if (trimmed.startsWith('### ')) {
      return <h4 key={idx} className="blog-detail-h4">{renderInline(trimmed.substring(4))}</h4>;
    }
    if (trimmed.startsWith('## ')) {
      return <h3 key={idx} className="blog-detail-h3">{renderInline(trimmed.substring(3))}</h3>;
    }
    if (trimmed.startsWith('# ')) {
      return <h2 key={idx} className="blog-detail-h2">{renderInline(trimmed.substring(2))}</h2>;
    }
    
    // Check for Unordered Lists
    if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
      const items = trimmed.split(/\n\s*[-*]\s+/).map(item => item.replace(/^[-*]\s+/, ''));
      return (
        <ul key={idx} className="blog-detail-ul">
          {items.map((item, itemIdx) => (
            <li key={itemIdx}>{renderInline(item)}</li>
          ))}
        </ul>
      );
    }
    
    // Default Paragraph
    return <p key={idx} className="blog-detail-p">{renderInline(trimmed)}</p>;
  });
};

const renderInline = (text) => {
  const boldParts = text.split('**');
  return boldParts.map((part, index) => {
    if (index % 2 === 1) {
      return <strong key={index}>{part}</strong>;
    }
    
    const italicParts = part.split('*');
    return italicParts.map((itPart, itIndex) => {
      if (itIndex % 2 === 1) {
        return <em key={itIndex}>{itPart}</em>;
      }
      return itPart;
    });
  });
};

export default function BlogPostDetail({ postSlug, onBackToList }) {
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        setLoading(true);
        const { data, error } = await supabase
          .from('blogs')
          .select('*')
          .eq('slug', postSlug)
          .single();

        if (error) throw error;
        setPost(data);
      } catch (err) {
        console.error('Yazı yüklenirken hata:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (postSlug) {
      fetchPost();
    }
  }, [postSlug]);

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('tr-TR', options);
  };

  const calculateReadingTime = (text) => {
    if (!text) return 1;
    const words = text.trim().split(/\s+/).length;
    const minutes = Math.ceil(words / 200);
    return minutes;
  };

  return (
    <div className="content-panel fade-in">
      {loading ? (
        <div className="section-card" style={{ textAlign: 'center', padding: '40px' }}>
          <div className="spinner"></div>
          <p style={{ marginTop: '16px', color: 'var(--muted)' }}>Yazı detayları yükleniyor...</p>
        </div>
      ) : error || !post ? (
        <div className="section-card" style={{ textAlign: 'center', padding: '40px' }}>
          <p>Yazı bulunamadı veya yüklenirken bir sorun oluştu.</p>
          <button onClick={onBackToList} className="btn btn-primary" style={{ marginTop: '16px' }}>
            Yazılara Geri Dön
          </button>
        </div>
      ) : (
        <article className="section-card blog-post-article">
          {/* Back Action */}
          <div className="blog-detail-actions">
            <button onClick={onBackToList} className="btn btn-secondary btn-back">
              &larr; Yazılara Dön
            </button>
          </div>

          {/* Post Title */}
          <h1 className="blog-detail-title">{post.title}</h1>
          
          {/* Meta Info */}
          <div className="blog-detail-meta">
            <span className="meta-item date">{formatDate(post.date)}</span>
            <span className="meta-divider">•</span>
            <span className="meta-item read-time">{calculateReadingTime(post.body)} dk okuma süresi</span>
          </div>

          {/* Kapak Görseli */}
          {post.image && (
            <div className="blog-detail-image-box">
              <img src={post.image} alt={post.title} className="blog-detail-img" />
            </div>
          )}

          {/* Post Description */}
          <div className="blog-detail-lead-box">
            <p className="blog-detail-lead-text">{post.description}</p>
          </div>

          <div className="blog-detail-divider"></div>

          {/* Rendered Body */}
          <div className="blog-detail-body">
            {parseMarkdown(post.body)}
          </div>
        </article>
      )}

      <style>{`
        .blog-post-article {
          padding: 48px;
        }

        .blog-detail-actions {
          margin-bottom: 24px;
        }

        .btn-back {
          padding: 8px 18px;
          font-size: 0.85rem;
          border-radius: 99px;
        }

        .blog-detail-title {
          font-size: 2.2rem;
          font-family: var(--font-serif);
          color: var(--text);
          line-height: 1.25;
          margin-bottom: 16px;
        }

        .blog-detail-meta {
          display: flex;
          align-items: center;
          gap: 8px;
          color: var(--muted-light);
          font-size: 0.88rem;
          font-weight: 500;
          margin-bottom: 32px;
        }

        .blog-detail-image-box {
          width: 100%;
          max-height: 400px;
          overflow: hidden;
          border-radius: var(--radius-md);
          margin-bottom: 32px;
          border: 1px solid var(--surface-3);
          box-shadow: var(--shadow-sm);
        }

        .blog-detail-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .blog-detail-lead-box {
          border-left: 4px solid var(--accent);
          padding-left: 20px;
          margin-bottom: 32px;
        }

        .blog-detail-lead-text {
          font-size: 1.15rem;
          line-height: 1.7;
          color: var(--muted);
          font-style: italic;
        }

        .blog-detail-divider {
          height: 1px;
          background-color: var(--surface-3);
          margin: 32px 0;
        }

        /* Post Body Elements */
        .blog-detail-body {
          font-size: 1.05rem;
          line-height: 1.8;
          color: var(--text);
        }

        .blog-detail-p {
          margin-bottom: 24px;
          color: var(--text);
          text-align: justify;
        }

        .blog-detail-h2 {
          font-size: 1.6rem;
          margin: 40px 0 16px;
          color: var(--text);
        }

        .blog-detail-h3 {
          font-size: 1.4rem;
          margin: 32px 0 16px;
          color: var(--text);
        }

        .blog-detail-h4 {
          font-size: 1.2rem;
          margin: 24px 0 12px;
          color: var(--text);
        }

        .blog-detail-ul {
          margin-bottom: 24px;
          padding-left: 24px;
        }

        .blog-detail-ul li {
          margin-bottom: 8px;
          list-style-type: square;
          color: var(--text);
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

        @media (max-width: 768px) {
          .blog-post-article {
            padding: 24px 20px;
          }
          
          .blog-detail-title {
            font-size: 1.6rem;
          }
          
          .blog-detail-lead-text {
            font-size: 1.05rem;
          }
        }
      `}</style>
    </div>
  );
}
