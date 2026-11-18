import { SORT_OPTIONS } from "../constants";

export function RecipeSort({ selectedSort, onSelect }) {
  return (
    <label className="field-label">
      Sort by
      <select
        name="sort-behavior"
        value={selectedSort}
        onChange={(e) => onSelect(e.target.value)}
        className="field field-single-line field-select"
      >
        {SORT_OPTIONS.map((sortOption) => (
          <option key={sortOption.value} value={sortOption.value}>
            {sortOption.label}
          </option>
        ))}
      </select>
    </label>
  );
}
