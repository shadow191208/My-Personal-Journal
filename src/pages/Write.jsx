import { useState, useEffect } from 'react'
import { useJournal } from '../hooks/useJournal'
import MoodPicker from '../components/MoodPicker'
import { Send, AlertCircle } from 'lucide-react'

export default function Write() {
  const { addEntry, moods, isLoading } = useJournal()
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [tags, setTags] = useState('')
  const [selectedMood, setSelectedMood] = useState(null)
  const [showMoodPicker, setShowMoodPicker] = useState(true) // Show by default

  // Reset form when component mounts
  useEffect(() => {
    setTitle('')
    setContent('')
    setTags('')
    setSelectedMood(null)
  }, [])

  const handleMoodSelect = (mood) => {
    setSelectedMood(mood)
    setShowMoodPicker(false)
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!selectedMood) {
      alert('Vui lòng chọn cảm xúc của bạn!')
      setShowMoodPicker(true)
      return
    }

    if (!content.trim()) {
      alert('Vui lòng viết gì đó!')
      return
    }

    const newEntry = {
      id: Date.now(),
      date: new Date().toLocaleDateString('vi-VN'),
      title: title || 'Không có tiêu đề',
      content,
      mood_image: selectedMood?.path,
      tags,
      created_at: new Date().toISOString(),
    }

    addEntry(newEntry)

    // Reset form
    setTitle('')
    setContent('')
    setTags('')
    setSelectedMood(null)
    setShowMoodPicker(true)

    alert('Đã lưu ghi chép!')
  }

  if (isLoading) {
    return (
      <div className="max-w-2xl mx-auto text-center py-12">
        <p className="text-gray-600">Đang tải...</p>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Ghi chép ngày hôm nay</h1>

      {/* Mood not selected warning */}
      {!selectedMood && (
        <div className="mb-6 p-4 glass rounded-lg border border-yellow-200 flex items-start gap-3">
          <AlertCircle className="text-yellow-600 mt-1" size={20} />
          <div>
            <p className="font-semibold text-yellow-800">Chọn cảm xúc trước!</p>
            <p className="text-sm text-yellow-700">Bạn phải chọn tâm trạng trước khi có thể viết ghi chép</p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Mood Selector - ALWAYS VISIBLE */}
        <div className="glass rounded-xl p-6">
          <label className="block text-sm font-medium text-gray-700 mb-4">
            Tâm trạng của bạn *
          </label>
          {selectedMood ? (
            <div className="flex items-center gap-4">
              <img
                src={selectedMood.path}
                alt={selectedMood.name}
                className="w-24 h-24 rounded-lg object-cover"
              />
              <div>
                <p className="text-2xl font-bold text-gray-800">{selectedMood.name}</p>
                <button
                  type="button"
                  onClick={() => setShowMoodPicker(true)}
                  className="mt-2 px-4 py-2 glass rounded-lg hover:bg-white/30 font-medium text-blue-600"
                >
                  Thay đổi cảm xúc
                </button>
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setShowMoodPicker(true)}
              className="w-full px-6 py-4 glass rounded-lg hover:bg-white/20 font-semibold text-blue-600 border-2 border-dashed border-blue-300"
            >
              👈 Bấm vào đây để chọn cảm xúc
            </button>
          )}
        </div>

        {/* Title - Disabled until mood is selected */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Tiêu đề (tùy chọn)
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Tiêu đề ghi chép..."
            disabled={!selectedMood}
            className={`w-full px-4 py-2 glass rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              !selectedMood ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          />
        </div>

        {/* Content - Disabled until mood is selected */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Nội dung *
          </label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Viết suy nghĩ, cảm xúc, công việc của bạn..."
            disabled={!selectedMood}
            className={`w-full px-4 py-3 glass rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none h-48 ${
              !selectedMood ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          />
        </div>

        {/* Tags - Disabled until mood is selected */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Thẻ (cách bằng dấu phẩy)
          </label>
          <input
            type="text"
            value={tags}
            onChange={(e) => setTags(e.target.value)}
            placeholder="happy, work, friends, ..."
            disabled={!selectedMood}
            className={`w-full px-4 py-2 glass rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              !selectedMood ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={!selectedMood}
          className={`w-full px-6 py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition ${
            selectedMood
              ? 'bg-blue-600 hover:bg-blue-700 text-white cursor-pointer'
              : 'bg-gray-400 text-gray-700 cursor-not-allowed opacity-50'
          }`}
        >
          <Send size={20} />
          Lưu ghi chép
        </button>
      </form>

      {/* Mood Picker Modal */}
      {showMoodPicker && (
        <MoodPicker
          moods={moods}
          onSelect={handleMoodSelect}
          onClose={() => {
            if (selectedMood) {
              setShowMoodPicker(false)
            } else {
              alert('Vui lòng chọn một cảm xúc!')
            }
          }}
        />
      )}
    </div>
  )
}
