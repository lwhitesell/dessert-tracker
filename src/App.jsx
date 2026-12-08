import { useEffect, useState } from "react";
import {
  STATUS_MADE_IT,
  STATUS_WANT_TO_TRY,
  STATUS_OPTIONS,
  TYPE_OPTIONS,
  SORT_NAME,
  SORT_RATING,
  SORT_AS_ADDED,
  RECIPES_STORAGE_KEY,
} from "./constants";
import { AddRecipeForm } from "./components/AddRecipeForm";
import { RecipeFilter } from "./components/RecipeFilter";
import { RecipeList } from "./components/RecipeList";
import { EXAMPLE_RECIPES } from "./data/exampleRecipes";
import { RecipeSort } from "./components/RecipeSort";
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
      console.error("Unable to load data.", error);
    }

    return [];
  });

  const [selectedStatusFilters, setSelectedStatusFilters] = useState(new Set());
  const [selectedTypeFilters, setSelectedTypeFilters] = useState(new Set());
  const [selectedSort, setSelectedSort] = useState(SORT_AS_ADDED);

  // Save recipes to localStorage whenever they change, so they're still there after a refresh.
  useEffect(() => {
    try {
      localStorage.setItem(RECIPES_STORAGE_KEY, JSON.stringify(recipes));
    } catch (error) {
      console.error("Unable to save data.", error);
    }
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

  function toggleFilter(filterValue, setFilters) {
    setFilters((prevFilters) => {
      const newFilters = new Set(prevFilters);

      if (prevFilters.has(filterValue)) {
        newFilters.delete(filterValue);
      } else {
        newFilters.add(filterValue);
      }
      return newFilters;
    });
  }

  function updateRecipe(recipeId, changes) {
    const updatedRecipes = recipes.map((recipe) => {
      if (recipe.id === recipeId) {
        return { ...recipe, ...changes };
      } else {
        return recipe;
      }
    });
    setRecipes(updatedRecipes);
  }

  return (
    <main className="main">
      <h1 className="page-header">Dessert Tracker</h1>
      <div className="recipe-stats-container">
        <span className="recipe-stat-card">
          Recipes made
          <span className="recipe-stat">{recipesMade.length}</span>
        </span>
        <span className="recipe-stat-card">
          Recipes to try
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
            legend="Filter by Status"
            name="status-filter"
            filters={STATUS_OPTIONS}
            selections={selectedStatusFilters}
            onFilterUpdate={(filterValue) =>
              toggleFilter(filterValue, setSelectedStatusFilters)
            }
          />
          <RecipeFilter
            legend="Filter by Type"
            name="type-filter"
            filters={TYPE_OPTIONS}
            selections={selectedTypeFilters}
            onFilterUpdate={(filterValue) =>
              toggleFilter(filterValue, setSelectedTypeFilters)
            }
          />
          <div className="sort-row">
            <RecipeSort
              selectedSort={selectedSort}
              onSelect={setSelectedSort}
            />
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
        <div className="empty-state">
          <p>There are no recipes yet. Add your first one now!</p>
          <button
            type="button"
            onClick={() => setRecipes(EXAMPLE_RECIPES)}
            className="button secondary-button"
          >
            Load sample recipes
          </button>
        </div>
      ) : (
        <RecipeList
          recipes={sortedRecipes}
          onDelete={(recipeId) => {
            setRecipes(recipes.filter((recipe) => recipe.id !== recipeId));
          }}
          onStatusUpdate={(recipeId) =>
            updateRecipe(recipeId, { status: STATUS_MADE_IT })
          }
          onRatingChange={(recipeId, rating) =>
            updateRecipe(recipeId, { rating: rating })
          }
          onRecipeEdit={(recipeId, changes) => {
            const finalChanges =
              changes.status === STATUS_WANT_TO_TRY
                ? { ...changes, rating: undefined }
                : changes;

            updateRecipe(recipeId, finalChanges);
          }}
        />
      )}
    </main>
  );
}

export default App;
