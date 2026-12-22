import React, { useEffect } from 'react';
import { NavLink, Route, Routes, useLocation } from 'react-router-dom';
import { ThemeToggle } from './components.jsx';
import About from './pages/About.jsx';
import Research from './pages/Research.jsx';
import Background from './pages/Background.jsx';
import Skills from './pages/Skills.jsx';
import Contact from './pages/Contact.jsx';

const nav = [
  { to: '/', label: 'about', end: true },
  { to: '/research', label: 'research' },
  { to: '/background', label: 'background' },
  { to: '/skills', label: 'skills' },
  { to: '/contact', label: 'contact' },
];

const paths = { '/': 'about', '/research': 'research', '/background': 'background', '/skills': 'skills', '/contact': 'contact' };

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

export default function App() {
  const { pathname } = useLocation();
  const cwd = paths[pathname] || 'about';
  return (
    <div className="window">
      <ScrollToTop />
      <header>
        <div className="titlebar">
          <span className="dot red" /><span className="dot amber" /><span className="dot green" />
          <span className="path">abhay@iitd: ~/{cwd}</span>
          <ThemeToggle />
        </div>
        <nav aria-label="Sections">
          {nav.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end}
              className={({ isActive }) => (isActive ? 'active' : '')}>
              {item.label}
            </NavLink>
          ))}
        </nav>
      </header>

      <main key={pathname} className="fade-in">
        <Routes>
          <Route path="/" element={<About />} />
          <Route path="/research" element={<Research />} />
          <Route path="/background" element={<Background />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<About />} />
        </Routes>
      </main>

      <footer>
        <span>© 2026 Abhay Kabdwal · IIT Delhi · Last updated December 2026</span>
        <span>pdflatex: 0 errors, 0 warnings</span>
      </footer>
    </div>
  );
}
