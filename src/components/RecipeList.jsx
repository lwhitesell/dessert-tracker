import { useState } from "react";
import {
  TYPE_OPTIONS,
  STATUS_OPTIONS,
  STATUS_MADE_IT,
  STATUS_WANT_TO_TRY,
} from "../constants";
import { RecipeRating } from "./RecipeRating";
import { EditRecipeForm } from "./EditRecipeForm";
import { DeleteRecipeConfirmation } from "./DeleteRecipeConfirmation";

const MODE_EDITING = "editing";
const MODE_DELETING = "deleting";
const NO_ACTIVE_RECIPE = {
  recipeId: null,
  mode: null,
};

export function RecipeList({
  recipes,
  onDelete,
  onStatusUpdate,
  onRatingChange,
  onRecipeEdit,
}) {
  const [activeRecipe, setActiveRecipe] = useState(NO_ACTIVE_RECIPE);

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

      {activeRecipe.recipeId !== recipe.id && (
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
            onClick={() =>
              setActiveRecipe({ recipeId: recipe.id, mode: MODE_EDITING })
            }
            className="button secondary-button"
          >
            Edit
          </button>
          <button
            type="button"
            onClick={() =>
              setActiveRecipe({ recipeId: recipe.id, mode: MODE_DELETING })
            }
            className="button danger-button"
          >
            Delete
          </button>
        </div>
      )}

      {activeRecipe.mode === MODE_EDITING &&
        activeRecipe.recipeId === recipe.id && (
          <EditRecipeForm
            originalRecipe={recipe}
            onCancel={() => setActiveRecipe(NO_ACTIVE_RECIPE)}
            onSave={(changes) => {
              onRecipeEdit(recipe.id, changes);
              setActiveRecipe(NO_ACTIVE_RECIPE);
            }}
          />
        )}

      {activeRecipe.mode === MODE_DELETING &&
        activeRecipe.recipeId === recipe.id && (
          <DeleteRecipeConfirmation
            recipeName={recipe.name}
            onConfirm={() => onDelete(recipe.id)}
            onCancel={() => setActiveRecipe(NO_ACTIVE_RECIPE)}
          />
        )}
    </li>
  ));

  return <ul className="recipe-list">{recipeListItems}</ul>;
}
