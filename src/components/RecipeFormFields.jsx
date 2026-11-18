import { TYPE_OPTIONS, STATUS_OPTIONS } from "../constants";

export function RecipeFormFields({ recipe, onRecipeUpdate }) {
  return (
    <>
      <div>
        <label className="field-label">
          Recipe Name
          <input
            type="text"
            name="recipe-name"
            value={recipe.name}
            onChange={(e) => onRecipeUpdate({ name: e.target.value })}
            required
            className="field field-single-line"
          />
        </label>
      </div>
      <div>
        <label className="field-label">
          Recipe Type
          <select
            name="recipe-types"
            value={recipe.type}
            onChange={(e) => onRecipeUpdate({ type: e.target.value })}
            required
            className="field field-single-line field-select"
          >
            <option value="">Please choose a recipe type</option>
            {TYPE_OPTIONS.map((type) => {
              return (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              );
            })}
          </select>
        </label>
      </div>
      <fieldset className="fieldset">
        <legend className="field-label legend">Select a status</legend>
        <div className="field-options">
          {STATUS_OPTIONS.map((status) => {
            return (
              <div key={status.value}>
                <label className="option-label">
                  <input
                    type="radio"
                    name="status"
                    value={status.value}
                    checked={recipe.status === status.value}
                    onChange={(e) => onRecipeUpdate({ status: e.target.value })}
                    required
                    className="field-option"
                  />
                  {status.label}
                </label>
              </div>
            );
          })}
        </div>
      </fieldset>
      <div>
        <label className="field-label">
          Ingredients
          <textarea
            value={recipe.ingredients}
            onChange={(e) => onRecipeUpdate({ ingredients: e.target.value })}
            className="field field-multi-line"
          />
        </label>
      </div>
      <div>
        <label className="field-label">
          Notes
          <textarea
            value={recipe.notes}
            onChange={(e) => onRecipeUpdate({ notes: e.target.value })}
            className="field field-multi-line"
          />
        </label>
      </div>
    </>
  );
}
