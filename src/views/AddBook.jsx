import BookForm from '../components/BookForm'

function AddBook({ editingBook, onAdd, onUpdate }) {
  return (
    <BookForm editingBook={editingBook} onAdd={onAdd} onUpdate={onUpdate} />
  )
}

export default AddBook
