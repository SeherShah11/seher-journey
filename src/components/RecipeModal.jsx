import { PLACEHOLDER_IMG_LARGE } from '../constants';
import { getIngredients } from '../api';

export default function RecipeModal({ meal, onClose }) {
  const ingredients = getIngredients(meal);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="close-modal" onClick={onClose}>
          ✕
        </button>
        <h2>{meal.strMeal}</h2>
        <img
          className="modal-img"
          src={meal.strMealThumb || PLACEHOLDER_IMG_LARGE}
          alt=""
          onError={(e) => {
            e.currentTarget.src = PLACEHOLDER_IMG_LARGE;
          }}
        />
        <div className="modal-section">
          <h4>🧂 Ingredients</h4>
          <ul>
            {ingredients.map((ing, i) => (
              <li key={i}>{ing}</li>
            ))}
          </ul>
        </div>
        <div className="modal-section">
          <h4>📋 Instructions</h4>
          <p>{meal.strInstructions || 'No instructions available.'}</p>
        </div>
      </div>
    </div>
  );
}