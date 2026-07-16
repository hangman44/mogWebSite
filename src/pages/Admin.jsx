import React, { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';

export default function Admin({ onBackToHome }) {
  const [session, setSession] = useState(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Blog Management States
  const [blogs, setBlogs] = useState([]);
  const [activeTab, setActiveTab] = useState('list'); // 'list', 'edit'
  const [currentPost, setCurrentPost] = useState({
    id: null,
    title: '',
    slug: '',
    description: '',
    body: '',
    image: '',
    date: ''
  });
  
  // Image Uploading States
  const [uploadingImage, setUploadingImage] = useState(false);

  useEffect(() => {
    // Get current session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (session) {
      fetchBlogs();
    }
  }, [session]);

  const fetchBlogs = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('blogs')
        .select('*')
        .order('date', { ascending: false });

      if (error) throw error;
      setBlogs(data || []);
    } catch (err) {
      console.error('Hata:', err.message);
      setError('Yazılar yüklenemedi: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  // Login handler
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError(null);
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
    } catch (err) {
      setError('Giriş başarısız: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  // Logout handler
  const handleLogout = async () => {
    await supabase.auth.signOut();
    setSession(null);
  };

  // Helper to slugify Turkish text
  const slugify = (text) => {
    const trMap = {
      'ç': 'c', 'Ç': 'c', 'ğ': 'g', 'Ğ': 'g', 'ı': 'i', 'I': 'i', 'İ': 'i',
      'ö': 'o', 'Ö': 'o', 'ş': 's', 'Ş': 's', 'ü': 'u', 'Ü': 'u', ' ': '-'
    };
    return text.toString().toLowerCase().trim()
      .replace(/[çÇğĞıIİöÖşŞüÜ ]/g, match => trMap[match])
      .replace(/[^\w\-]+/g, '') // remove non-word chars
      .replace(/\-\-+/g, '-') // replace multiple '-' with single '-'
      .replace(/^-+/, '') // trim '-' from start
      .replace(/-+$/, ''); // trim '-' from end
  };

  const handleTitleChange = (e) => {
    const val = e.target.value;
    setCurrentPost(prev => ({
      ...prev,
      title: val,
      slug: prev.id ? prev.slug : slugify(val) // only auto-generate slug for new posts
    }));
  };

  // Image upload handler
  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    try {
      setUploadingImage(true);
      setError(null);
      
      const fileExt = file.name.split('.').pop();
      const fileName = `${Date.now()}.${fileExt}`;
      const filePath = `public/${fileName}`;

      // Upload file to Supabase Storage bucket 'blog-images'
      const { error: uploadError } = await supabase.storage
        .from('blog-images')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      // Get public URL
      const { data: { publicUrl } } = supabase.storage
        .from('blog-images')
        .getPublicUrl(filePath);

      setCurrentPost(prev => ({ ...prev, image: publicUrl }));
    } catch (err) {
      console.error('Resim yükleme hatası:', err);
      setError('Resim yüklenemedi: ' + err.message + '. (Öncelikle Supabase panelinde "blog-images" adında "public" bir Storage Bucket oluşturduğunuzdan emin olun.)');
    } finally {
      setUploadingImage(false);
    }
  };

  const handleSavePost = async (e) => {
    e.preventDefault();
    if (!currentPost.title || !currentPost.body || !currentPost.slug) {
      setError('Başlık, içerik ve slug alanları zorunludur.');
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const postData = {
        title: currentPost.title,
        slug: currentPost.slug,
        description: currentPost.description,
        body: currentPost.body,
        image: currentPost.image,
        date: currentPost.date || new Date().toISOString()
      };

      if (currentPost.id) {
        // Update existing
        const { error } = await supabase
          .from('blogs')
          .update(postData)
          .eq('id', currentPost.id);
        if (error) throw error;
      } else {
        // Insert new
        const { error } = await supabase
          .from('blogs')
          .insert([postData]);
        if (error) throw error;
      }

      // Reset and refresh
      setActiveTab('list');
      fetchBlogs();
    } catch (err) {
      setError('Yazı kaydedilemedi: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleEditClick = (post) => {
    setCurrentPost(post);
    setActiveTab('edit');
  };

  const handleCreateClick = () => {
    setCurrentPost({
      id: null,
      title: '',
      slug: '',
      description: '',
      body: '',
      image: '',
      date: new Date().toISOString()
    });
    setActiveTab('edit');
  };

  const handleDeleteClick = async (id) => {
    if (!window.confirm('Bu blog yazısını silmek istediğinize emin misiniz?')) return;

    try {
      setLoading(true);
      const { error } = await supabase
        .from('blogs')
        .delete()
        .eq('id', id);
      if (error) throw error;
      fetchBlogs();
    } catch (err) {
      setError('Yazı silinemedi: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  // LOGIN SCREEN RENDER
  if (!session) {
    return (
      <div className="content-panel fade-in" style={{ maxWidth: '480px', margin: '60px auto' }}>
        <div className="section-card" style={{ padding: '40px 30px' }}>
          <div style={{ textAlign: 'center', marginBottom: '24px' }}>
            <h2 style={{ fontSize: '1.6rem', marginBottom: '8px' }}>Yönetim Girişi</h2>
            <p style={{ fontSize: '0.9rem', color: 'var(--muted)' }}>Yazı paneline erişmek için e-posta ve şifrenizi girin.</p>
          </div>

          {error && (
            <div className="alert-box error" style={{ padding: '12px', borderRadius: '8px', fontSize: '0.88rem', marginBottom: '20px', backgroundColor: '#fcf2f0', color: 'var(--secondary)', border: '1px solid rgba(206,142,115,0.3)' }}>
              {error}
            </div>
          )}

          <form onSubmit={handleLogin}>
            <div className="form-group" style={{ marginBottom: '16px' }}>
              <label className="form-label">E-posta Adresi</label>
              <input 
                type="email" 
                className="form-control" 
                required 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ornek@alanadi.com"
              />
            </div>
            
            <div className="form-group" style={{ marginBottom: '24px' }}>
              <label className="form-label">Şifre</label>
              <input 
                type="password" 
                className="form-control" 
                required 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••"
              />
            </div>

            <button type="submit" disabled={loading} className="btn btn-primary" style={{ width: '100%', padding: '12px' }}>
              {loading ? 'Giriş Yapılıyor...' : 'Giriş Yap'}
            </button>
          </form>

          <button 
            onClick={onBackToHome}
            className="btn btn-secondary"
            style={{ width: '100%', marginTop: '12px', padding: '10px', fontSize: '0.88rem' }}
          >
            Siteye Geri Dön
          </button>
        </div>
      </div>
    );
  }

  // LOGGED IN DASHBOARD RENDER
  return (
    <div className="content-panel fade-in">
      <section className="section-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
          <div>
            <h2 style={{ marginBottom: '4px' }}>Blog Yönetim Paneli</h2>
            <p style={{ fontSize: '0.9rem', color: 'var(--muted)', margin: 0 }}>Giriş Yapılan Kullanıcı: {session.user.email}</p>
          </div>
          <div style={{ display: 'flex', gap: '10px' }}>
            <button onClick={onBackToHome} className="btn btn-secondary" style={{ padding: '8px 16px', fontSize: '0.85rem' }}>
              Siteyi Gör
            </button>
            <button onClick={handleLogout} className="btn btn-secondary" style={{ padding: '8px 16px', fontSize: '0.85rem', color: 'var(--secondary)', borderColor: 'var(--secondary)' }}>
              Çıkış Yap
            </button>
          </div>
        </div>
      </section>

      {error && (
        <div className="section-card" style={{ padding: '16px 20px', borderColor: 'var(--secondary)', backgroundColor: '#fcf2f3' }}>
          <p style={{ margin: 0, color: 'var(--secondary-hover)', fontSize: '0.92rem', fontWeight: '500' }}>{error}</p>
        </div>
      )}

      {/* DASHBOARD: LIST VIEW */}
      {activeTab === 'list' && (
        <div className="section-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
            <h3 style={{ fontSize: '1.25rem' }}>Blog Yazıları ({blogs.length})</h3>
            <button onClick={handleCreateClick} className="btn btn-primary" style={{ padding: '8px 18px', fontSize: '0.88rem' }}>
              + Yeni Yazı Ekle
            </button>
          </div>

          {loading ? (
            <div style={{ textAlign: 'center', padding: '20px' }}>
              <div className="spinner"></div>
            </div>
          ) : blogs.length > 0 ? (
            <div className="admin-table-wrapper">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Başlık</th>
                    <th>Tarih</th>
                    <th>Slug</th>
                    <th style={{ textAlign: 'right' }}>İşlemler</th>
                  </tr>
                </thead>
                <tbody>
                  {blogs.map((post) => (
                    <tr key={post.id}>
                      <td style={{ fontWeight: '500' }}>{post.title}</td>
                      <td style={{ fontSize: '0.85rem', color: 'var(--muted)' }}>
                        {new Date(post.date).toLocaleDateString('tr-TR')}
                      </td>
                      <td style={{ fontFamily: 'monospace', fontSize: '0.85rem' }}>{post.slug}</td>
                      <td style={{ textAlign: 'right' }}>
                        <div style={{ display: 'inline-flex', gap: '8px' }}>
                          <button onClick={() => handleEditClick(post)} className="btn-action edit">
                            Düzenle
                          </button>
                          <button onClick={() => handleDeleteClick(post.id)} className="btn-action delete">
                            Sil
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p style={{ textAlign: 'center', fontStyle: 'italic', color: 'var(--muted-light)', margin: '40px 0' }}>
              Henüz eklenmiş bir blog yazısı bulunmamaktadır.
            </p>
          )}
        </div>
      )}

      {/* DASHBOARD: EDITOR VIEW */}
      {activeTab === 'edit' && (
        <form onSubmit={handleSavePost} className="section-card">
          <h3 style={{ fontSize: '1.25rem', marginBottom: '24px' }}>
            {currentPost.id ? 'Yazıyı Düzenle' : 'Yeni Blog Yazısı Ekle'}
          </h3>

          <div className="form-group">
            <label className="form-label">Başlık *</label>
            <input 
              type="text" 
              className="form-control" 
              required 
              value={currentPost.title || ''} 
              onChange={handleTitleChange} 
              placeholder="Yazının başlığı"
            />
          </div>

          <div className="form-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
            <div className="form-group" style={{ margin: 0 }}>
              <label className="form-label">Slug (URL Kısmı) *</label>
              <input 
                type="text" 
                className="form-control" 
                required 
                value={currentPost.slug || ''} 
                onChange={(e) => setCurrentPost(prev => ({ ...prev, slug: slugify(e.target.value) }))} 
                placeholder="ornek-yazi-url"
              />
            </div>
            
            <div className="form-group" style={{ margin: 0 }}>
              <label className="form-label">Tarih</label>
              <input 
                type="datetime-local" 
                className="form-control" 
                value={currentPost.date ? new Date(currentPost.date).toISOString().slice(0, 16) : ''} 
                onChange={(e) => setCurrentPost(prev => ({ ...prev, date: new Date(e.target.value).toISOString() }))} 
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Kapak Görseli</label>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <input 
                type="text" 
                className="form-control" 
                value={currentPost.image || ''} 
                onChange={(e) => setCurrentPost(prev => ({ ...prev, image: e.target.value }))} 
                placeholder="https://gorsel-linki.com/resim.jpg veya dosya yükleyin"
                style={{ flexGrow: 1 }}
              />
              <div style={{ position: 'relative', overflow: 'hidden', display: 'inline-block' }}>
                <button type="button" className="btn btn-secondary" style={{ padding: '12px 18px', fontSize: '0.9rem', whiteSpace: 'nowrap' }} disabled={uploadingImage}>
                  {uploadingImage ? 'Yükleniyor...' : 'Görsel Yükle'}
                </button>
                <input 
                  type="file" 
                  accept="image/*" 
                  onChange={handleImageUpload} 
                  style={{ position: 'absolute', top: 0, left: 0, opacity: 0, width: '100%', height: '100%', cursor: 'pointer' }}
                />
              </div>
            </div>
            {currentPost.image && (
              <div style={{ marginTop: '12px', maxWidth: '200px', borderRadius: '8px', overflow: 'hidden', border: '1px solid var(--surface-3)' }}>
                <img src={currentPost.image} alt="Önizleme" style={{ width: '100%', display: 'block' }} />
              </div>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">Kısa Özet (Açıklama)</label>
            <textarea 
              className="form-control" 
              rows="3" 
              value={currentPost.description || ''} 
              onChange={(e) => setCurrentPost(prev => ({ ...prev, description: e.target.value }))} 
              placeholder="Blog listesinde görünecek kısa açıklama metni"
            ></textarea>
          </div>

          <div className="form-group">
            <label className="form-label">İçerik (Markdown Destekler) *</label>
            <textarea 
              className="form-control" 
              rows="12" 
              required
              value={currentPost.body || ''} 
              onChange={(e) => setCurrentPost(prev => ({ ...prev, body: e.target.value }))} 
              placeholder="### Alt Başlık&#10;Yazı paragrafları buraya gelecek.&#10;&#10;- Liste öğesi 1&#10;- Liste öğesi 2&#10;&#10;Kalın yazmak için **kalın yazı** şeklinde kullanabilirsiniz."
              style={{ fontFamily: 'monospace', fontSize: '0.92rem', lineHeight: '1.5' }}
            ></textarea>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', borderTop: '1px solid var(--surface-3)', paddingTop: '20px', marginTop: '24px' }}>
            <button type="button" onClick={() => setActiveTab('list')} className="btn btn-secondary" style={{ padding: '10px 24px' }}>
              İptal
            </button>
            <button type="submit" disabled={loading} className="btn btn-primary" style={{ padding: '10px 24px' }}>
              {loading ? 'Kaydediliyor...' : 'Yazıyı Yayınla'}
            </button>
          </div>
        </form>
      )}

      <style>{`
        .admin-table-wrapper {
          overflow-x: auto;
        }

        .admin-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
        }

        .admin-table th, .admin-table td {
          padding: 14px;
          border-bottom: 1px solid var(--surface-2);
        }

        .admin-table th {
          font-weight: 600;
          color: var(--muted);
          background-color: var(--accent-light);
        }

        .btn-action {
          padding: 6px 12px;
          border-radius: 6px;
          font-size: 0.82rem;
          font-weight: 600;
          cursor: pointer;
          border: 1px solid transparent;
          transition: var(--transition);
        }

        .btn-action.edit {
          background-color: var(--accent-light);
          color: var(--accent);
          border-color: rgba(181, 195, 169, 0.4);
        }

        .btn-action.edit:hover {
          background-color: var(--accent);
          color: var(--surface);
        }

        .btn-action.delete {
          background-color: #fcf2f0;
          color: var(--secondary);
          border-color: rgba(206, 142, 115, 0.4);
        }

        .btn-action.delete:hover {
          background-color: var(--secondary);
          color: var(--surface);
        }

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
