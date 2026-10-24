# Dessert Tracker

A React app for saving dessert recipes I want to try, rating the ones I've made, and filtering and sorting my collection.

**Why I'm building this:** to practice React by building something I actually enjoy. The goal is learning, so I'm writing the code myself.

---

## Status

- **Version 1:** feature-complete. Acceptance run still to do (see below).
- **Version 2:** in progress, starting with stats.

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

1. [ ] I can add three recipes of different types and statuses
2. [ ] Filtering by "cookie" shows only cookies, and adding "made it" narrows it further
3. [ ] I can rate a made recipe, change the rating, and see it update
4. [ ] Marking a "want to try" recipe as made unlocks rating on it
5. [ ] Deleting a recipe removes only that recipe, even if two have the same name
6. [ ] Changing a filter never loses or alters my actual recipes
7. [ ] Adding or deleting while a filter is active behaves sensibly
8. [ ] Deleting every recipe shows only the "add your first one" message
9. [ ] Filtering to something with no matches shows only the no-match message

---

## Version 2 Requirements

### 1. Stats

- [ ] Shows how many recipes I've made and how many are still "want to try"
- [ ] Updates immediately when a recipe is added, deleted, or marked as made
- [ ] Shows sensible numbers when there are no recipes
- **Decide:** do the counts cover all recipes or only the filtered ones? The display should say which.

### 2. Sorting

- [ ] Sort by name (A to Z) and by rating (highest first), plus the original "as added" order
- [ ] Only one sort is active at a time
- [ ] Sorting works together with the filters
- [ ] Unrated recipes land somewhere defined and consistent
- [ ] Name sorting ignores upper and lower case
- [ ] Switching back to "as added" restores the original order
- [ ] A newly added recipe appears in the right position for the active sort
- [ ] Sorting never loses or alters recipes

### 3. Editing a recipe

- [ ] Name and type can be edited after creation
- [ ] The same validation as adding applies, including whitespace-only names
- [ ] The user can cancel without changing anything
- [ ] Editing keeps the recipe's id, status, and rating
- [ ] Editing while a filter is on behaves sensibly (e.g. changing a type so it no longer matches)
- **Decide:** can several recipes be in edit mode at once?

### 4. Saving across refreshes

- [ ] Recipes are still there after a refresh or closing the tab
- [ ] Add, delete, rating, status changes, and edits are all saved
- [ ] First visit with nothing saved shows what I decide (sample recipes or an empty list)
- [ ] If I delete everything and refresh, it stays empty and the samples don't come back
- [ ] Unreadable or corrupted saved data doesn't crash the app
- **Decide:** do filters and the sort choice persist, or reset?

### 5. Ingredients and notes

- [ ] A recipe can have optional ingredients and free-text notes
- [ ] They're hidden by default and can be expanded
- [ ] Recipes without them (including older saved ones) still display correctly
- **Decide:** can they be set only when adding, or also when editing?

### 6. Theme

- [ ] A consistent palette (a cozy Stardew-style one, maybe)
- [ ] Text is readable against its background
- [ ] The layout works at phone width
- [ ] Every control can be used by keyboard, and focus is visible
- No functional changes.

### Cross-cutting

- [ ] Every v1 acceptance item still passes
- [ ] No warnings or errors in the browser console
- [ ] Each feature is its own commit

**Suggested order:** stats, sorting, saving, editing, ingredients and notes, theme.

---

## Decisions Made So Far

- Each recipe has an id, a name, a type, a status, and an optional rating (a number from 1 to 5; no rating means unrated).
- The id is created once, when the recipe is submitted, and never changes.
- Stored values for type and status are short ids (like `cookie` and `made-it`). Labels are only for display, and both come from option lists defined once.
- Filters: within one filter, a recipe matches if it has any selected value. Across the two filters, it must match both. An empty selection means no restriction.
- Recipes and both filter selections live in `App`. Child components report what the user did through props, and `App` decides how the data changes.
- The visible list is calculated while rendering from the full list and the selections. Nothing filtered is stored.

---

## Concepts This Project Should Teach Me

Check these off when I've hit them in real code and can explain them in my own words.

- [ ] Props and passing data down
- [ ] State, and why updating it triggers a render
- [ ] State as a snapshot
- [ ] Never mutating state: always producing a new array, object, or Set
- [ ] Keys in lists, and why they must be stable
- [ ] Controlled inputs (text, select, radio, checkbox)
- [ ] Conditional rendering
- [ ] Derived data: computing lists and counts during render instead of storing extra state
- [ ] Deciding where state should live
- [ ] Passing handler functions down so children can report changes up
- [ ] Hook rules (top level, same order every render)
- [ ] Passing a function versus calling it
- [ ] Sorting without changing the original array
- [ ] `useEffect` and browser storage (for saving)

---

## Rules for Myself

- Get it working ugly first. **Style last.**
- Build **one requirement at a time** and test it before moving on.
- When stuck, write down **what I expected vs. what actually happened** before asking for help.
- Ask for hints, not answers.
- Commit to Git after each working feature.

---

## Setup and Git Checklist

- [x] Node.js installed
- [x] Vite React project created and running
- [x] Starter demo removed, page title and favicon updated
- [x] `git init`, with `node_modules` ignored
- [x] First commit made
- [ ] (Optional) Repo pushed to GitHub

---

## Project Files at a Glance

- `index.html`: provides the empty root `div` and loads `main.jsx`. Rarely touched.
- `src/main.jsx`: mounts `App` into the root `div`. Rarely touched.
- `src/App.jsx` and components below it: where the real work happens.

---

## Build Log

| Date | What I did | What I learned |
| ---- | ---------- | -------------- |
|      |            |                |

## Bugs I've Hit and What They Turned Out to Be

Write each one in my own words. Good material for interviews.

| Symptom | Cause | How I found it |
| ------- | ----- | -------------- |
|         |       |                |

---

## Questions to Bring Back

-
