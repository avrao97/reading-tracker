import { useState } from 'react'
import useLocalStorage from './hooks/useLocalStorage'
import sampleBooks from './data/sampleBooks'
import Nav from './components/Nav'
import FinishModal from './components/FinishModal'
import CurrentlyReading from './views/CurrentlyReading'
import Queue from './views/Queue'
import Finished from './views/Finished'
import AddBook from './views/AddBook'

function App() {
  const [books, setBooks] = useLocalStorage('reading-tracker-books', sampleBooks)
  const [activeView, setActiveView] = useState('reading')
  const [editingBook, setEditingBook] = useState(null)

  // When the user clicks "Mark Finished", we store the book here so the modal
  // knows which book it's for. null means the modal is closed.
  const [finishingBook, setFinishingBook] = useState(null)

  const readingBooks  = books.filter((b) => b.status === 'reading')
  const queueBooks    = books.filter((b) => b.status === 'queue')
  const finishedBooks = books.filter((b) => b.status === 'finished')

  function handleDelete(id) {
    setBooks(books.filter((b) => b.id !== id))
  }

  // For any status change that isn't "finished", update immediately.
  // For "finished", open the modal instead so the user can add rating + takeaways.
  function handleStatusChange(id, newStatus) {
    if (newStatus === 'finished') {
      const book = books.find((b) => b.id === id)
      setFinishingBook(book)
    } else {
      setBooks(books.map((b) =>
        b.id === id ? { ...b, status: newStatus } : b
      ))
    }
  }

  // Called when the user submits the Finish modal.
  function handleFinishConfirm({ rating, takeaways }) {
    setBooks(books.map((b) =>
      b.id === finishingBook.id
        ? { ...b, status: 'finished', rating, takeaways }
        : b
    ))
    setFinishingBook(null)
    setActiveView('finished')
  }

  function handleEdit(book) {
    setEditingBook(book)
    setActiveView('add')
  }

  function handleAddBook(newBook) {
    setBooks([...books, { ...newBook, id: Date.now(), createdAt: Date.now() }])
    setActiveView(newBook.status === 'reading' ? 'reading' : newBook.status === 'queue' ? 'queue' : 'finished')
    setEditingBook(null)
  }

  function handleUpdateBook(updatedBook) {
    setBooks(books.map((b) => b.id === updatedBook.id ? updatedBook : b))
    setActiveView(updatedBook.status === 'reading' ? 'reading' : updatedBook.status === 'queue' ? 'queue' : 'finished')
    setEditingBook(null)
  }

  function handleNavChange(view) {
    setActiveView(view)
    if (view !== 'add') setEditingBook(null)
  }

  const sharedProps = { onDelete: handleDelete, onStatusChange: handleStatusChange, onEdit: handleEdit }

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      <header className="px-6 py-4 border-b border-gray-800">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <h1 className="text-xl font-semibold tracking-tight">Reading Tracker</h1>
          <span className="text-xs text-gray-600">{books.length} book{books.length !== 1 ? 's' : ''}</span>
        </div>
      </header>

      <Nav
        activeView={activeView}
        setActiveView={handleNavChange}
        counts={{ reading: readingBooks.length, queue: queueBooks.length, finished: finishedBooks.length }}
      />

      <main className="max-w-4xl mx-auto px-6 py-8">
        {activeView === 'reading'  && <CurrentlyReading books={readingBooks} {...sharedProps} />}
        {activeView === 'queue'    && <Queue books={queueBooks} {...sharedProps} />}
        {activeView === 'finished' && <Finished books={finishedBooks} {...sharedProps} />}
        {activeView === 'add'      && (
          <AddBook
            editingBook={editingBook}
            onAdd={handleAddBook}
            onUpdate={handleUpdateBook}
          />
        )}
      </main>

      {/* Modal renders on top of everything when finishingBook is set */}
      {finishingBook && (
        <FinishModal
          book={finishingBook}
          onConfirm={handleFinishConfirm}
          onCancel={() => setFinishingBook(null)}
        />
      )}
    </div>
  )
}

export default App
