import { useState } from 'react';
import { PCOS_TIPS, PLACEHOLDER_IMG_SMALL } from '../constants';
import { getRandomRecipe, searchRecipes } from '../api';
import RecipeModal from './RecipeModal';

export default function Recipes() {
  const [query, setQuery] = useState('');
  const [meals, setMeals] = useState([]);
  const [status, setStatus] = useState('idle');
  const [noResults, setNoResults] = useState(false);
  const [loadingMsg, setLoadingMsg] = useState('Searching recipes...');
  const [selected, setSelected] = useState(null);

  const handleSearch = async () => {
    if (!query.trim()) {
      alert('Please enter a search term');
      return;
    }
    setStatus('loading');
    setLoadingMsg('Searching recipes...');
    setNoResults(false);
    const result = await searchRecipes(query.trim());
    setMeals(result.meals);
    setNoResults(result.source === 'none');
    setStatus('done');
  };

  const handleRandom = async () => {
    setStatus('loading');
    setLoadingMsg('Getting a surprise recipe...');
    setNoResults(false);
    const result = await getRandomRecipe();
    setMeals(result.meals);
    setStatus('done');
  };

  const onImgError = (e) => {
    e.currentTarget.src = PLACEHOLDER_IMG_SMALL;
  };

  return (
    <>
      {/* Search */}
      <div className="card">
        <div className="card-title">
          <span className="emoji">🔍</span> Find Recipes
        </div>
        <div className="search-row">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyUp={(e) => {
              if (e.key === 'Enter') handleSearch();
            }}
            placeholder="Search recipes (e.g., chicken, paneer, salad...)"
          />
          <button onClick={handleSearch}>Search</button>
        </div>
        <div style={{ textAlign: 'center', marginBottom: 10 }}>
          <button
            className="refresh-btn"
            style={{
              padding: '6px 16px',
              border: '2px solid #D4A0C0',
              background: 'transparent',
              borderRadius: 12,
              fontFamily: "'Quicksand', sans-serif",
              fontSize: 12,
              color: '#D486B8',
              cursor: 'pointer',
              fontWeight: 600,
            }}
            onClick={handleRandom}
          >
            🎲 Surprise Me!
          </button>
        </div>
        <div className="recipe-grid">
          {status === 'idle' && (
            <div className="empty-state" style={{ gridColumn: '1/-1' }}>
              <div className="big-emoji">🥗</div>
              Search for recipes or get a surprise!
            </div>
          )}
          {status === 'loading' && (
            <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: 20 }}>
              <div className="spinner" />
              <br />
              {loadingMsg}
            </div>
          )}
          {status === 'done' && noResults && (
            <div className="empty-state" style={{ gridColumn: '1/-1' }}>
              <div className="big-emoji">😅</div>
              No recipes found. Try a different search!
            </div>
          )}
          {status === 'done' &&
            !noResults &&
            meals.map((meal) => (
              <div
                key={meal.idMeal}
                className="recipe-card"
                onClick={() => setSelected(meal)}
              >
                <img
                  src={meal.strMealThumb || PLACEHOLDER_IMG_SMALL}
                  alt={meal.strMeal}
                  onError={onImgError}
                />
                <div className="recipe-info">
                  <div className="name">{meal.strMeal}</div>
                  <div className="area">{meal.strArea || 'Healthy'}</div>
                </div>
              </div>
            ))}
        </div>
      </div>

      {/* PCOS Tips */}
      <div className="card">
        <div className="card-title">
          <span className="emoji">💡</span> PCOS Weight Loss Tips
        </div>
        <div className="tips-list">
          {PCOS_TIPS.map((tip, i) => (
            <div key={i} className="tip-item">
              <span className="tip-icon">{tip.icon}</span> {tip.text}
            </div>
          ))}
        </div>
      </div>

      {selected && <RecipeModal meal={selected} onClose={() => setSelected(null)} />}
    </>
  );
}