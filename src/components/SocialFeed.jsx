import { motion } from 'framer-motion';
import { FiHeart } from 'react-icons/fi';

const posts = Array.from({ length: 8 }).map((_, i) => ({
  id: i + 1,
  user: `@lays_fan_${i + 1}`,
  // Using placeholder gradient tiles to keep assets local-free
  color: i % 2 ? 'from-pink-300 to-yellow-200' : 'from-blue-300 to-green-200',
  caption:
    [
      'Nacho stack ft. Lay’s — weekend vibes!',
      'BBQ crunch wrap — smoky goodness.',
      'Sour cream dip — party starter.',
      'Game night platter — crispy mix!',
    ][i % 4],
  likes: 25 + i * 3,
  time: `${i + 1}h`,
}));

export default function SocialFeed() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12">
      <div className="mb-6">
        <div className="flex items-baseline justify-between">
          <h2 className="text-2xl md:text-3xl font-bold">Get Social</h2>
          <span className="text-sm text-gray-500 dark:text-gray-400">Updated {new Date().toLocaleDateString()}</span>
        </div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {posts.map((p, i) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="rounded-xl overflow-hidden"
          >
            <div className={`aspect-square bg-gradient-to-br ${p.color} grid place-items-center`}>
              <span className="text-sm font-medium text-gray-900 dark:text-gray-100 bg-white/80 dark:bg-gray-900/70 px-2 py-1 rounded">
                {p.user}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}