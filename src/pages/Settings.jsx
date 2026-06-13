import { useState } from 'react'
import { useJournal } from '../hooks/useJournal'
import { Download, RotateCw } from 'lucide-react'

export default function Settings() {
  const { settings, updateSettings } = useJournal()
  const [brightness, setBrightness] = useState(settings.brightness || 100)
  const [colorTone, setColorTone] = useState(settings.colorTone || 'blue')

  const handleBrightnessChange = (value) => {
    setBrightness(value)
    updateSettings({ brightness: value })
  }

  const handleColorToneChange = (tone) => {
    setColorTone(tone)
    updateSettings({ colorTone: tone })
  }

  const handleExport = () => {
    // Implement export functionality
    alert('Tính năng xuất dữ liệu sẽ được triển khai!')
  }

  const handleReset = () => {
    if (window.confirm('Bạn chắc chắn muốn đặt lại cài đặt không?')) {
      updateSettings({
        brightness: 100,
        colorTone: 'blue',
      })
      setBrightness(100)
      setColorTone('blue')
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Cài đặt</h1>

      {/* Background customization */}
      <div className="glass rounded-xl p-6 mb-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">
          Tùy chỉnh nền
        </h2>

        {/* Brightness */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Độ sáng: {brightness}%
          </label>
          <input
            type="range"
            min="0"
            max="200"
            value={brightness}
            onChange={(e) => handleBrightnessChange(parseInt(e.target.value))}
            className="w-full"
          />
        </div>

        {/* Color tone */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Tông màu
          </label>
          <div className="flex gap-3">
            {['blue', 'purple', 'green', 'pink'].map((tone) => (
              <button
                key={tone}
                onClick={() => handleColorToneChange(tone)}
                className={`w-12 h-12 rounded-lg border-2 transition ${
                  colorTone === tone
                    ? 'border-gray-800'
                    : 'border-gray-300'
                } ${
                  tone === 'blue'
                    ? 'bg-blue-300'
                    : tone === 'purple'
                    ? 'bg-purple-300'
                    : tone === 'green'
                    ? 'bg-green-300'
                    : 'bg-pink-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Data management */}
      <div className="glass rounded-xl p-6 mb-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">
          Quản lý dữ liệu
        </h2>

        <div className="space-y-3">
          <button
            onClick={handleExport}
            className="w-full px-4 py-3 glass rounded-lg hover:bg-white/20 font-medium text-blue-600 flex items-center justify-center gap-2"
          >
            <Download size={20} />
            Xuất dữ liệu (JSON)
          </button>

          <button
            onClick={handleReset}
            className="w-full px-4 py-3 glass rounded-lg hover:bg-white/20 font-medium text-red-600 flex items-center justify-center gap-2"
          >
            <RotateCw size={20} />
            Đặt lại cài đặt
          </button>
        </div>
      </div>

      {/* About */}
      <div className="glass rounded-xl p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Về ứng dụng</h2>
        <div className="text-gray-700 space-y-2">
          <p>
            <strong>My Personal Journal</strong> v1.0.0
          </p>
          <p>
            Một ứng dụng ghi nhật ký offline, theo dõi tâm trạng và lập kế hoạch.
          </p>
          <p className="text-sm text-gray-600 mt-4">
            Tất cả dữ liệu được lưu trữ cục bộ trên máy tính của bạn.
          </p>
        </div>
      </div>
    </div>
  )
}
