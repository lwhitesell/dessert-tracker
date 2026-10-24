/**
    [ ] Sort by name (A to Z) and by rating (highest first), plus the original "as added" order
    [ ] Only one sort is active at a time
    [ ] Sorting works together with the filters
    [ ] Unrated recipes land somewhere defined and consistent
    [ ] Name sorting ignores upper and lower case
    [ ] Switching back to "as added" restores the original order
    [ ] A newly added recipe appears in the right position for the active sort
    [ ] Sorting never loses or alters recipes
 */

import { useState } from "react";
import {
  STATUS_MADE_IT,
  STATUS_WANT_TO_TRY,
  STATUS_OPTIONS,
  TYPE_OPTIONS,
  RECIPE_RATINGS,
} from "./constants";
import { EXAMPLE_RECIPES } from "./data/exampleRecipes";

function AddRecipeForm({ onFormSubmit }) {
  const [newRecipe, setNewRecipe] = useState({
    name: "",
    type: "",
    status: "",
  });

  function handleNameChange(e) {
    setNewRecipe({ ...newRecipe, name: e.target.value });
  }

  function handleTypeChange(e) {
    setNewRecipe({ ...newRecipe, type: e.target.value });
  }

  function handleStatusChange(e) {
    setNewRecipe({ ...newRecipe, status: e.target.value });
  }

  function handleFormSubmit(e) {
    e.preventDefault();

    if (newRecipe.name.trim().length === 0) {
      alert("Please enter a name");
      return;
    }

    const newRecipeId = crypto.randomUUID();
    onFormSubmit({ id: newRecipeId, ...newRecipe });
    setNewRecipe({ name: "", status: "", type: "" });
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
      <button type="submit">Submit</button>
    </form>
  );
}

function RecipeList({ recipes, onDelete, onStatusUpdate, onRatingChange }) {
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

      {recipe.status === STATUS_MADE_IT && (
        <RecipeRating
          onRatingChange={onRatingChange}
          recipeId={recipe.id}
          rating={recipe.rating}
        />
      )}
      <button type="button" onClick={() => onDelete(recipe.id)}>
        Delete
      </button>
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
  const [recipes, setRecipes] = useState(EXAMPLE_RECIPES);

  const [selectedStatusFilters, setSelectedStatusFilters] = useState(new Set());
  const [selectedTypeFilters, setSelectedTypeFilters] = useState(new Set());

  const visibleRecipes = recipes.filter((recipe) => {
    return (
      (selectedStatusFilters.size === 0 ||
        selectedStatusFilters.has(recipe.status)) &&
      (selectedTypeFilters.size === 0 || selectedTypeFilters.has(recipe.type))
    );
  });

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
          recipes={visibleRecipes}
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
        />
      )}
    </>
  );
}

export default App;
