// BookCard displays a single book and its action buttons.
// All the data lives in App — BookCard just receives it as props and calls
// callback functions (onDelete, onStatusChange, onEdit) to trigger changes.
function BookCard({ book, onDelete, onStatusChange, onEdit }) {
  const categoryColors = {
    Business:       'bg-blue-900 text-blue-300',
    Philosophy:     'bg-purple-900 text-purple-300',
    Entrepreneurship: 'bg-amber-900 text-amber-300',
  }
  const categoryStyle = categoryColors[book.category] || 'bg-gray-800 text-gray-300'

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 flex flex-col gap-3">
      {/* Title, author, category badge */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-white font-semibold text-lg leading-tight">{book.title}</h2>
          <p className="text-gray-400 text-sm mt-0.5">{book.author}</p>
        </div>
        <span className={`text-xs font-medium px-2 py-1 rounded-full shrink-0 ${categoryStyle}`}>
          {book.category}
        </span>
      </div>

      {/* Rating stars — only for finished books */}
      {book.status === 'finished' && book.rating && (
        <div className="flex gap-0.5">
          {[1, 2, 3, 4, 5].map((star) => (
            <span key={star} className={star <= book.rating ? 'text-amber-400' : 'text-gray-700'}>
              ★
            </span>
          ))}
        </div>
      )}

      {/* Key takeaways — only for finished books with notes */}
      {book.status === 'finished' && book.takeaways && (
        <p className="text-gray-400 text-sm border-l-2 border-gray-700 pl-3 italic">
          {book.takeaways}
        </p>
      )}

      {/* Action buttons */}
      <div className="flex flex-wrap gap-2 pt-1">
        {/* Move actions — show the options that aren't the current status */}
        {book.status !== 'reading' && (
          <button
            onClick={() => onStatusChange(book.id, 'reading')}
            className="text-xs px-3 py-1.5 rounded-lg bg-gray-800 hover:bg-gray-700 text-gray-300 transition-colors"
          >
            Mark Reading
          </button>
        )}
        {book.status !== 'queue' && (
          <button
            onClick={() => onStatusChange(book.id, 'queue')}
            className="text-xs px-3 py-1.5 rounded-lg bg-gray-800 hover:bg-gray-700 text-gray-300 transition-colors"
          >
            Add to Queue
          </button>
        )}
        {book.status !== 'finished' && (
          <button
            onClick={() => onStatusChange(book.id, 'finished')}
            className="text-xs px-3 py-1.5 rounded-lg bg-gray-800 hover:bg-gray-700 text-gray-300 transition-colors"
          >
            Mark Finished
          </button>
        )}

        <div className="ml-auto flex gap-2">
          <button
            onClick={() => onEdit(book)}
            className="text-xs px-3 py-1.5 rounded-lg bg-indigo-900 hover:bg-indigo-800 text-indigo-300 transition-colors"
          >
            Edit
          </button>
          <button
            onClick={() => onDelete(book.id)}
            className="text-xs px-3 py-1.5 rounded-lg bg-red-950 hover:bg-red-900 text-red-400 transition-colors"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  )
}

export default BookCard
