// Nav renders the four tab buttons at the top of the app.
// counts is an object with the number of books in each status, used for the badge.
function Nav({ activeView, setActiveView, counts }) {
  const tabs = [
    { id: 'reading',  label: 'Currently Reading', count: counts.reading },
    { id: 'queue',    label: 'Queue',              count: counts.queue },
    { id: 'finished', label: 'Finished',           count: counts.finished },
    { id: 'add',      label: '+ Add Book',         count: null },
  ]

  return (
    <nav className="border-b border-gray-800 px-6">
      <div className="flex gap-1 max-w-4xl mx-auto overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveView(tab.id)}
            className={`flex items-center gap-2 px-4 py-3 text-sm font-medium whitespace-nowrap transition-colors border-b-2 -mb-px ${
              activeView === tab.id
                ? 'border-indigo-500 text-indigo-400'
                : 'border-transparent text-gray-400 hover:text-gray-200'
            }`}
          >
            {tab.label}
            {tab.count != null && (
              <span className={`text-xs px-1.5 py-0.5 rounded-full ${
                activeView === tab.id ? 'bg-indigo-900 text-indigo-300' : 'bg-gray-800 text-gray-500'
              }`}>
                {tab.count}
              </span>
            )}
          </button>
        ))}
      </div>
    </nav>
  )
}

export default Nav
