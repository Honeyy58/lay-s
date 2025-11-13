import { useEffect, useState } from 'react';
import SEO from '../components/SEO.jsx';
import gsap from 'gsap';

function Countdown({ targetDate }) {
  const [timeLeft, setTimeLeft] = useState(() => Math.max(0, targetDate - Date.now()));
  useEffect(() => {
    const i = setInterval(() => setTimeLeft(Math.max(0, targetDate - Date.now())), 1000);
    return () => clearInterval(i);
  }, [targetDate]);
  const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
  const hours = Math.floor((timeLeft / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((timeLeft / (1000 * 60)) % 60);
  const seconds = Math.floor((timeLeft / 1000) % 60);
  return (
    <div className="flex gap-4 justify-center text-2xl font-bold">
      {[['Days', days], ['Hours', hours], ['Minutes', minutes], ['Seconds', seconds]].map(([label, val]) => (
        <div key={label} className="bg-white dark:bg-gray-800 rounded-lg px-4 py-2 shadow">
          <div className="text-laysRed text-3xl">{String(val).padStart(2, '0')}</div>
          <div className="text-xs text-gray-500">{label}</div>
        </div>
      ))}
    </div>
  );
}

export default function Campaign() {
  useEffect(() => {
    const confetti = document.createElement('div');
    confetti.className = 'fixed inset-0 pointer-events-none';
    document.body.appendChild(confetti);
    const pieces = Array.from({ length: 40 }).map((_, i) => {
      const el = document.createElement('span');
      el.style.position = 'absolute';
      el.style.top = '-20px';
      el.style.left = Math.random() * 100 + '%';
      el.style.width = '8px';
      el.style.height = '14px';
      el.style.background = ['#FFE44D', '#E42313', '#4ade80'][i % 3];
      el.style.borderRadius = '2px';
      confetti.appendChild(el);
      return el;
    });
    pieces.forEach((el) => {
      gsap.to(el, { y: '110vh', rotation: Math.random() * 180, duration: 3 + Math.random() * 2, repeat: -1, delay: Math.random() * 2 });
    });
    return () => {
      gsap.killTweensOf(pieces);
      confetti.remove();
    };
  }, []);

  const target = Date.now() + 1000 * 60 * 60 * 24 * 7; // 7 days

  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <SEO title="Lay’s Demo – Campaign" description="Seasonal campaign with countdown and confetti." />
      <h1 className="text-3xl font-bold text-center mb-6">Seasonal Campaign</h1>
      <div className="rounded-2xl p-8 bg-gradient-to-br from-yellow-100 to-yellow-200">
        <Countdown targetDate={target} />
      </div>
    </div>
  );
}