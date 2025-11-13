import { useState } from 'react';
import VideoModal from '../components/VideoModal.jsx';
import SEO from '../components/SEO.jsx';
import { motion } from 'framer-motion';

const videos = [
  { id: 'dQw4w9WgXcQ', title: 'Promo Teaser' },
  { id: 'aqz-KE-bpKQ', title: 'Story Feature' }
];

export default function Videos() {
  const [open, setOpen] = useState(null);
  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <SEO title="Lay’s Demo – Videos" description="Watch Lay’s-inspired videos and promos." />
      <h1 className="text-3xl font-bold mb-6">Videos</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {videos.map((v, i) => (
          <motion.button key={v.id} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} onClick={() => setOpen(v.id)} className="aspect-video rounded-xl bg-gradient-to-br from-gray-200 to-gray-300 grid place-items-center">
            <span className="px-4 py-2 rounded-full bg-white shadow">▶ {v.title}</span>
          </motion.button>
        ))}
      </div>
      <VideoModal open={!!open} videoId={open} onClose={() => setOpen(null)} />
    </div>
  );
}