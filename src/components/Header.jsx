import { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX } from 'react-icons/fi';

const navItems = [
  { to: '/products', label: 'Products' },
  { to: '/recipes', label: 'Recipes' },
  { to: '/about', label: 'About' },
  { to: '/where-to-buy', label: 'Where to Buy' },
  { to: '/campaign', label: 'Campaigns' },
  { to: '/contact', label: 'Contact' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [term, setTerm] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-50 transition backdrop-blur ${scrolled ? 'bg-white/80 dark:bg-gray-900/80 shadow' : 'bg-transparent'}`}>
      <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <span className="inline-block h-8 w-8 rounded-full bg-laysYellow shadow-glow" />
          <span className="font-bold text-lg">Lay’s</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} className={({ isActive }) => `group relative font-medium hover:text-laysRed ${isActive ? 'text-laysRed' : ''}`}>
              {item.label}
              <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-laysRed transition-all group-hover:w-full" />
            </NavLink>
          ))}
        </nav>
        {/* Desktop search */}
        <form
          onSubmit={(e) => { e.preventDefault(); navigate(`/products?q=${encodeURIComponent(term)}`); }}
          className="hidden md:flex items-center gap-2 ml-6"
        >
          <input
            type="search"
            value={term}
            onChange={(e) => setTerm(e.target.value)}
            placeholder="Search products…"
            className="px-3 py-2 rounded-lg bg-white/80 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-sm"
          />
          <button type="submit" className="px-3 py-2 rounded bg-laysRed text-white hover:shadow-glow">Search</button>
        </form>
        <button aria-label="Open Menu" className="md:hidden p-2 rounded btn-ripple" onClick={() => setOpen(true)}>
          <FiMenu size={24} />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.25 }}
            className="fixed inset-y-0 right-0 w-64 bg-white dark:bg-gray-800 shadow-lg p-6 md:hidden"
          >
            <div className="flex justify-between items-center mb-6">
              <span className="font-bold">Menu</span>
              <button aria-label="Close Menu" className="p-2 rounded" onClick={() => setOpen(false)}>
                <FiX size={22} />
              </button>
            </div>
            {/* Mobile search */}
            <form
              onSubmit={(e) => { e.preventDefault(); navigate(`/products?q=${encodeURIComponent(term)}`); setOpen(false); }}
              className="mb-4"
            >
              <input
                type="search"
                value={term}
                onChange={(e) => setTerm(e.target.value)}
                placeholder="Search products…"
                className="w-full px-3 py-2 rounded-lg bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-sm"
              />
              <button type="submit" className="mt-2 w-full px-3 py-2 rounded bg-laysRed text-white">Search</button>
            </form>
            <ul className="space-y-4">
              {navItems.map((item) => (
                <li key={item.to}>
                  <NavLink to={item.to} onClick={() => setOpen(false)} className={({ isActive }) => `block font-medium ${isActive ? 'text-laysRed' : ''}`}>
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}