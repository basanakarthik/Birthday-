'use client';

export default function ViewToggle({ view, onViewChange }) {
  return (
    <div className="flex items-center gap-2 bg-white rounded-lg shadow p-1">
      <button
        onClick={() => onViewChange('table')}
        className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
          view === 'table'
            ? 'bg-blue-600 text-white'
            : 'text-gray-700 hover:bg-gray-100'
        }`}
      >
        Table View
      </button>
      <button
        onClick={() => onViewChange('card')}
        className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
          view === 'card'
            ? 'bg-blue-600 text-white'
            : 'text-gray-700 hover:bg-gray-100'
        }`}
      >
        Card View
      </button>
    </div>
  );
}
