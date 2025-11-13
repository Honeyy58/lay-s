import { useEffect, useState } from 'react';
import ProductCard from '../components/ProductCard.jsx';
import { motion, AnimatePresence } from 'framer-motion';
import SEO from '../components/SEO.jsx';
import { useSearchParams, Link } from 'react-router-dom';
import data from '../data/products.json';

export default function Products() {
  const [selected, setSelected] = useState(null);
  const [searchParams] = useSearchParams();
  const q = (searchParams.get('q') || '').trim();
  const query = q.toLowerCase();
  const filtered = query
    ? data.filter((p) =>
        [p.name, p.description, p.category]
          .filter(Boolean)
          .some((field) => field.toLowerCase().includes(query))
      )
    : data;

  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <SEO title="Lay’s Demo – Products" description="Browse Lay’s-inspired products and flavors." />
      <h1 className="text-3xl font-bold mb-2">Products</h1>
      {q && (
        <p className="mb-4 text-sm">
          Showing {filtered.length} result{filtered.length === 1 ? '' : 's'} for “{q}”.
          <Link to="/products" className="ml-2 text-laysRed">Clear</Link>
        </p>
      )}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} onView={setSelected} />
          ))}
        </div>
      ) : (
        <div className="mt-6 rounded-lg border border-gray-200 dark:border-gray-700 p-6 text-center">
          <p className="font-medium">No products match “{q}”.</p>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Try another search or browse all products.</p>
          <Link to="/products" className="inline-block mt-3 px-4 py-2 rounded bg-laysRed text-white">View all products</Link>
        </div>
      )}

      {/* Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div className="fixed inset-0 bg-black/60 z-50 grid place-items-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }} exit={{ scale: 0.95 }} className="w-[90vw] max-w-md bg-white dark:bg-gray-900 rounded-xl p-6">
              <h3 className="text-xl font-bold">{selected.name}</h3>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">{selected.description}</p>
              <div className="mt-4 aspect-square bg-white/60 dark:bg-gray-700 rounded-lg grid place-items-center">
                {selected.image ? <img src={selected.image} alt={selected.name} loading="lazy" className="object-cover w-full h-full" /> : <div>Image</div>}
              </div>
              <div className="text-right mt-4">
                <button onClick={() => setSelected(null)} className="px-4 py-2 rounded bg-laysRed text-white">Close</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}