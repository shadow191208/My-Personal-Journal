import { useJournal } from '../hooks/useJournal'
import NoteCard from '../components/NoteCard'
import { formatDistanceToNow } from 'date-fns'
import { vi } from 'date-fns/locale'

export default function Home() {
  const { entries, addFavorite, removeFavorite, deleteEntry, favorites } = useJournal()

  const recentEntries = entries.slice(0, 5)
  const isFavorite = (id) => favorites.some((f) => f.id === id)

  const handleFavorite = (id) => {
    if (isFavorite(id)) {
      removeFavorite(id)
    } else {
      const entry = entries.find((e) => e.id === id)
      if (entry) addFavorite(entry)
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">
          Chào, bạn! 👋
        </h1>
        <p className="text-gray-600">
          Bạn có {entries.length} mục nhập và {entries.filter(e => e.mood_image).length} mood đã ghi lại
        </p>
      </div>

      <div className="mb-8">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
          Ghi chép gần đây
        </h2>

        {recentEntries.length > 0 ? (
          <div className="space-y-4">
            {recentEntries.map((entry) => (
              <NoteCard
                key={entry.id}
                entry={entry}
                onDelete={deleteEntry}
                onFavorite={handleFavorite}
                isFavorite={isFavorite(entry.id)}
              />
            ))}
          </div>
        ) : (
          <div className="glass rounded-xl p-12 text-center">
            <p className="text-gray-600 text-lg">
              Hãy bắt đầu ghi chép của bạn! 📝
            </p>
          </div>
        )}
      </div>

      {entries.length > 5 && (
        <div className="text-center">
          <a href="#history" className="text-blue-600 hover:text-blue-700 font-medium">
            Xem tất cả ghi chép →
          </a>
        </div>
      )}
    </div>
  )
}
