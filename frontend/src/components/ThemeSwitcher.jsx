import { useEffect, useState } from 'react';

export default function ThemeSwitcher() {
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem('psr-theme') === 'dark' ? 'dark' : 'light'; }
    catch { return 'light'; }
  });
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    try { localStorage.setItem('psr-theme', theme); } catch { /* Preference still works when storage is unavailable. */ }
  }, [theme]);
  return (
    <div className="theme-icons" role="group" aria-label="Choose color theme">
      <button type="button" title="Light mode" aria-label="Light mode" aria-pressed={theme === 'light'} onClick={() => setTheme('light')}>
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
        </svg>
      </button>
      <button type="button" title="Dark mode" aria-label="Dark mode" aria-pressed={theme === 'dark'} onClick={() => setTheme('dark')}>
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20.9 13a9 9 0 0 1-9.9-9.9A9 9 0 1 0 20.9 13Z" />
        </svg>
      </button>
    </div>
  );
}
