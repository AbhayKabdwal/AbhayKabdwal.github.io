import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Prompt, Seo } from '../components.jsx';

export default function NotFound() {
  const { pathname } = useLocation();
  return (
    <div className="page">
      <Seo
        title="404 — Not Found · Abhay Kabdwal"
        description="The page you were looking for does not exist."
        path={pathname}
        noindex
      />
      <header className="pane page-head">
        <Prompt>cat {pathname}</Prompt>
        <h2 className="page-title"><span className="sec-num">§ 404</span>Page not found</h2>
      </header>

      <div className="pane contact-pane">
        <pre className="bib">{`cat: ${pathname}: No such file or directory`}{`\n`}{`exit status 1`}</pre>

        <p className="lead">That path doesn’t exist. Try one of these instead:</p>

        <div className="contact-links">
          <Link to="/">cd ~</Link>
          <Link to="/research">research</Link>
          <Link to="/background">background</Link>
          <Link to="/skills">skills</Link>
          <Link to="/contact">contact</Link>
        </div>
      </div>
    </div>
  );
}
