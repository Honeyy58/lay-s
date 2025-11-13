import { useState } from 'react';
import RecipeCard from '../components/RecipeCard.jsx';
import { motion, AnimatePresence } from 'framer-motion';
import SEO from '../components/SEO.jsx';
import data from '../data/recipes.json';

export default function Recipes() {
  const [selected, setSelected] = useState(null);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <SEO title="Lay’s Demo – Recipes" description="Try delicious Lay’s-inspired recipes." />
      <h1 className="text-3xl font-bold mb-6">Recipes</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {data.map((r) => (
          <RecipeCard key={r.id} recipe={r} onOpen={setSelected} />
        ))}
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div className="fixed inset-0 bg-black/60 z-50 grid place-items-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }} exit={{ scale: 0.95 }} className="w-[90vw] max-w-xl bg-white dark:bg-gray-900 rounded-xl p-6">
              <h3 className="text-xl font-bold">{selected.title}</h3>
              <ol className="mt-3 space-y-2 list-decimal list-inside">
                {selected.steps.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ol>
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