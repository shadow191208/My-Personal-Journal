import { Trash2, Heart } from 'lucide-react'

export default function NoteCard({ entry, onDelete, onFavorite, isFavorite }) {
  return (
    <div className="glass rounded-xl p-6 hover:shadow-lg hover:bg-white/15">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <h3 className="text-xl font-semibold text-gray-800 mb-1">
            {entry.title || 'Không có tiêu đề'}
          </h3>
          <p className="text-sm text-gray-600">{entry.date}</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => onFavorite(entry.id)}
            className={`p-2 rounded-lg transition ${
              isFavorite
                ? 'bg-red-100 text-red-600'
                : 'hover:bg-white/30 text-gray-600'
            }`}
          >
            <Heart size={20} fill={isFavorite ? 'currentColor' : 'none'} />
          </button>
          <button
            onClick={() => onDelete(entry.id)}
            className="p-2 hover:bg-red-100 text-red-600 rounded-lg transition"
          >
            <Trash2 size={20} />
          </button>
        </div>
      </div>

      {entry.mood_image && (
        <img
          src={entry.mood_image}
          alt="Mood"
          className="w-20 h-20 rounded-lg object-cover mb-4"
        />
      )}

      <p className="text-gray-700 line-clamp-3 mb-3">{entry.content}</p>

      {entry.tags && (
        <div className="flex flex-wrap gap-2">
          {entry.tags.split(',').map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm"
            >
              #{tag.trim()}
            </span>
          ))}
        </div>
      )}
    </div>
  )
}
