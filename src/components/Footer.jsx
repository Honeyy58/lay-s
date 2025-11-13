import { Link } from 'react-router-dom';
import { FaInstagram, FaTwitter, FaFacebook } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-gray-200 dark:border-gray-700">
      <div className="mx-auto max-w-7xl px-4 py-10 grid gap-6 md:grid-cols-4">
        <div className="flex items-center gap-2">
          <span className="inline-block h-8 w-8 rounded-full bg-laysYellow animate-float" />
          <span className="font-bold text-lg">Lay’s</span>
        </div>
        <div className="space-y-2">
          <Link to="/contact" className="hover:text-laysRed">Contact</Link>
          <a href="#" className="hover:text-laysRed">FAQ</a>
          <a href="#" className="hover:text-laysRed">Terms</a>
          <a href="#" className="hover:text-laysRed">Privacy</a>
          <a href="#" className="hover:text-laysRed">Accessibility Statement</a>
        </div>
        <div className="space-x-4">
          <a href="#" aria-label="Instagram" className="inline-block hover:text-laysRed"><FaInstagram size={22} /></a>
          <a href="#" aria-label="Twitter" className="inline-block hover:text-laysRed"><FaTwitter size={22} /></a>
          <a href="#" aria-label="Facebook" className="inline-block hover:text-laysRed"><FaFacebook size={22} /></a>
        </div>
        <div className="text-sm text-gray-500 dark:text-gray-400">© {new Date().getFullYear()} Lay’s — Inspired demo site.</div>
      </div>
    </footer>
  );
}