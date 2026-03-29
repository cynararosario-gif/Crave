import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import CravingAssistant from '../components/CravingAssistant';
import DishCard from '../components/DishCard';
import Loader from '../components/Loader';
import useAppContext from '../hooks/useAppContext';

function HomePage() {
  const [query, setQuery] = useState('');
  const [previewUrl, setPreviewUrl] = useState('');
  const fileInputRef = useRef(null);
  const navigate = useNavigate();
  const { trendingDishes, recipes, loading, searchDish, submitImage } = useAppContext();

  const handleSearch = async (event) => {
    event.preventDefault();
    if (!query.trim()) return;
    const recipe = await searchDish(query);
    navigate(`/recipe/${recipe.id}`);
  };

  const handleImageSelection = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setPreviewUrl(URL.createObjectURL(file));
    const recipe = await submitImage(file);
    navigate(`/recipe/${recipe.id}`);
  };

  return (
    <div className="space-y-5">
      <section className="surface-card overflow-hidden p-5">
        <div className="mb-5 space-y-3">
          <span className="inline-flex rounded-full bg-leaf-100 px-3 py-1 text-xs font-bold text-leaf-700">
            AI-powered grocery planning
          </span>
          <h1 className="text-3xl font-extrabold leading-tight text-slate-900">
            Turn one craving into a ready-to-order cart.
          </h1>
          <p className="text-sm text-slate-600">
            Search a dish, drop a recipe link, or upload a photo. CraveCart handles the recipe and the cart.
          </p>
        </div>

        <form onSubmit={handleSearch} className="space-y-3">
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search for biryani, pasta, tacos..."
            className="w-full rounded-3xl border border-orange-100 bg-orange-50 px-4 py-4 text-sm outline-none transition focus:border-brand-400"
          />
          <Button type="submit" className="w-full">
            Find recipe
          </Button>
        </form>

        <div className="mt-4 grid grid-cols-2 gap-3">
          <Button variant="secondary" className="w-full" onClick={() => fileInputRef.current?.click()}>
            Upload Image
          </Button>
          <Button variant="success" className="w-full" onClick={() => navigate('/link')}>
            Paste Link
          </Button>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleImageSelection}
        />

        {previewUrl ? (
          <div className="mt-4 rounded-3xl bg-orange-50 p-3">
            <img src={previewUrl} alt="Selected dish" className="h-40 w-full rounded-2xl object-cover" />
          </div>
        ) : null}
      </section>

      {loading ? <Loader label="Finding the perfect recipe..." /> : null}

      <CravingAssistant />

      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.24em] text-orange-500">Trending now</p>
            <h2 className="text-xl font-extrabold text-slate-900">Tonight’s popular dishes</h2>
          </div>
          <span className="rounded-full bg-white/80 px-3 py-1 text-xs font-bold text-slate-600 shadow-sm">6 picks</span>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {trendingDishes.map((dish) => (
            <DishCard key={dish.id} dish={dish} />
          ))}
        </div>
      </section>

      {recipes.length ? (
        <section className="space-y-3">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.24em] text-leaf-700">Generated for you</p>
            <h2 className="text-xl font-extrabold text-slate-900">Recent recipe ideas</h2>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {recipes.slice(0, 4).map((dish) => (
              <DishCard key={dish.id} dish={dish} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}

export default HomePage;
