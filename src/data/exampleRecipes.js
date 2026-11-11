import { STATUS_MADE_IT, STATUS_WANT_TO_TRY } from "../constants";

export const EXAMPLE_RECIPES = [
  {
    id: 1,
    name: "Brown butter chocolate chip cookies",
    type: "cookie",
    status: STATUS_MADE_IT,
    rating: 5,
  },
  {
    id: 2,
    name: "Lemon blueberry cake",
    type: "cake",
    status: STATUS_WANT_TO_TRY,
  },
  {
    id: 3,
    name: "Apple pie with lattice crust",
    type: "pie",
    status: STATUS_MADE_IT,
    rating: 4,
  },
  {
    id: 4,
    name: "Chocolate croissants",
    type: "pastry",
    status: STATUS_WANT_TO_TRY,
  },
  { id: 5, name: "Mochi ice cream", type: "other", status: STATUS_WANT_TO_TRY },
  {
    id: 6,
    name: "banana bread",
    type: "cake",
    status: STATUS_MADE_IT,
    rating: 3,
  },
  { id: 7, name: "Snickerdoodles", type: "cookie", status: STATUS_MADE_IT },
  { id: 8, name: "Pecan pie", type: "pie", status: STATUS_MADE_IT, rating: 5 },
  {
    id: 9,
    name: "Matcha shortbread",
    type: "cookie",
    status: STATUS_WANT_TO_TRY,
  },
  {
    id: 10,
    name: "Almond croissants",
    type: "pastry",
    status: STATUS_MADE_IT,
    rating: 4,
  },
  {
    id: 11,
    name: "Red velvet cupcakes",
    type: "cake",
    status: STATUS_MADE_IT,
    rating: 2,
  },
  { id: 12, name: "Key lime pie", type: "pie", status: STATUS_WANT_TO_TRY },
  { id: 13, name: "Cinnamon rolls", type: "pastry", status: STATUS_MADE_IT },
  {
    id: 14,
    name: "Sugar cookies",
    type: "cookie",
    status: STATUS_MADE_IT,
    rating: 3,
  },
  { id: 15, name: "Sugar cookies", type: "cookie", status: STATUS_WANT_TO_TRY },
  {
    id: 16,
    name: "Tiramisu",
    type: "other",
    status: STATUS_MADE_IT,
    rating: 5,
  },
  { id: 17, name: "éclairs", type: "pastry", status: STATUS_WANT_TO_TRY },
  {
    id: 18,
    name: "Banoffee pie",
    type: "pie",
    status: STATUS_MADE_IT,
    rating: 4,
    ingredients:
      "Digestive biscuit base\n4 bananas\nCondensed milk caramel\nWhipped cream",
  },
  {
    id: 19,
    name: "Chocolate lava cakes",
    type: "cake",
    status: STATUS_WANT_TO_TRY,
    notes:
      "Saw this on a baking show.\nBake about 12 minutes so the center stays molten.\nServe straight away.",
  },
  {
    id: 20,
    name: "Cinnamon sugar churros",
    type: "pastry",
    status: STATUS_MADE_IT,
    rating: 5,
    ingredients:
      "1 cup water\n2 tbsp sugar\n1/2 tsp salt\n2 tbsp oil\n1 cup flour\nOil for frying\nCinnamon sugar for rolling",
    notes:
      "Pipe straight into the hot oil.\nRoll in cinnamon sugar while still warm.\nBetter with a chocolate dipping sauce.",
  },
  {
    id: 21,
    name: "Plain shortbread",
    type: "cookie",
    status: STATUS_WANT_TO_TRY,
    ingredients: "Butter\nSugar\nFlour",
    notes: "   ",
  },
];
