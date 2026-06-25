import { useState } from 'react'
import StarRating from './StarRating'

const CATEGORIES = ['Business', 'Philosophy', 'Entrepreneurship', 'Biography', 'Science', 'Other']
const STATUSES   = [
  { value: 'reading',  label: 'Currently Reading' },
  { value: 'queue',    label: 'Queue' },
  { value: 'finished', label: 'Finished' },
]

// Empty form state used when adding a new book.
const emptyForm = {
  title:     '',
  author:    '',
  category:  'Business',
  status:    'queue',
  rating:    0,
  takeaways: '',
}

// BookForm handles both adding a new book and editing an existing one.
// When editingBook is provided, it pre-fills the fields with that book's data.
// On submit it calls either onAdd (new book) or onUpdate (existing book).
function BookForm({ editingBook, onAdd, onUpdate }) {
  // If we're editing, start the form with the existing book's values.
  // If we're adding, start with the empty defaults.
  const [form, setForm] = useState(editingBook ?? emptyForm)

  const isEditing = editingBook != null

  // Generic change handler for text inputs and selects.
  // e.target.name maps directly to the matching field in our form object.
  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!form.title.trim() || !form.author.trim()) return

    if (isEditing) {
      onUpdate(form)
    } else {
      onAdd(form)
    }
  }

  const inputClass =
    'w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-gray-100 placeholder-gray-500 focus:outline-none focus:border-indigo-500 transition-colors'
  const labelClass = 'block text-sm font-medium text-gray-300 mb-1.5'

  return (
    <form onSubmit={handleSubmit} className="max-w-xl space-y-5">
      <h2 className="text-lg font-semibold text-white">
        {isEditing ? 'Edit Book' : 'Add New Book'}
      </h2>

      <div>
        <label className={labelClass}>Title</label>
        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Book title"
          className={inputClass}
          required
        />
      </div>

      <div>
        <label className={labelClass}>Author</label>
        <input
          name="author"
          value={form.author}
          onChange={handleChange}
          placeholder="Author name"
          className={inputClass}
          required
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Category</label>
          <select name="category" value={form.category} onChange={handleChange} className={inputClass}>
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>

        <div>
          <label className={labelClass}>Status</label>
          <select name="status" value={form.status} onChange={handleChange} className={inputClass}>
            {STATUSES.map((s) => (
              <option key={s.value} value={s.value}>{s.label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Rating and takeaways only appear when status is "finished" */}
      {form.status === 'finished' && (
        <>
          <div>
            <label className={labelClass}>Rating</label>
            <StarRating value={form.rating} onChange={(val) => setForm((prev) => ({ ...prev, rating: val }))} />
          </div>

          <div>
            <label className={labelClass}>Key Takeaways</label>
            <textarea
              name="takeaways"
              value={form.takeaways}
              onChange={handleChange}
              placeholder="What did you take away from this book?"
              rows={3}
              className={`${inputClass} resize-none`}
            />
          </div>
        </>
      )}

      <button
        type="submit"
        className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded-lg transition-colors"
      >
        {isEditing ? 'Save Changes' : 'Add Book'}
      </button>
    </form>
  )
}

export default BookForm
