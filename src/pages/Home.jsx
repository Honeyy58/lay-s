import HeroSlider from '../components/HeroSlider.jsx';
import SocialFeed from '../components/SocialFeed.jsx';
import SEO from '../components/SEO.jsx';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import products from '../data/products.json';
import RecipeCard from '../components/RecipeCard.jsx';
import recipes from '../data/recipes.json';

export default function Home() {
  const navigate = useNavigate();
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}       // start invisible and slightly down
      animate={{ opacity: 1, y: 0 }}        // fade in and move up
      transition={{ duration: 0.8, ease: 'easeOut' }} // smooth animation
    >
      <SEO title="Lay’s Demo – Home" description="Explore products, recipes, videos, and campaigns inspired by Lay’s." />
      <HeroSlider />

      {/* Products preview */}
      <section className="mx-auto max-w-7xl px-4 py-12">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl md:text-3xl font-bold">Popular Products</h2>
          <Link to="/products" className="text-laysRed font-semibold">View all</Link>
        </div>
        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
          {products.slice(0, 4).map((p) => (
            <motion.a
              key={p.id}
              href="/products"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-4 shadow transition hover:shadow-glow"
            >
              <div className="aspect-square bg-white/60 dark:bg-gray-700 rounded-lg grid place-items-center overflow-hidden">
                <img
                  src={p.image || '/vite.svg'}
                  alt={p.name}
                  loading="lazy"
                  className="object-contain w-full h-full p-4"
                />
              </div>
              <h3 className="mt-3 font-semibold">{p.name}</h3>
            </motion.a>
          ))}
        </div>
      </section>

      {/* Recipes preview */}
      <section className="mx-auto max-w-7xl px-4 py-12">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold">Trending Recipes</h2>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Updated {new Date().toLocaleDateString()}
            </p>
          </div>
          <Link to="/recipes" className="text-laysRed font-semibold">View all</Link>
        </div>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          {recipes.slice(0, 2).map((r) => (
            <RecipeCard key={r.id} recipe={r} onOpen={() => navigate('/recipes')} />
          ))}
        </div>
      </section>

      {/* Campaign banner */}
      <motion.section
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-7xl px-4 py-16"
      >
        <div className="rounded-2xl p-10 bg-gradient-to-br from-yellow-200 to-yellow-100 text-center">
          <h3 className="text-2xl md:text-3xl font-extrabold text-laysRed">Seasonal Campaign</h3>
          <p className="mt-2">Countdown and promos — check details on the Campaign page.</p>
          <Link to="/campaign" className="inline-block mt-4 px-6 py-3 rounded-full bg-laysRed text-white btn-ripple">
            Explore Campaign
          </Link>
        </div>
      </motion.section>

      <SocialFeed />
    </motion.div>
  );
}
