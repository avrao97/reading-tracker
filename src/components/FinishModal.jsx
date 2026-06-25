import { useState } from 'react'
import StarRating from './StarRating'

// Pops up when the user clicks "Mark Finished" on a book card.
// Lets them enter a rating and takeaways before the book moves to Finished.
function FinishModal({ book, onConfirm, onCancel }) {
  const [rating, setRating] = useState(0)
  const [takeaways, setTakeaways] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    onConfirm({ rating, takeaways })
  }

  return (
    // Dark overlay behind the modal
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 px-4">
      <div className="bg-gray-900 border border-gray-700 rounded-2xl p-6 w-full max-w-md">
        <h2 className="text-white font-semibold text-lg mb-1">Finished "{book.title}"</h2>
        <p className="text-gray-400 text-sm mb-5">Add a rating and your key takeaway before moving it to Finished.</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">Rating</label>
            <StarRating value={rating} onChange={setRating} />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">Key Takeaways <span className="text-gray-500">(optional)</span></label>
            <textarea
              value={takeaways}
              onChange={(e) => setTakeaways(e.target.value)}
              placeholder="What did you take away from this book?"
              rows={3}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-gray-100 placeholder-gray-500 focus:outline-none focus:border-indigo-500 transition-colors resize-none"
            />
          </div>

          <div className="flex gap-3 pt-1">
            <button
              type="submit"
              className="flex-1 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded-lg transition-colors"
            >
              Mark as Finished
            </button>
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 py-2.5 bg-gray-800 hover:bg-gray-700 text-gray-300 font-medium rounded-lg transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default FinishModal
