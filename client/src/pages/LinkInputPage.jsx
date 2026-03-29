import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import Loader from '../components/Loader';
import useAppContext from '../hooks/useAppContext';
import { parseDishFromUrl } from '../utils/mockData';

function LinkInputPage() {
  const [url, setUrl] = useState('');
  const [detectedDish, setDetectedDish] = useState('');
  const navigate = useNavigate();
  const { submitRecipeLink, loading } = useAppContext();

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!url.trim()) return;

    const parsedDish = parseDishFromUrl(url);
    setDetectedDish(parsedDish);
    const recipe = await submitRecipeLink(url);
    navigate(`/recipe/${recipe.id}`);
  };

  return (
    <div className="space-y-4">
      <section className="surface-card p-5">
        <p className="text-xs font-bold uppercase tracking-[0.24em] text-orange-500">Paste Link</p>
        <h1 className="mt-2 text-3xl font-extrabold text-slate-900">Import from video or reel</h1>
        <p className="mt-2 text-sm text-slate-600">
          Drop a YouTube or Instagram link and CraveCart will infer the dish name from the URL.
        </p>
      </section>

      <form className="surface-card space-y-4 p-5" onSubmit={handleSubmit}>
        <input
          value={url}
          onChange={(event) => setUrl(event.target.value)}
          placeholder="https://youtube.com/watch?v=butter-chicken..."
          className="w-full rounded-3xl border border-orange-100 bg-orange-50 px-4 py-4 text-sm outline-none focus:border-brand-400"
        />
        {detectedDish ? (
          <div className="rounded-3xl bg-leaf-100 px-4 py-3 text-sm font-bold text-leaf-700">
            Detected dish: {detectedDish}
          </div>
        ) : null}
        <Button type="submit" className="w-full">
          Parse recipe link
        </Button>
      </form>

      {loading ? <Loader label="Parsing link and building recipe..." /> : null}
    </div>
  );
}

export default LinkInputPage;
