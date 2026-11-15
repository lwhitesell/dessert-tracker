import { useState } from "react";
import {
  TYPE_OPTIONS,
  STATUS_OPTIONS,
  STATUS_MADE_IT,
  STATUS_WANT_TO_TRY,
} from "../constants";
import { RecipeRating } from "./RecipeRating";
import { EditRecipeForm } from "./EditRecipeForm";

export function RecipeList({
  recipes,
  onDelete,
  onStatusUpdate,
  onRatingChange,
  onRecipeEdit,
}) {
  const [recipeBeingEditedId, setRecipeBeingEditedId] = useState(null);
  const [recipeBeingDeletedId, setRecipeBeingDeletedId] = useState(null);

  const recipeListItems = recipes.map((recipe) => (
    <li key={recipe.id} className="card">
      <h2 className="card-heading">{recipe.name}</h2>
      <div className="recipe-info-container">
        <span className="badge type-badge">
          {TYPE_OPTIONS.find((type) => type.value === recipe.type)?.label ??
            recipe.type}
        </span>
        <span className={`badge ${recipe.status}-badge`}>
          {STATUS_OPTIONS.find((status) => status.value === recipe.status)
            ?.label ?? recipe.status}
        </span>
      </div>

      {recipe.status === STATUS_MADE_IT && (
        <RecipeRating
          onRatingChange={onRatingChange}
          recipeId={recipe.id}
          rating={recipe.rating}
        />
      )}

      {(recipe.ingredients?.trim() || recipe.notes?.trim()) && (
        <details className="recipe-details">
          <summary className="recipe-summary">Details</summary>
          <div className="recipe-details-body">
            {recipe.ingredients?.trim() && (
              <div>
                <h3 className="recipe-details-heading">Ingredients</h3>
                <p className="recipe-details-content">{recipe.ingredients}</p>
              </div>
            )}
            {recipe.notes?.trim() && (
              <div>
                <h3 className="recipe-details-heading">Notes</h3>
                <p className="recipe-details-content">{recipe.notes}</p>
              </div>
            )}
          </div>
        </details>
      )}

      {recipeBeingEditedId !== recipe.id &&
        recipeBeingDeletedId !== recipe.id && (
          <div className="button-group">
            {recipe.status === STATUS_WANT_TO_TRY && (
              <button
                type="button"
                onClick={() => onStatusUpdate(recipe.id)}
                className="button primary-button"
              >
                Recipe Made
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                setRecipeBeingEditedId(recipe.id);
                setRecipeBeingDeletedId(null);
              }}
              className="button secondary-button"
            >
              Edit
            </button>
            <button
              type="button"
              onClick={() => {
                setRecipeBeingDeletedId(recipe.id);
                setRecipeBeingEditedId(null);
              }}
              className="button danger-button"
            >
              Delete
            </button>
          </div>
        )}

      {recipeBeingEditedId === recipe.id && (
        <EditRecipeForm
          originalRecipe={recipe}
          onCancel={() => setRecipeBeingEditedId(null)}
          onSave={(changes) => {
            onRecipeEdit(recipe.id, changes);
            setRecipeBeingEditedId(null);
          }}
        />
      )}

      {recipeBeingDeletedId === recipe.id && (
        <div className="delete-confirmation">
          <p className="delete-confirmation-message">
            Delete "{recipe.name}"? This cannot be undone.
          </p>
          <div className="button-group">
            <button
              type="button"
              onClick={() => setRecipeBeingDeletedId(null)}
              className="button secondary-button"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => onDelete(recipe.id)}
              className="button danger-solid-button"
            >
              Delete recipe
            </button>
          </div>
        </div>
      )}
    </li>
  ));

  return <ul className="recipe-list">{recipeListItems}</ul>;
}
