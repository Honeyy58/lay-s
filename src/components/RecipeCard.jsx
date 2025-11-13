import { motion } from 'framer-motion';

export default function RecipeCard({ recipe, onOpen }) {
  return (
    <motion.div whileHover={{ y: -4 }} className="rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-4 shadow transition">
      <div className="aspect-video bg-white/60 dark:bg-gray-700 rounded-lg grid place-items-center overflow-hidden">
        {recipe.image ? (
          <img src={recipe.image} alt={recipe.title} loading="lazy" className="object-cover w-full h-full" />
        ) : (
          <div className="text-gray-500">Image</div>
        )}
      </div>
      <h3 className="mt-3 font-semibold">{recipe.title}</h3>
      <p className="text-sm text-gray-600 dark:text-gray-400">{recipe.description}</p>
      <button onClick={() => onOpen(recipe)} className="mt-3 px-4 py-2 rounded bg-laysRed text-white hover:shadow-glow btn-ripple">View Recipe</button>
    </motion.div>
  );
}