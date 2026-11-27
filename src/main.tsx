import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Normalize GitHub Pages style SPA URLs like "/?/route"
// Converts "/?/a/b?x=y#z" -> "/a/b?x=y#z" before React Router mounts
(() => {
  try {
    const { pathname, search, hash } = window.location;
    const query = search || '';
    const ghPrefix = '?/';

    const isGhPagesStyle = pathname === '/' && query.startsWith(`?/${''}`);
    if (isGhPagesStyle) {
      const normalizedPath = query
        .slice(2) // drop "?/"
        .replace(/~and~/g, '&');

      const [pathPart, queryPart] = normalizedPath.split('&');
      const newPathname = `/${pathPart}`.replace(/\/+/g, '/');
      const newSearch = queryPart ? `?${queryPart}` : '';

      const newUrl = `${newPathname}${newSearch}${hash}`;
      window.history.replaceState(null, '', newUrl);
    }
  } catch {
    // no-op: do not block render if anything goes wrong
  }
})();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
