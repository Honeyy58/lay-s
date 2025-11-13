import { Suspense, useEffect, useState, lazy } from 'react';
import { Routes, Route, useLocation, Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import './index.css';

import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import LoadingSplash from './components/LoadingSplash.jsx';

const Home = lazy(() => import('./pages/Home.jsx'));
const Products = lazy(() => import('./pages/Products.jsx'));
const Recipes = lazy(() => import('./pages/Recipes.jsx'));
const About = lazy(() => import('./pages/About.jsx'));
const Campaign = lazy(() => import('./pages/Campaign.jsx'));
const Contact = lazy(() => import('./pages/Contact.jsx'));
const Videos = lazy(() => import('./pages/Videos.jsx'));
const WhereToBuy = lazy(() => import('./pages/WhereToBuy.jsx'));

const pageVariants = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
};

function App() {
  const location = useLocation();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100">
      <Header />
      {loading ? (
        <LoadingSplash />
      ) : (
        <AnimatePresence mode="wait">
          <motion.main
            key={location.pathname}
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.3 }}
            className="pt-20"
          >
            <Suspense fallback={<div className="p-8 text-center">Loading…</div>}>
              <Routes location={location}>
                <Route path="/" element={<Home />} />
                <Route path="/products" element={<Products />} />
                <Route path="/recipes" element={<Recipes />} />
                <Route path="/about" element={<About />} />
                <Route path="/videos" element={<Videos />} />
                <Route path="/where-to-buy" element={<WhereToBuy />} />
                <Route path="/campaign" element={<Campaign />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="*" element={<div className="p-8">Not Found. <Link className="text-laysRed" to="/">Go home</Link></div>} />
              </Routes>
            </Suspense>
          </motion.main>
        </AnimatePresence>
      )}
      <Footer />
    </div>
  );
}

export default App;
