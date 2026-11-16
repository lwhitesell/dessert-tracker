export function DeleteRecipeConfirmation({ recipeName, onConfirm, onCancel }) {
  return (
    <div className="delete-confirmation">
      <p className="delete-confirmation-message">
        Delete "{recipeName}"? This cannot be undone.
      </p>
      <div className="button-group">
        <button
          type="button"
          onClick={onCancel}
          className="button secondary-button"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={onConfirm}
          className="button danger-solid-button"
        >
          Delete recipe
        </button>
      </div>
    </div>
  );
}
