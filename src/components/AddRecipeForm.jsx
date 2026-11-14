import { useState } from "react";
import { EMPTY_RECIPE } from "../constants";
import { RecipeFormFields } from "./RecipeFormFields";

export function AddRecipeForm({ onFormSubmit }) {
  const [newRecipe, setNewRecipe] = useState(EMPTY_RECIPE);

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
        <RecipeFormFields
          recipe={newRecipe}
          onRecipeUpdate={(changes) => {
            setNewRecipe({ ...newRecipe, ...changes });
          }}
        />
        <button type="submit" className="button primary-button">
          Submit
        </button>
      </form>
    </div>
  );
}
