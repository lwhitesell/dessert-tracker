# Dessert Tracker

A React app for saving dessert recipes I want to try, rating the ones I've made, and filtering my collection by type and status.

**Why I'm building this:** to practice React by building something I actually enjoy. The goal is learning, so I'm writing the code myself.

---

## Tech

- **React** (plain JavaScript, not TypeScript)
- **Vite** for the dev server and build tooling
- **Plain CSS** (no UI library)
- **Data:** React state only for version 1 (lost on refresh, and that's fine for now)

---

## Version 1: Requirements

### Adding a recipe

- [ ] Add a recipe with a **name**, a **type** (cookie, cake, pastry, pie, etc.), and a **status** ("want to try" or "made it")
- [ ] An empty name is not allowed
- [ ] After adding, the form clears and the new recipe appears in the list

### Viewing recipes

- [ ] All recipes appear in a list showing name, type, status, and rating (if any)
- [ ] When there are no recipes, or none match the current filters, show a friendly message instead of a blank space

### Rating

- [ ] Only "made it" recipes can be rated, from 1 to 5
- [ ] A rating can be changed later
- [ ] "Want to try" recipes show no rating controls at all

### Changing status

- [ ] A "want to try" recipe can be marked as "made it" after the fact

### Deleting

- [ ] Any recipe can be deleted

### Filtering

- [ ] Filter by type
- [ ] Filter by status
- [ ] Both filters work together (e.g. "cookies I've made")
- [ ] There is a way to clear the filters and see everything

---

## Acceptance Checklist (is v1 done?)

1. [ ] I can add three recipes of different types and statuses
2. [ ] Filtering by "cookie" shows only cookies, and adding "made it" narrows it further
3. [ ] I can rate a made recipe, change the rating, and see it update
4. [ ] Marking a "want to try" recipe as made unlocks rating on it
5. [ ] Deleting a recipe removes only that recipe, even if two have the same name
6. [ ] Changing a filter never loses or alters my actual recipes
7. [ ] Adding or deleting while a filter is active behaves sensibly

Items 5 to 7 are the tricky ones, and where the concepts from the docs will show up.

---

## Version 2: Stretch Goals (only after v1 passes)

- [ ] Ingredients and notes per recipe
- [ ] Sort by rating or name
- [ ] "Surprise me" button that picks a random want-to-try recipe
- [ ] Stats: how many I've made, average rating
- [ ] Recipes survive a page refresh
- [ ] Edit a recipe's name or type after creating it
- [ ] A theme I love (cozy Stardew-style palette?)

---

## Data Notes

- Each recipe needs an **id that stays the same for its whole life**.
- Open question to answer myself before building the form: **where and when should an id be created**, given there's no database handing them out? (Think about what the docs said about keys, and about doing things during rendering.)
- A JSON file is not where live data goes. Browser code can't write to files. Persistence, when I get there, comes from browser storage.

---

## Concepts This Project Should Teach Me

Check these off when I've hit them in real code and can explain them in my own words.

- [ ] Props and passing data down
- [ ] State, and why updating it triggers a render
- [ ] State as a snapshot (why a value doesn't change right after calling a set function)
- [ ] Never mutating state: always producing a new array or object
- [ ] Keys in lists, and why they must be stable
- [ ] Controlled inputs
- [ ] Conditional rendering
- [ ] Derived data: computing filtered lists during render instead of storing extra state
- [ ] Deciding where state should live
- [ ] Passing handler functions down so children can report changes up
- [ ] Hook rules (top level, same order every render)

---

## Rules for Myself

- Get it working ugly first. **Style last.**
- Build **one requirement at a time** and test it before moving on.
- When stuck, write down **what I expected vs. what actually happened** before asking for help.
- Ask for hints, not answers.
- Commit to Git after each working requirement.

---

## Project Setup Checklist

- [ ] Node.js installed
- [ ] Vite React project created
- [ ] Dev server running and the starter page visible
- [ ] Found the `createRoot(...).render(...)` line in `main.jsx`
- [ ] Removed the starter demo (counter, logos, default CSS) and removed any imports that pointed at them
- [ ] `App` renders a simple heading with no console errors
- [ ] Page title and favicon updated in `index.html`
- [ ] First Git commit made as a known-good starting point

---

## Project Files at a Glance

- `index.html`: provides the empty root `div` and loads `main.jsx`. Rarely touched.
- `src/main.jsx`: mounts `App` into the root `div`. Rarely touched.
- `src/App.jsx` and components below it: where the real work happens.

---

## Build Log

Notes to future me: what I built, what broke, what I learned.

| Date | What I did | What I learned |
| ---- | ---------- | -------------- |
|      |            |                |

---

## Questions to Bring Back

-
