import { useEffect, useState } from "react";
import {
  STATUS_MADE_IT,
  STATUS_WANT_TO_TRY,
  STATUS_OPTIONS,
  TYPE_OPTIONS,
  SORT_OPTIONS,
  SORT_NAME,
  SORT_RATING,
  SORT_AS_ADDED,
  RECIPES_STORAGE_KEY,
} from "./constants";
import { AddRecipeForm } from "./components/AddRecipeForm";
import { RecipeFilter } from "./components/RecipeFilter";
import { RecipeList } from "./components/RecipeList";
import { EXAMPLE_RECIPES } from "./data/exampleRecipes";
import "./App.css";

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
        <p className="empty-state">
          There are no recipes that match the current filters.
        </p>
      )}

      {recipes.length === 0 ? (
        <p className="empty-state">
          There are no recipes yet. Add your first one now!
        </p>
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
                const updatedRecipe = { ...recipe, ...changes };
                return updatedRecipe.status === STATUS_WANT_TO_TRY
                  ? { ...updatedRecipe, rating: undefined }
                  : updatedRecipe;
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
