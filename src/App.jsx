import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import { Prompt, ThemeToggle } from './components.jsx';
import About from './pages/About.jsx';
import Research from './pages/Research.jsx';
import Background from './pages/Background.jsx';
import Skills from './pages/Skills.jsx';
import Contact from './pages/Contact.jsx';
import NotFound from './pages/NotFound.jsx';

const nav = [
  { to: '/', label: 'about', end: true },
  { to: '/research', label: 'research' },
  { to: '/background', label: 'background' },
  { to: '/skills', label: 'skills' },
  { to: '/contact', label: 'contact' },
];

// The `cd` line that ends each page: walks the pages in order, then back home.
const nextPage = {
  '/': { to: '/research', label: 'cd research/' },
  '/research': { to: '/background', label: 'cd background/' },
  '/background': { to: '/skills', label: 'cd skills/' },
  '/skills': { to: '/contact', label: 'cd contact/' },
  '/contact': { to: '/', label: 'cd ~' },
};

const paths = { '/': 'about', '/research': 'research', '/background': 'background', '/skills': 'skills', '/contact': 'contact' };
const titles = {
  '/': 'About',
  '/research': 'Research & Publications',
  '/background': 'Education, Projects & Honors',
  '/skills': 'Skills',
  '/contact': 'Contact',
};

export default function App() {
  const { pathname } = useLocation();
  const cwd = paths[pathname] || '404';
  const next = nextPage[pathname];
  const mainRef = useRef(null);
  const navRef = useRef(null);
  const didMount = useRef(false);
  const [announce, setAnnounce] = useState('');

  useEffect(() => {
    window.scrollTo(0, 0);
    setAnnounce(`${titles[pathname] || 'Page not found'} — loaded`);
    // Move focus to the content region on navigation (skip the first load).
    // preventScroll keeps our scrollTo(0, 0) from being overridden, which would
    // otherwise tuck the page heading under the sticky header.
    if (didMount.current && mainRef.current) {
      mainRef.current.focus({ preventScroll: true });
    }
    didMount.current = true;
    // On very narrow screens the window list scrolls; keep the current page visible.
    const active = navRef.current?.querySelector('.active');
    if (active) navRef.current.scrollLeft = active.offsetLeft - 24;
  }, [pathname]);

  return (
    <div className="window">
      <a className="skip-link" href="#main">Skip to content</a>
      <header>
        <div className="titlebar">
          <span className="path">abhay@iitd: ~/{cwd}</span>
          <ThemeToggle />
        </div>
        <nav ref={navRef} aria-label="Sections">
          {nav.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end}
              className={({ isActive }) => (isActive ? 'active' : '')}>
              {item.label}
            </NavLink>
          ))}
        </nav>
      </header>

      <main id="main" ref={mainRef} tabIndex={-1} key={pathname}
        aria-label={titles[pathname] || 'Page not found'}>
        <Routes>
          <Route path="/" element={<About />} />
          <Route path="/research" element={<Research />} />
          <Route path="/background" element={<Background />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>

        {next && (
          <nav className="pane next-page" aria-label="Next page">
            <Prompt><Link className="button ghost" to={next.to}>{next.label} →</Link></Prompt>
          </nav>
        )}
      </main>

      <footer>
        <span>© 2026 Abhay Kabdwal · IIT Delhi · Last updated December 2026</span>
        <span>pdflatex: 0 errors, 0 warnings</span>
      </footer>

      <div className="sr-only" role="status" aria-live="polite">{announce}</div>
    </div>
  );
}
