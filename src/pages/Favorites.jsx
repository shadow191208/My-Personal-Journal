import { useJournal } from '../hooks/useJournal'
import NoteCard from '../components/NoteCard'

export default function Favorites() {
  const { favorites, deleteEntry, removeFavorite } = useJournal()

  const handleRemoveFavorite = (id) => {
    removeFavorite(id)
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Yêu thích ❤️</h1>

      {favorites.length > 0 ? (
        <div className="space-y-4">
          {favorites.map((entry) => (
            <div key={entry.id} className="relative">
              <NoteCard
                entry={entry}
                onDelete={deleteEntry}
                onFavorite={handleRemoveFavorite}
                isFavorite={true}
              />
            </div>
          ))}
        </div>
      ) : (
        <div className="glass rounded-xl p-12 text-center">
          <p className="text-gray-600 text-lg mb-4">
            Chưa có ghi chép nào được yêu thích
          </p>
          <p className="text-gray-500">
            Hãy click vào icon trái tim trên ghi chép để thêm vào yêu thích!
          </p>
        </div>
      )}

      <p className="mt-6 text-center text-sm text-gray-600">
        Tổng cộng: {favorites.length} ghi chép yêu thích
      </p>
    </div>
  )
}
