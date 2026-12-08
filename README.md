# Dessert Tracker

A React app for saving dessert recipes I want to try, rating the ones I've made, and filtering and sorting my collection.

**Why I'm building this:** to practice React by building something I actually enjoy. The goal is learning, so I'm writing the code myself.

---

## Status

- **Version 1:** done.
- **Version 2:** done.
- **Version 3:** planned. This is the "make it a real, usable app" round.

---

## Tech

- **React** (plain JavaScript, not TypeScript)
- **Vite** for the dev server and build tooling
- **Plain CSS** (no UI library)
- **Data:** React state; saving across refreshes comes in v2

---

## Version 1 Requirements

### Adding a recipe

- [x] Add a recipe with a name, a type, and a status ("want to try" or "made it")
- [x] An empty name is not allowed
- [x] After adding, the form clears and the new recipe appears in the list

### Viewing recipes

- [x] All recipes appear in a list showing name, type, status, and rating (if any)
- [x] When there are no recipes, or none match the current filters, show a friendly message instead of a blank space

### Rating

- [x] Only "made it" recipes can be rated, from 1 to 5
- [x] A rating can be changed later
- [x] "Want to try" recipes show no rating controls at all

### Changing status

- [x] A "want to try" recipe can be marked as "made it" after the fact

### Deleting

- [x] Any recipe can be deleted

### Filtering

- [x] Filter by type
- [x] Filter by status
- [x] Both filters work together (e.g. "cookies I've made")
- [x] There is a way to clear the filters and see everything

---

## Version 1 Acceptance Checklist

1. [x] I can add three recipes of different types and statuses
2. [x] Filtering by "cookie" shows only cookies, and adding "made it" narrows it further
3. [x] I can rate a made recipe, change the rating, and see it update
4. [x] Marking a "want to try" recipe as made unlocks rating on it
5. [x] Deleting a recipe removes only that recipe, even if two have the same name
6. [x] Changing a filter never loses or alters my actual recipes
7. [x] Adding or deleting while a filter is active behaves sensibly
8. [x] Deleting every recipe shows only the "add your first one" message
9. [x] Filtering to something with no matches shows only the no-match message

---

## Version 2 Requirements

### 1. Stats

- [x] Shows how many recipes I've made and how many are still "want to try"
- [x] Updates immediately when a recipe is added, deleted, or marked as made
- [x] Shows sensible numbers when there are no recipes

### 2. Sorting

- [x] Sort by name (A to Z) and by rating (highest first), plus the original "as added" order
- [x] Only one sort is active at a time
- [x] Sorting works together with the filters
- [x] Unrated recipes land somewhere defined and consistent
- [x] Name sorting ignores upper and lower case
- [x] Switching back to "as added" restores the original order
- [x] A newly added recipe appears in the right position for the active sort
- [x] Sorting never loses or alters recipes

### 3. Editing a recipe

- [x] Name and type can be edited after creation
- [x] The same validation as adding applies, including whitespace-only names
- [x] The user can cancel without changing anything
- [x] Editing keeps the recipe's id, status, and rating
- [x] Editing while a filter is on behaves sensibly (e.g. changing a type so it no longer matches)

### 4. Saving across refreshes

- [x] Recipes are still there after a refresh or closing the tab
- [x] Add, delete, rating, status changes, and edits are all saved
- [x] First visit with nothing saved shows what I decide (sample recipes or an empty list)
- [x] If I delete everything and refresh, it stays empty and the samples don't come back
- [x] Unreadable or corrupted saved data doesn't crash the app

### 5. Ingredients and notes

- [x] A recipe can have optional ingredients and free-text notes
- [x] They're hidden by default and can be expanded
- [x] Recipes without them (including older saved ones) still display correctly

### 6. Theme

- [x] A consistent palette (a cozy Stardew-style one, maybe)
- [x] Text is readable against its background
- [x] The layout works at phone width
- [x] Every control can be used by keyboard, and focus is visible
- No functional changes.

### Cross-cutting

- [x] Every v1 acceptance item still passes
- [x] No warnings or errors in the browser console
- [x] Each feature is its own commit

---

## Version 3 Requirements

The goal: stop being a demo and become something I'd actually use, while practicing the second half of React (reducers, context, custom hooks, tests, fetching data).

### 1. Start empty, with optional samples

- [ ] A first visit with nothing saved shows an empty list, not the example recipes
- [ ] The empty state has a "Load sample recipes" button
- [ ] The button only shows when the list is completely empty
- [ ] Loading adds the samples, and afterward the button is gone
- [ ] Deleting everything and refreshing stays empty, and the button is available again
- [ ] Recipes someone already saved are never replaced
- [ ] No duplicate ids or React key warnings after loading the samples

