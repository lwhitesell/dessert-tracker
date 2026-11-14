import { useState } from "react";
import { RecipeFormFields } from "./RecipeFormFields";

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
      <RecipeFormFields
        recipe={draft}
        onRecipeUpdate={(changes) => {
          setDraft({ ...draft, ...changes });
        }}
      />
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
