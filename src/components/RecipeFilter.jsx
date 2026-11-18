export function RecipeFilter({
  legend,
  name,
  filters,
  selections,
  onFilterUpdate,
}) {
  function handleFilterUpdate(e) {
    onFilterUpdate(e.target.value);
  }

  const filterInputs = filters.map((filter) => (
    <label key={filter.value} className="option-label">
      <input
        type="checkbox"
        name={name}
        onChange={handleFilterUpdate}
        value={filter.value}
        checked={selections.has(filter.value)}
        className="field-option"
      />
      {filter.label}
    </label>
  ));

  return (
    <fieldset className="fieldset filter-fieldset">
      <legend className="field-label legend">{legend}</legend>
      <div className="field-options">{filterInputs}</div>
    </fieldset>
  );
}
