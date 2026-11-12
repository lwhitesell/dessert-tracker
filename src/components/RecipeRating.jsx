import { RECIPE_RATINGS } from "../constants";

export function RecipeRating({ onRatingChange, recipeId, rating }) {
  function handleRatingChange(e) {
    onRatingChange(recipeId, Number(e.target.value));
  }

  return (
    <fieldset className="fieldset">
      <legend className="field-label legend">Rating:</legend>
      <div className="rating-group">
        {RECIPE_RATINGS.map((recipeRating) => {
          return (
            <label key={recipeRating} className="option-label">
              <input
                type="radio"
                name={recipeId + "-rating"}
                value={recipeRating}
                onChange={handleRatingChange}
                checked={rating === recipeRating}
                className="field-option"
              />
              {recipeRating}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
