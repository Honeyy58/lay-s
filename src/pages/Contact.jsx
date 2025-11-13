import { useState } from 'react';
import SEO from '../components/SEO.jsx';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.trim()) e.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email';
    if (!form.subject.trim()) e.subject = 'Subject is required';
    if (!form.message.trim()) e.message = 'Message is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    // Front-end only: simulate a successful submission
    setSubmitted(true);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <SEO title="Lay’s Demo – Contact" description="Get in touch via the contact page." />
      <h1 className="text-3xl font-bold mb-6">Contact</h1>
      <div className="grid md:grid-cols-3 gap-8">
        {/* Form */}
        <div className="md:col-span-2">
          {!submitted ? (
            <form onSubmit={onSubmit} className="space-y-4 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl p-6 shadow">
              <div>
                <label htmlFor="name" className="block text-sm font-medium">Name</label>
                <input
                  id="name"
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="mt-1 w-full rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-2"
                />
                {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium">Email</label>
                <input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="mt-1 w-full rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-2"
                />
                {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
              </div>
              <div>
                <label htmlFor="subject" className="block text-sm font-medium">Subject</label>
                <input
                  id="subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  className="mt-1 w-full rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-2"
                />
                {errors.subject && <p className="mt-1 text-sm text-red-600">{errors.subject}</p>}
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium">Message</label>
                <textarea
                  id="message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="mt-1 w-full rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-2"
                />
                {errors.message && <p className="mt-1 text-sm text-red-600">{errors.message}</p>}
              </div>
              <div className="flex items-center justify-between">
                <button type="submit" className="px-4 py-2 rounded bg-laysRed text-white hover:shadow-glow btn-ripple">Send Message</button>
                <a href="mailto:support@lays-demo.local" className="text-sm text-gray-600 dark:text-gray-400">Or email support@lays-demo.local</a>
              </div>
            </form>
          ) : (
            <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl p-6 shadow">
              <h2 className="text-xl font-bold">Thanks, {form.name}!</h2>
              <p className="mt-2">We’ve received your message about “{form.subject}”. We’ll reply to <span className="font-medium">{form.email}</span> soon.</p>
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">This is a front-end demo submission. No data is sent to a server.</p>
              <div className="mt-4">
                <button onClick={() => { setSubmitted(false); setForm({ name: '', email: '', subject: '', message: '' }); setErrors({}); }} className="px-4 py-2 rounded bg-laysRed text-white">Send another</button>
              </div>
            </div>
          )}
        </div>

        {/* Support Info */}
        <aside className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl p-6 shadow">
          <h3 className="text-lg font-semibold">Customer Support</h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li><span className="font-medium">Email:</span> support@lays-demo.local</li>
            <li><span className="font-medium">Phone:</span> +1 (555) 123‑4567</li>
            <li><span className="font-medium">Hours:</span> Mon–Fri, 9am–6pm (ET)</li>
            <li><span className="font-medium">Response time:</span> Typically within 24–48 hours</li>
          </ul>
          <p className="mt-3 text-xs text-gray-600 dark:text-gray-400">This is a demo UI. Replace details with your real support channels.</p>
        </aside>
      </div>
    </div>
  );
}