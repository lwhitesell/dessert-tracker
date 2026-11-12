import { useState } from "react";
import { TYPE_OPTIONS, STATUS_OPTIONS } from "../constants";

export function EditRecipeForm({ originalRecipe, onCancel, onSave }) {
  const [draft, setDraft] = useState({
    name: originalRecipe.name,
    type: originalRecipe.type,
    status: originalRecipe.status,
    ingredients: originalRecipe.ingredients ?? "",
    notes: originalRecipe.notes ?? "",
  });

  function handleFormSubmit(e) {
    e.preventDefault();

    if (draft.name.trim().length === 0) {
      alert("Please enter a name");
      return;
    }

    onSave(draft);
  }

  return (
    <form onSubmit={handleFormSubmit} className="edit-form">
      <div>
        <label className="field-label">
          Recipe Name
          <input
            type="text"
            name="recipe-name"
            value={draft.name}
            onChange={(e) => setDraft({ ...draft, name: e.target.value })}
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
            value={draft.type}
            onChange={(e) => setDraft({ ...draft, type: e.target.value })}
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
        <legend className="field-label legend">Select a status</legend>
        <div className="field-options">
          {STATUS_OPTIONS.map((status) => {
            return (
              <div key={status.value}>
                <label className="option-label">
                  <input
                    type="radio"
                    name="edit-status"
                    value={status.value}
                    checked={draft.status === status.value}
                    onChange={(e) =>
                      setDraft({ ...draft, status: e.target.value })
                    }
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
            value={draft.ingredients}
            onChange={(e) =>
              setDraft({ ...draft, ingredients: e.target.value })
            }
            className="field field-multi-line"
          />
        </label>
      </div>
      <div>
        <label className="field-label">
          Notes
          <textarea
            value={draft.notes}
            onChange={(e) => setDraft({ ...draft, notes: e.target.value })}
            className="field field-multi-line"
          />
        </label>
      </div>
      <div className="button-group">
        <button
          type="button"
          onClick={onCancel}
          className="button secondary-button"
        >
          Cancel
        </button>
        <button type="submit" className="button primary-button">
          Save
        </button>
      </div>
    </form>
  );
}
