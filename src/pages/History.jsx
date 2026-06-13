import { useState } from 'react'
import { useJournal } from '../hooks/useJournal'
import NoteCard from '../components/NoteCard'
import { Search } from 'lucide-react'

export default function History() {
  const { entries, deleteEntry, addFavorite, removeFavorite, favorites } = useJournal()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedTag, setSelectedTag] = useState(null)

  const isFavorite = (id) => favorites.some((f) => f.id === id)

  const handleFavorite = (id) => {
    if (isFavorite(id)) {
      removeFavorite(id)
    } else {
      const entry = entries.find((e) => e.id === id)
      if (entry) addFavorite(entry)
    }
  }

  // Filter entries
  let filtered = entries.filter((entry) => {
    const matchSearch =
      entry.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      entry.content?.toLowerCase().includes(searchTerm.toLowerCase())

    const matchTag = !selectedTag || entry.tags?.includes(selectedTag)

    return matchSearch && matchTag
  })

  // Get all unique tags
  const allTags = [...new Set(
    entries
      .filter((e) => e.tags)
      .flatMap((e) => e.tags.split(',').map((t) => t.trim()))
  )]

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Lịch sử ghi chép</h1>

      {/* Search bar */}
      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-3 text-gray-400" size={20} />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Tìm kiếm ghi chép..."
            className="w-full pl-10 pr-4 py-2 glass rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Tag filter */}
      {allTags.length > 0 && (
        <div className="mb-6">
          <p className="text-sm font-medium text-gray-700 mb-2">Lọc theo thẻ:</p>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedTag(null)}
              className={`px-3 py-1 rounded-full text-sm font-medium transition ${
                !selectedTag
                  ? 'bg-blue-600 text-white'
                  : 'glass hover:bg-white/20 text-gray-700'
              }`}
            >
              Tất cả
            </button>
            {allTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                className={`px-3 py-1 rounded-full text-sm font-medium transition ${
                  selectedTag === tag
                    ? 'bg-blue-600 text-white'
                    : 'glass hover:bg-white/20 text-gray-700'
                }`}
              >
                #{tag}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Entries list */}
      {filtered.length > 0 ? (
        <div className="space-y-4">
          {filtered.map((entry) => (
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
            {entries.length === 0
              ? 'Chưa có ghi chép nào'
              : 'Không tìm thấy ghi chép phù hợp'}
          </p>
        </div>
      )}

      <p className="mt-6 text-center text-sm text-gray-600">
        Tổng cộng: {filtered.length} ghi chép
      </p>
    </div>
  )
}
