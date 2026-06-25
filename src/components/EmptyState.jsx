// Shown when a view has no books to display.
function EmptyState({ message }) {
  return (
    <div className="text-center py-20">
      <p className="text-gray-500 text-lg">{message}</p>
    </div>
  )
}

export default EmptyState
