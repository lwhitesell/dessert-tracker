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
    <form onSubmit={handleFormSubmit}>
      <div>
        <label htmlFor="recipe-name">Recipe Name: </label>
        <input
          type="text"
          id="recipe-name"
          name="recipe-name"
          value={newRecipe.name}
          onChange={handleNameChange}
          required
        />
      </div>
      <div>
        <label htmlFor="type-select">Recipe Type: </label>
        <select
          name="recipe-types"
          id="type-select"
          value={newRecipe.type}
          onChange={handleTypeChange}
          required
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
      </div>

      <fieldset>
        <legend>Select a status: </legend>
        {STATUS_OPTIONS.map((status) => {
          return (
            <div key={status.value}>
              <label>
                <input
                  type="radio"
                  name="status"
                  value={status.value}
                  checked={newRecipe.status === status.value}
                  onChange={handleStatusChange}
                  required
                />
                {status.label}
              </label>
            </div>
          );
        })}
      </fieldset>
      <div>
        <label>
          Ingredients:
          <textarea
            value={newRecipe.ingredients}
            onChange={handleIngredientChange}
          />
        </label>
      </div>
      <div>
        <label>
          Notes:
          <textarea value={newRecipe.notes} onChange={handleNoteChange} />
        </label>
      </div>
      <button type="submit">Submit</button>
    </form>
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
    <form onSubmit={handleFormSubmit}>
      <div>
        <label>
          Recipe Name:
          <input
            type="text"
            name="recipe-name"
            value={draft.name}
            onChange={(e) => setDraft({ ...draft, name: e.target.value })}
            required
          />
        </label>
      </div>
      <div>
        <label>
          Recipe Type:
          <select
            name="recipe-types"
            value={draft.type}
            onChange={(e) => setDraft({ ...draft, type: e.target.value })}
            required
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
        <label>
          Ingredients:
          <textarea
            value={draft.ingredients}
            onChange={(e) =>
              setDraft({ ...draft, ingredients: e.target.value })
            }
          />
        </label>
      </div>
      <div>
        <label>
          Notes:
          <textarea
            value={draft.notes}
            onChange={(e) => setDraft({ ...draft, notes: e.target.value })}
          />
        </label>
      </div>
      <button type="button" onClick={onCancel}>
        Cancel
      </button>
      <button type="submit">Save</button>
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
    <li key={recipe.id}>
      <h2>{recipe.name}</h2>
      <p>
        Type:{" "}
        {TYPE_OPTIONS.find((type) => type.value === recipe.type)?.label ??
          recipe.type}
      </p>
      <p>
        Status:{" "}
        {STATUS_OPTIONS.find((status) => status.value === recipe.status)
          ?.label ?? recipe.status}
        {recipe.status === STATUS_WANT_TO_TRY && (
          <button type="button" onClick={() => onStatusUpdate(recipe.id)}>
            Recipe Made
          </button>
        )}
      </p>

      {(recipe.ingredients?.trim() || recipe.notes?.trim()) && (
        <details>
          <summary>Details</summary>
          {recipe.ingredients?.trim() && (
            <div>
              <b>Ingredients</b>
              <p style={{ whiteSpace: "pre-line" }}>{recipe.ingredients}</p>
            </div>
          )}
          {recipe.notes?.trim() && (
            <div>
              <b>Notes</b>
              <p style={{ whiteSpace: "pre-line" }}>{recipe.notes}</p>
            </div>
          )}
        </details>
      )}

      {recipe.status === STATUS_MADE_IT && (
        <RecipeRating
          onRatingChange={onRatingChange}
          recipeId={recipe.id}
          rating={recipe.rating}
        />
      )}
      {recipeBeingEditedId !== recipe.id && (
        <button type="button" onClick={() => setRecipeBeingEditedId(recipe.id)}>
          Edit
        </button>
      )}
      <button type="button" onClick={() => onDelete(recipe.id)}>
        Delete
      </button>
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

  return <ul>{recipeListItems}</ul>;
}

function RecipeRating({ onRatingChange, recipeId, rating }) {
  function handleRatingChange(e) {
    onRatingChange(recipeId, Number(e.target.value));
  }

  return (
    <fieldset>
      <legend>Rating:</legend>
      {RECIPE_RATINGS.map((recipeRating) => {
        return (
          <label key={recipeRating}>
            <input
              type="radio"
              name={recipeId + "-rating"}
              value={recipeRating}
              onChange={handleRatingChange}
              checked={rating === recipeRating}
            />
            {recipeRating}
          </label>
        );
      })}
    </fieldset>
  );
}

function RecipeFilter({ legend, filters, selections, onFilterUpdate }) {
  function handleFilterUpdate(e) {
    onFilterUpdate(e.target.value);
  }

  const filterInputs = filters.map((filter) => (
    <label key={filter.value}>
      <input
        type="checkbox"
        name="filter"
        onChange={handleFilterUpdate}
        value={filter.value}
        checked={selections.has(filter.value)}
      />
      {filter.label}
    </label>
  ));

  return (
    <fieldset>
      <legend>{legend}</legend>
      {filterInputs}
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
    <>
      <h1>Dessert Tracker</h1>
      <AddRecipeForm
        onFormSubmit={(recipe) => setRecipes([...recipes, recipe])}
      />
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
      <button
        type="button"
        onClick={() => {
          setSelectedStatusFilters(new Set());
          setSelectedTypeFilters(new Set());
        }}
      >
        Clear filters
      </button>
      <div>
        <label>
          Sort by:
          <select
            name="sort-behavior"
            value={selectedSort}
            onChange={(e) => setSelectedSort(e.target.value)}
          >
            {SORT_OPTIONS.map((sortOption) => (
              <option key={sortOption.value} value={sortOption.value}>
                {sortOption.label}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div>
        <span>Recipes made: {recipesMade.length} </span>
        <span>Recipes to try: {recipesToTry.length}</span>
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
    </>
  );
}

export default App;
