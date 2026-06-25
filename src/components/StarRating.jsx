// StarRating is a controlled component — it doesn't hold its own state.
// The parent (BookForm) tells it what the current value is,
// and StarRating calls onChange when the user clicks a star.
function StarRating({ value, onChange }) {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => onChange(star)}
          className={`text-2xl transition-colors ${
            star <= value ? 'text-amber-400' : 'text-gray-600 hover:text-amber-300'
          }`}
        >
          ★
        </button>
      ))}
    </div>
  )
}

export default StarRating
