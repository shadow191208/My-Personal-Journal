import { useState } from 'react'
import { X } from 'lucide-react'

export default function MoodPicker({ moods, onSelect, onClose }) {
  const [selectedMood, setSelectedMood] = useState(null)

  const handleSelect = (mood) => {
    setSelectedMood(mood)
  }

  const handleConfirm = () => {
    if (!selectedMood) {
      alert('Vui lòng chọn một cảm xúc!')
      return
    }
    onSelect(selectedMood)
  }

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="glass rounded-2xl p-8 max-w-2xl w-full mx-4 max-h-[85vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-3xl font-bold text-gray-800">Hôm nay bạn cảm thấy như thế nào? 🎭</h2>
            <p className="text-sm text-gray-600 mt-1">*Bắt buộc phải chọn cảm xúc để tiếp tục</p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
          {moods.map((mood) => (
            <button
              key={mood.id}
              onClick={() => handleSelect(mood)}
              className={`flex flex-col items-center p-5 rounded-xl transition-all transform hover:scale-105 ${
                selectedMood?.id === mood.id
                  ? 'ring-4 ring-blue-500 bg-blue-50 scale-105'
                  : 'glass hover:bg-white/30'
              }`}
            >
              <img
                src={mood.path}
                alt={mood.name}
                className="w-20 h-20 rounded-lg object-cover mb-2"
              />
              <span className="text-sm font-semibold text-center text-gray-700">
                {mood.name}
              </span>
            </button>
          ))}
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => {
              setSelectedMood(null)
              onClose()
            }}
            disabled={!selectedMood}
            className="flex-1 px-4 py-3 rounded-lg bg-gray-300 hover:bg-gray-400 font-semibold text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
          >
            ← Quay lại (chưa chọn)
          </button>
          <button
            onClick={handleConfirm}
            disabled={!selectedMood}
            className={`flex-1 px-4 py-3 rounded-lg font-semibold transition ${
              selectedMood
                ? 'bg-blue-600 hover:bg-blue-700 text-white cursor-pointer'
                : 'bg-gray-400 text-gray-700 cursor-not-allowed opacity-50'
            }`}
          >
            Xác nhận ✓
          </button>
        </div>

        <p className="text-xs text-gray-500 mt-4 text-center">
          Lựa chọn này sẽ giúp bạn theo dõi tâm trạng theo thời gian
        </p>
      </div>
    </div>
  )
}