### 2. Export and import

- [ ] "Export" downloads all recipes (not only the filtered ones) as a `.json` file with the date in its name
- [ ] The file includes everything: ratings, ingredients, and notes
- [ ] "Import" lets me choose a `.json` file
- [ ] Importing replaces the current list, after a confirmation that says how many recipes will be replaced
- [ ] A bad file is rejected with a clear message and changes nothing: not JSON, not a list, items missing an id, name, type, or status, or unknown type or status values
- [ ] Exporting and then importing gives back identical data
- [ ] Imported recipes are still there after a refresh

### 3. Clear all

- [ ] A "Clear all recipes" button, shown only when there are recipes
- [ ] It asks for confirmation, then empties the list
- [ ] The empty list persists after a refresh

### 4. Reducer and context

- [ ] One reducer function handles every change: add, delete, mark as made, rate, edit, load samples, replace all (import), and clear
- [ ] The reducer is a pure function in its own file
- [ ] Context provides the recipes and `dispatch`, so handlers are no longer passed down through props
- [ ] Every earlier acceptance item still passes

### 5. A custom hook for saving

- [ ] Loading and saving to `localStorage` live in a custom hook in its own file
- [ ] `App` no longer contains the storage code
- [ ] The same protections remain: missing, broken, and wrong-shaped saved data

### 6. Tests

- [ ] A test runner is set up, and one command runs everything
- [ ] Reducer tests: add, delete, edit keeps the id and rating, a rating is removed when a recipe goes back to "want to try"
- [ ] Loader tests: nothing saved, broken text, valid text that isn't a list
- [ ] Component tests: a whitespace-only name is rejected, the two filters combine, the empty states show correctly

### 7. Dessert ideas from an API

- [ ] Pick a free recipe API (check its current docs first)
- [ ] A search box that shows results
- [ ] Loading, error, and no-results states
- [ ] An outdated response never overwrites a newer search
- [ ] "Add to my list" puts an idea into the recipe list as "want to try"

### Cross-cutting

- [ ] Every v1 and v2 acceptance item still passes
- [ ] No warnings or errors in the browser console
- [ ] Each feature is its own commit

**Suggested order:** 1, 2, 3 (visible improvements), then 4 and 5 (the refactors, with the earlier features as a safety net), then 6, then 7, then 8.

### Ideas for later

- Recipe detail pages with React Router, with filters kept in the URL
- Converting the project to TypeScript
- Undo after deleting
- Dark mode by swapping the color variables
- A shopping list built from the ingredients of the recipes I want to try

---

## Decisions Made So Far

- Each recipe has an id, a name, a type, a status, and optionally a rating (a number from 1 to 5; no rating means unrated), ingredients, and notes.
- The id is created once, when the recipe is submitted, and never changes.
- Stored values for type and status are short ids (like `cookie` and `made-it`). Labels are only for display, and both come from option lists defined once.
- Filters: within one filter, a recipe matches if it has any selected value. Across the two filters, it must match both. An empty selection means no restriction.
- Recipes and both filter selections live in `App`. Child components report what the user did through props, and `App` decides how the data changes.
- The visible list is calculated while rendering from the full list and the selections. Nothing filtered is stored.
- Only made recipes can have a rating. Setting a recipe back to "want to try" removes its rating, and that rule lives in `App`'s edit handler.
- The edit form owns the name, type, status, ingredients, and notes. It never touches the id or the rating.
- Stats count all recipes and ignore the filters.
- Sorting applies after filtering, works on a copy, and puts unrated recipes last when sorting by rating.
- Ingredients and notes show in one collapsed "Details" section on each recipe.
- Saved recipes live in localStorage. Missing, broken, or wrong-shaped saved data falls back to an empty list. A saved empty list stays empty.
- The app starts empty. Sample recipes load only from a button in the empty state, so they can never replace saved recipes.
- Palette (dusty rose and sage): background `#eedce0`, surface `#f9f1f3`, text `#40292f`, primary `#4f7a6a`, danger `#a8483c`.

---

## Project Files at a Glance

- `index.html`: provides the empty root `div` and loads `main.jsx`. Rarely touched.
- `src/main.jsx`: mounts `App` into the root `div`. Rarely touched.
- `src/App.jsx`: owns the recipes, the filter and sort state, and the handlers.
- `src/components/`: AddRecipeForm, EditRecipeForm, RecipeFormFields (the fields both forms share), RecipeList, RecipeRating, DeleteRecipeConfirmation, RecipeFilter, RecipeSort.
- `src/constants.js`: status, type, sort, and rating options, plus the storage key.
- `src/data/exampleRecipes.js`: the sample recipes.
- `src/index.css` and `src/App.css`: the palette variables and all styles.

-
