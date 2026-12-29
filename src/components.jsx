import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const EMAIL = 'abhaykabdwal.work@gmail.com';
const SITE = 'https://abhaykabdwal.github.io';

function upsertMeta(attr, key, value) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) { el = document.createElement('meta'); el.setAttribute(attr, key); document.head.appendChild(el); }
  el.setAttribute('content', value);
}

// Per-page document title, description, canonical and social tags.
export function Seo({ title, description, path = '/', noindex = false }) {
  useEffect(() => {
    const url = SITE + path;
    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', url);
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    let link = document.head.querySelector('link[rel="canonical"]');
    if (!link) { link = document.createElement('link'); link.setAttribute('rel', 'canonical'); document.head.appendChild(link); }
    link.setAttribute('href', url);

    const robots = document.head.querySelector('meta[name="robots"]');
    if (noindex) {
      upsertMeta('name', 'robots', 'noindex');
    } else if (robots) {
      robots.remove();
    }
  }, [title, description, path, noindex]);
  return null;
}

export function Prompt({ children }) {
  return <p className="prompt"><b>abhay@iitd</b>:~$ <span>{children}</span></p>;
}

const THEME_COLOR = { dark: '#6ea0ee', light: '#234796' };

// Single place that changes the theme, so the toggle, the `theme` command and
// the browser chrome colour never disagree.
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  upsertMeta('name', 'theme-color', THEME_COLOR[theme]);
  try { localStorage.setItem('theme', theme); } catch (e) { /* noop */ }
  window.dispatchEvent(new CustomEvent('themechange', { detail: theme }));
}

export function ThemeToggle() {
  const [theme, setTheme] = useState(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.getAttribute('data-theme') || 'dark';
    }
    return 'dark';
  });
  useEffect(() => {
    const onChange = (event) => setTheme(event.detail);
    window.addEventListener('themechange', onChange);
    applyTheme(theme);
    return () => window.removeEventListener('themechange', onChange);
  }, []);
  const next = theme === 'dark' ? 'light' : 'dark';
  return (
    <button type="button" className="theme-toggle" onClick={() => applyTheme(next)}
      aria-label={`Switch to ${next} mode`} title={`Switch to ${next} mode`}>
      <span className="theme-glyph" aria-hidden="true">{theme === 'dark' ? '☾' : '☀'}</span>
      <span className="theme-text">{next}</span>
    </button>
  );
}

export function PageHeader({ command, number, title, lead }) {
  return (
    <header className="pane page-head">
      <Prompt>{command}</Prompt>
      <h2 className="page-title">{number && <span className="sec-num">§ {number}</span>}{title}</h2>
      {lead && <p className="lead">{lead}</p>}
    </header>
  );
}

export function Entry({ date, title, meta, children }) {
  return (
    <article className="entry">
      <div className="entry-date">{date}</div>
      <div className="entry-body">
        <h3>{title}</h3>
        {meta && <div className="entry-meta">{meta}</div>}
        {children && <div className="entry-description">{children}</div>}
      </div>
    </article>
  );
}

export function EmailLink({ className = '', label = EMAIL }) {
  const [copied, setCopied] = useState(false);
  function copy(event) {
    event.preventDefault();
    const done = () => { setCopied(true); setTimeout(() => setCopied(false), 1800); };
    const fallback = () => {
      const area = document.createElement('textarea');
      area.value = EMAIL; area.setAttribute('readonly', '');
      area.style.position = 'fixed'; area.style.opacity = '0';
      document.body.appendChild(area); area.select();
      try { document.execCommand('copy'); } catch (e) { /* noop */ }
      document.body.removeChild(area);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(EMAIL).then(done).catch(() => { fallback(); done(); });
    } else {
      fallback(); done();
    }
  }
  return (
    <a className={className} href={`mailto:${EMAIL}`} onClick={copy} title="Copy email to clipboard">
      {copied ? 'copied ✓' : label}
    </a>
  );
}

// Typewriter role line — classic terminal feel, respects reduced motion.
export function TypeLine() {
  const lines = ['Researcher in Privacy and Anonymity Systems', 'PhD scholar @ IIT Delhi'];
  const [line, setLine] = useState('');
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) { setLine(lines[0]); return undefined; }
    let cancelled = false, lineIndex = 0, charIndex = 0, deleting = false, timer;
    const tick = () => {
      if (cancelled) return;
      const current = lines[lineIndex];
      if (!deleting) {
        charIndex += 1; setLine(current.slice(0, charIndex));
        if (charIndex === current.length) { deleting = true; timer = setTimeout(tick, 3000); return; }
        timer = setTimeout(tick, charIndex % 8 === 0 ? 110 : 52);
      } else {
        charIndex -= 1; setLine(current.slice(0, charIndex));
        if (!charIndex) { deleting = false; lineIndex = (lineIndex + 1) % lines.length; timer = setTimeout(tick, 350); return; }
        timer = setTimeout(tick, 22);
      }
    };
    timer = setTimeout(tick, 350);
    return () => { cancelled = true; clearTimeout(timer); };
  }, []);
  return (
    <div className="role">
      <span className="role-text" aria-hidden="true">{line}</span>
      <span className="sr-only">Researcher in privacy and anonymity systems · PhD scholar at IIT Delhi</span>
    </div>
  );
}

// Terminal command box — type a page name to jump, or a link name to open.
export function CommandLine() {
  const navigate = useNavigate();
  const inputRef = useRef(null);
  const [value, setValue] = useState('');
  const [response, setResponse] = useState('');
  const routes = { about: '/', research: '/research', background: '/background', skills: '/skills', contact: '/contact' };
  const external = { github: 'https://github.com/AbhayKabdwal', linkedin: 'https://www.linkedin.com/in/abhaykabdwal', youtube: 'https://www.youtube.com/@doctor_innovator' };
  function run(event) {
    if (event.key !== 'Enter') return;
    const command = value.trim().toLowerCase().replace(/^(cd|open|cat|ls|goto)\s+/, '');
    setValue('');
    if (!command || command === 'help') setResponse(`commands: ${[...Object.keys(routes), ...Object.keys(external), 'email', 'theme', 'clear'].join(', ')}`);
    else if (command === 'clear') setResponse('');
    else if (command === 'email') {
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(EMAIL).catch(() => {});
      setResponse(`copied ${EMAIL} to clipboard`);
    } else if (command === 'theme') {
      const root = document.documentElement;
      const nextTheme = (root.getAttribute('data-theme') === 'dark') ? 'light' : 'dark';
      applyTheme(nextTheme);
      setResponse(`switched to ${nextTheme} mode`);
    } else if (routes[command]) { setResponse(`jumping to ${command}…`); navigate(routes[command]); }
    else if (external[command]) { setResponse(`opening ${command}…`); window.open(external[command], '_blank', 'noopener'); }
    else setResponse(`command not found: ${command}. Type help.`);
  }
  return (
    <div className="pane command-box" onClick={() => inputRef.current?.focus()}>
      <label htmlFor="command"><Prompt> </Prompt></label>
      <input id="command" ref={inputRef} value={value} onChange={(e) => setValue(e.target.value)} onKeyDown={run}
        autoComplete="off" spellCheck="false" placeholder="try: help" aria-label="Terminal command" />
      <div className="command-response" aria-live="polite">{response}</div>
    </div>
  );
}
