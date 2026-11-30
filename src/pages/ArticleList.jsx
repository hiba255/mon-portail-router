import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

export default function ArticleList() {
  // 1. Les 3 états (articles toujours initialisé à [])
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // DÉFI 2 : catégorie choisie (état local)
  const [categorieActive, setCategorieActive] = useState('Tous');
  const categories = ['Tous', 'Architecture', 'Front-End', 'Back-End'];

  // 2. Requête GET au montage ([] = une seule fois)
  useEffect(() => {
    async function fetchArticles() {
      try {
        setLoading(true);
        const res = await api.get('/articles');
        setArticles(res.data); // le JSON reçu est dans res.data
      } catch (err) {
        setError('Impossible de contacter le serveur Express (port 5000).');
      } finally {
        setLoading(false); // dans tous les cas, on arrête le chargement
      }
    }
    fetchArticles();
  }, []);

  // 3. Affichages conditionnels AVANT la liste
  if (loading) return <p>Chargement des articles depuis Express...</p>;
  if (error) return <div style={{ color: 'red' }}>Erreur : {error}</div>;

  // DÉFI 2 : on garde tout si "Tous", sinon seulement la catégorie choisie
  const articlesFiltres =
    categorieActive === 'Tous'
      ? articles
      : articles.filter((a) => a.categorie === categorieActive);

  // 4. Affichage normal
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2 style={{ fontSize: '1.7rem', fontWeight: 'bold' }}>Catalogue des Articles ({articlesFiltres.length})</h2>
        <Link to="/nouveau" className="btn-primary">+ Nouvel Article</Link>
      </div>

      {/* DÉFI 2 : boutons de filtre */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategorieActive(cat)}
            style={{
              padding: '6px 14px',
              borderRadius: '20px',
              border: '1px solid #2563eb',
              cursor: 'pointer',
              background: categorieActive === cat ? '#2563eb' : 'white',
              color: categorieActive === cat ? 'white' : '#2563eb',
              fontWeight: '600',
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="card-grid">
        {articlesFiltres.map((article) => (
          <div key={article.id} className="card">
            <div>
              <span className="badge">{article.categorie}</span>
              <h3 style={{ fontSize: '1.2rem', margin: '10px 0 6px' }}>{article.titre}</h3>
              <p style={{ fontSize: '0.85rem', color: '#64748b' }}>Auteur : {article.auteur}</p>
              <p style={{ marginTop: '10px', color: '#334155' }}>{article.contenu}</p>
            </div>
            <div style={{ marginTop: '16px', paddingTop: '12px', borderTop: '1px solid #f1f5f9' }}>
              {/* Lien dynamique vers /articles/:id */}
              <Link to={`/articles/${article.id}`} style={{ color: '#2563eb', fontWeight: '600', textDecoration: 'none' }}>
                Lire le detail &rarr;
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}