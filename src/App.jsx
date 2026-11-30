import React from 'react';
import { Routes, Route } from 'react-router-dom';
import RootLayout from './layouts/RootLayout';
import Accueil from './pages/Accueil';
import ArticleList from './pages/ArticleList';
import ArticleDetail from './pages/ArticleDetail';
import ArticleCreate from './pages/ArticleCreate';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <Routes>
      {/* Route parente : affiche le layout (Navbar + Outlet + Footer) */}
      <Route path="/" element={<RootLayout />}>
        <Route index element={<Accueil />} />                       {/* "/"            */}
        <Route path="articles" element={<ArticleList />} />         {/* "/articles"    */}
        <Route path="articles/:id" element={<ArticleDetail />} />   {/* "/articles/2"  */}
        <Route path="nouveau" element={<ArticleCreate />} />        {/* "/nouveau"     */}
        <Route path="*" element={<NotFound />} />                   {/* tout le reste → 404 */}
      </Route>
    </Routes>
  );
}