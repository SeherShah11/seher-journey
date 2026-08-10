import { CURATED_RECIPES, FALLBACK_AFFIRMATIONS, WEB_MOTIVATION_ARTICLES } from './constants';

export async function fetchAffirmation() {
  try {
    const res = await fetch('https://api.quotable.io/random');
    if (res.ok) {
      const data = await res.json();
      return { text: data.content, author: `— ${data.author}` };
    }
  } catch (e) {}

  const pick = FALLBACK_AFFIRMATIONS[Math.floor(Math.random() * FALLBACK_AFFIRMATIONS.length)];
  return { text: pick.text, author: `— ${pick.author}` };
}

function curatedFor(query) {
  const q = query.toLowerCase();
  const filtered = CURATED_RECIPES.filter(
    (r) =>
      (r.strMeal || '').toLowerCase().includes(q) ||
      ((r.strArea || '') + '').toLowerCase().includes(q)
  );
  return filtered.length > 0 ? filtered : CURATED_RECIPES.slice(0, 6);
}

export async function searchRecipes(query) {
  try {
    const res = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(query)}`
    );
    if (res.ok) {
      const data = await res.json();
      if (data.meals) return { meals: data.meals.slice(0, 12), source: 'api' };
    }

    const res2 = await fetch(
      `https://www.themealdb.com/api/json/v1/1/filter.php?i=${encodeURIComponent(query)}`
    );
    if (res2.ok) {
      const data2 = await res2.json();
      if (data2.meals) return { meals: data2.meals.slice(0, 12), source: 'api' };
    }

    return { meals: [], source: 'none' };
  } catch (e) {
    return { meals: curatedFor(query), source: 'curated' };
  }
}

export async function getRandomRecipe() {
  try {
    const res = await fetch('https://www.themealdb.com/api/json/v1/1/random.php');
    if (res.ok) {
      const data = await res.json();
      if (data.meals) return { meals: [data.meals[0]], source: 'api' };
    }
  } catch (e) {}

  const pick = CURATED_RECIPES[Math.floor(Math.random() * CURATED_RECIPES.length)];
  return { meals: [pick], source: 'curated' };
}

export function getRandomMotivation() {
  return WEB_MOTIVATION_ARTICLES[Math.floor(Math.random() * WEB_MOTIVATION_ARTICLES.length)];
}

export function getIngredients(meal) {
  const items = [];
  for (let i = 1; i <= 20; i++) {
    const ing = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    if (ing && ing.trim()) {
      items.push(`${measure ? measure.trim() + ' ' : ''}${ing.trim()}`);
    }
  }
  return items;
}