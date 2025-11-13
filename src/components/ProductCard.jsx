import { motion } from 'framer-motion';

export default function ProductCard({ product, onView }) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-4 shadow hover:shadow-glow transition"
    >
      <div className="aspect-square bg-white/60 dark:bg-gray-700 rounded-lg grid place-items-center overflow-hidden">
        {/* Fallback placeholder if image missing */}
        {product.image ? (
          <img src={product.image} alt={product.name} loading="lazy" className="object-cover w-full h-full" />
        ) : (
          <div className="text-gray-500">Image</div>
        )}
      </div>
      <h3 className="mt-3 font-semibold">{product.name}</h3>
      <button onClick={() => onView(product)} className="mt-3 px-4 py-2 rounded bg-laysRed text-white hover:shadow-glow btn-ripple">View Details</button>
    </motion.div>
  );
}