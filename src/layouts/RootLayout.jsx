import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function RootLayout() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Écrits UNE SEULE fois ici, pour toutes les pages */}
      <Navbar />
      <main className="container" style={{ flex: 1, padding: '28px 16px' }}>
        {/* React Router injecte ici la page de l'URL active */}
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}