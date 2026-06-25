import BookCard from '../components/BookCard'
import EmptyState from '../components/EmptyState'

function Finished({ books, onDelete, onStatusChange, onEdit }) {
  if (books.length === 0) {
    return <EmptyState message="No finished books yet. Keep reading!" />
  }

  return (
    <div className="grid gap-4">
      {books.map((book) => (
        <BookCard
          key={book.id}
          book={book}
          onDelete={onDelete}
          onStatusChange={onStatusChange}
          onEdit={onEdit}
        />
      ))}
    </div>
  )
}

export default Finished
