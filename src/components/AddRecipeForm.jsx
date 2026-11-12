import { useState } from "react";
import { EMPTY_RECIPE, TYPE_OPTIONS, STATUS_OPTIONS } from "../constants";

export function AddRecipeForm({ onFormSubmit }) {
  const [newRecipe, setNewRecipe] = useState(EMPTY_RECIPE);

  function handleNameChange(e) {
    setNewRecipe({ ...newRecipe, name: e.target.value });
  }

  function handleTypeChange(e) {
    setNewRecipe({ ...newRecipe, type: e.target.value });
  }

  function handleStatusChange(e) {
    setNewRecipe({ ...newRecipe, status: e.target.value });
  }

  function handleIngredientChange(e) {
    setNewRecipe({ ...newRecipe, ingredients: e.target.value });
  }

  function handleNoteChange(e) {
    setNewRecipe({ ...newRecipe, notes: e.target.value });
  }

  function handleFormSubmit(e) {
    e.preventDefault();

    if (newRecipe.name.trim().length === 0) {
      alert("Please enter a name");
      return;
    }

    const newRecipeId = crypto.randomUUID();
    onFormSubmit({ id: newRecipeId, ...newRecipe });
    setNewRecipe(EMPTY_RECIPE);
  }

  return (
    <div className="card">
      <h2 className="card-heading">Add a recipe</h2>
      <form onSubmit={handleFormSubmit} className="card-body">
        <div>
          <label className="field-label">
            Recipe Name
            <input
              type="text"
              name="recipe-name"
              value={newRecipe.name}
              onChange={handleNameChange}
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
              value={newRecipe.type}
              onChange={handleTypeChange}
              required
              className="field field-single-line"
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
          <legend className="field-label legend">Select a status </legend>
          <div className="field-options">
            {STATUS_OPTIONS.map((status) => {
              return (
                <div key={status.value}>
                  <label className="option-label">
                    <input
                      type="radio"
                      name="status"
                      value={status.value}
                      checked={newRecipe.status === status.value}
                      onChange={handleStatusChange}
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
            Ingredients:
            <textarea
              value={newRecipe.ingredients}
              onChange={handleIngredientChange}
              className="field field-multi-line"
            />
          </label>
        </div>
        <div>
          <label className="field-label">
            Notes:
            <textarea
              value={newRecipe.notes}
              onChange={handleNoteChange}
              className="field field-multi-line"
            />
          </label>
        </div>
        <button type="submit" className="button primary-button">
          Submit
        </button>
      </form>
    </div>
  );
}
