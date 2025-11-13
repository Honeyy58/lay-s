import { useEffect, useState } from 'react';

export default function ThemeToggle() {
  const getInitial = () => {
    if (typeof window === 'undefined') return false; // avoid SSR problems
    const stored = localStorage.getItem('theme');
    if (stored) return stored === 'dark';
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  };

  const [dark, setDark] = useState(getInitial);

  useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [dark]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = (e) => {
      const stored = localStorage.getItem('theme');
      if (!stored) setDark(e.matches);
    };
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  return (
    <button
      aria-label="Toggle theme"
      onClick={() => {
        setDark((v) => !v);
        console.log('Theme toggled:', !dark);
      }}
      className="fixed right-4 bottom-4 z-50 px-3 py-2 rounded-full bg-gray-900 text-white dark:bg-gray-100 dark:text-gray-900 shadow hover:shadow-lg transition btn-ripple"
    >
      {dark ? 'Light' : 'Dark'} Mode
    </button>
  );
}
