import { useEffect, useState } from "react";
import {
  STATUS_MADE_IT,
  STATUS_WANT_TO_TRY,
  STATUS_OPTIONS,
  TYPE_OPTIONS,
  RECIPE_RATINGS,
  SORT_OPTIONS,
  SORT_NAME,
  SORT_RATING,
  SORT_AS_ADDED,
  RECIPES_STORAGE_KEY,
  EMPTY_RECIPE,
} from "./constants";
import { EXAMPLE_RECIPES } from "./data/exampleRecipes";
import "./App.css";

function AddRecipeForm({ onFormSubmit }) {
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

function EditRecipeForm({ originalRecipe, onCancel, onSave }) {
  const [draft, setDraft] = useState({
    name: originalRecipe.name,
    type: originalRecipe.type,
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
          Recipe Name:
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
          Recipe Type:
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
      <div>
        <label className="field-label">
          Ingredients:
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
          Notes:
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

function RecipeList({
  recipes,
  onDelete,
  onStatusUpdate,
  onRatingChange,
  onRecipeEdit,
}) {
  const [recipeBeingEditedId, setRecipeBeingEditedId] = useState(null);

  const recipeListItems = recipes.map((recipe) => (
    <li key={recipe.id} className="card">
      <h2 className="card-heading">{recipe.name}</h2>
      <div className="recipe-info-container">
        <span className="badge type-badge">
          {TYPE_OPTIONS.find((type) => type.value === recipe.type)?.label ??
            recipe.type}
        </span>
        <span
          className={`badge ${
            STATUS_OPTIONS.find((status) => status.value === recipe.status)
              ?.value ?? recipe.status
          }-badge`}
        >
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

      {recipeBeingEditedId !== recipe.id && (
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
            onClick={() => setRecipeBeingEditedId(recipe.id)}
            className="button secondary-button"
          >
            Edit
          </button>
          <button
            type="button"
            onClick={() => onDelete(recipe.id)}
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
    </li>
  ));

  return <ul className="recipe-list">{recipeListItems}</ul>;
}

function RecipeRating({ onRatingChange, recipeId, rating }) {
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

function RecipeFilter({ legend, filters, selections, onFilterUpdate }) {
  function handleFilterUpdate(e) {
    onFilterUpdate(e.target.value);
  }

  const filterInputs = filters.map((filter) => (
    <label key={filter.value} className="option-label">
      <input
        type="checkbox"
        name="filter"
        onChange={handleFilterUpdate}
        value={filter.value}
        checked={selections.has(filter.value)}
        className="field-option"
      />
      {filter.label}
    </label>
  ));

  return (
    <fieldset className="fieldset filter-fieldset">
      <legend className="field-label legend">{legend}</legend>
      <div className="field-options">{filterInputs}</div>
    </fieldset>
  );
}

function App() {
  const [recipes, setRecipes] = useState(() => {
    try {
      const cachedData = localStorage.getItem(RECIPES_STORAGE_KEY);
      if (cachedData) {
        const parsedCacheData = JSON.parse(cachedData);
        if (Array.isArray(parsedCacheData)) {
          return parsedCacheData;
        }
      }
    } catch (error) {
      console.log("Unable to parse data.");
    }

    return EXAMPLE_RECIPES;
  });

  const [selectedStatusFilters, setSelectedStatusFilters] = useState(new Set());
  const [selectedTypeFilters, setSelectedTypeFilters] = useState(new Set());
  const [selectedSort, setSelectedSort] = useState(SORT_AS_ADDED);

  useEffect(() => {
    localStorage.setItem(RECIPES_STORAGE_KEY, JSON.stringify(recipes));
  }, [recipes]);

  const visibleRecipes = recipes.filter((recipe) => {
    return (
      (selectedStatusFilters.size === 0 ||
        selectedStatusFilters.has(recipe.status)) &&
      (selectedTypeFilters.size === 0 || selectedTypeFilters.has(recipe.type))
    );
  });

  let sortedRecipes;
  if (selectedSort === SORT_NAME) {
    sortedRecipes = visibleRecipes.toSorted((a, b) =>
      a.name.toLowerCase().localeCompare(b.name.toLowerCase()),
    );
  } else if (selectedSort === SORT_RATING) {
    sortedRecipes = visibleRecipes.toSorted(
      (a, b) => (b.rating ?? 0) - (a.rating ?? 0),
    );
  } else {
    sortedRecipes = visibleRecipes;
  }

  const recipesMade = recipes.filter(
    (recipe) => recipe.status === STATUS_MADE_IT,
  );
  const recipesToTry = recipes.filter(
    (recipe) => recipe.status === STATUS_WANT_TO_TRY,
  );

  return (
    <main className="main">
      <h1 className="page-header">Dessert Tracker</h1>
      <div className="recipe-stats-container">
        <span className="recipe-stat-card">
          Recipes made:
          <span className="recipe-stat">{recipesMade.length}</span>
        </span>
        <span className="recipe-stat-card">
          Recipes to try:
          <span className="recipe-stat">{recipesToTry.length}</span>
        </span>
      </div>

      <AddRecipeForm
        onFormSubmit={(recipe) => setRecipes([...recipes, recipe])}
      />

      <div className="card">
        <h2 className="card-heading">Filter and sort</h2>
        <div className="card-body">
          <RecipeFilter
            legend={"Filter by Status"}
            filters={STATUS_OPTIONS}
            selections={selectedStatusFilters}
            onFilterUpdate={(newFilter) => {
              setSelectedStatusFilters((prevFilters) => {
                const newFilters = new Set(prevFilters);
                prevFilters.has(newFilter)
                  ? newFilters.delete(newFilter)
                  : newFilters.add(newFilter);
                return newFilters;
              });
            }}
          />
          <RecipeFilter
            legend={"Filter by Type"}
            filters={TYPE_OPTIONS}
            selections={selectedTypeFilters}
            onFilterUpdate={(newFilter) => {
              setSelectedTypeFilters((prevFilters) => {
                const newFilters = new Set(prevFilters);
                prevFilters.has(newFilter)
                  ? newFilters.delete(newFilter)
                  : newFilters.add(newFilter);
                return newFilters;
              });
            }}
          />

          <div className="sort-row">
            <label className="field-label">
              Sort by
              <select
                name="sort-behavior"
                value={selectedSort}
                onChange={(e) => setSelectedSort(e.target.value)}
                className="field field-single-line"
              >
                {SORT_OPTIONS.map((sortOption) => (
                  <option key={sortOption.value} value={sortOption.value}>
                    {sortOption.label}
                  </option>
                ))}
              </select>
            </label>

            <button
              type="button"
              onClick={() => {
                setSelectedStatusFilters(new Set());
                setSelectedTypeFilters(new Set());
              }}
              className="button secondary-button"
            >
              Clear filters
            </button>
          </div>
        </div>
      </div>

      {visibleRecipes.length === 0 && recipes.length > 0 && (
        <p>There are no recipes that match the current filters.</p>
      )}

      {recipes.length === 0 ? (
        <p>There are no recipes. Add your first one now! </p>
      ) : (
        <RecipeList
          recipes={sortedRecipes}
          onDelete={(recipeId) => {
            setRecipes(recipes.filter((recipe) => recipe.id !== recipeId));
          }}
          onStatusUpdate={(recipeId) => {
            const updatedRecipes = recipes.map((recipe) => {
              if (recipe.id === recipeId) {
                return { ...recipe, status: STATUS_MADE_IT };
              } else {
                return recipe;
              }
            });
            setRecipes(updatedRecipes);
          }}
          onRatingChange={(recipeId, rating) => {
            const updatedRecipes = recipes.map((recipe) => {
              if (recipe.id === recipeId) {
                return { ...recipe, rating: rating };
              } else {
                return recipe;
              }
            });
            setRecipes(updatedRecipes);
          }}
          onRecipeEdit={(recipeId, changes) => {
            const updatedRecipes = recipes.map((recipe) => {
              if (recipe.id === recipeId) {
                return { ...recipe, ...changes };
              } else {
                return recipe;
              }
            });
            setRecipes(updatedRecipes);
          }}
        />
      )}
    </main>
  );
}

export default App;
