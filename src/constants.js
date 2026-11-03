export const EMPTY_RECIPE = {
  name: "",
  type: "",
  status: "",
  ingredients: "",
  notes: "",
};

export const STATUS_WANT_TO_TRY = "want-to-try";
export const STATUS_MADE_IT = "made-it";

export const STATUS_OPTIONS = [
  { value: STATUS_WANT_TO_TRY, label: "Want to try" },
  { value: STATUS_MADE_IT, label: "Made it" },
];

export const TYPE_OPTIONS = [
  { value: "cookie", label: "Cookie" },
  { value: "cake", label: "Cake" },
  { value: "pie", label: "Pie" },
  { value: "pastry", label: "Pastry" },
  { value: "other", label: "Other" },
];

export const SORT_AS_ADDED = "as-needed";
export const SORT_NAME = "name";
export const SORT_RATING = "rating";

export const SORT_OPTIONS = [
  { value: SORT_AS_ADDED, label: "As Added" },
  { value: SORT_NAME, label: "Name (A to Z)" },
  { value: SORT_RATING, label: "Rating (hight to low)" },
];

export const RECIPE_RATINGS = [1, 2, 3, 4, 5];

export const RECIPES_STORAGE_KEY = "dessert-tracker-recipes";
