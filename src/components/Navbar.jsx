import React from 'react';
import { NavLink } from 'react-router-dom';

// Fonction réutilisée par les 3 liens : ajoute "active" si c'est la page courante
const linkClass = ({ isActive }) => (isActive ? 'nav-link active' : 'nav-link');

export default function Navbar() {
  return (
    <header style={{ backgroundColor: '#1e3a8a', color: 'white', padding: '14px 20px' }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>Polytech Portal -- MERN S7</h1>
          <p style={{ fontSize: '0.8rem', color: '#93c5fd' }}>React Router SPA & Communication Axios</p>
        </div>

        <nav style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {/* "end" : Accueil n'est actif que sur "/" exactement */}
          <NavLink to="/" end className={linkClass}>Accueil</NavLink>
          <NavLink to="/articles" className={linkClass}>Articles (API)</NavLink>
          <NavLink to="/nouveau" className={linkClass}>+ Publier</NavLink>
        </nav>
      </div>
    </header>
  );
}