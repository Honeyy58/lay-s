import SEO from '../components/SEO.jsx';

export default function About() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <SEO title="Lay’s Demo – About" description="Explanation of the phrase ‘lays about’." />
      <h1 className="text-3xl font-bold mb-4">About</h1>
      <h2 className="text-xl font-semibold mb-2">What does “lays about” mean?</h2>
      <p className="text-lg">The verb phrase “lays about” (third‑person singular of “lay about”) means to strike or hit in all directions. It can also be used figuratively to describe acting vigorously or aggressively.</p>
      <div className="mt-4 space-y-2 text-sm">
        <p><span className="font-semibold">Literal example:</span> “The officer laid about him with his billy club.”</p>
        <p><span className="font-semibold">Figurative example:</span> “The critic laid about with sharp words in her review.”</p>
        <p className="text-gray-600 dark:text-gray-400">Note: “Lay’s” the brand is unrelated to the idiom “lay about” or “lays about.”</p>
      </div>
    </div>
  );
}