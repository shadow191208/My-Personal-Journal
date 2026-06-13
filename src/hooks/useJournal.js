import { useJournalStore } from '../store/journalStore'
import { useEffect, useState } from 'react'

export const useJournal = () => {
  const [isLoading, setIsLoading] = useState(true)
  const store = useJournalStore()

  useEffect(() => {
    // Load mood images only if not already loaded
    const loadData = async () => {
      try {
        // Skip loading if moods already exist from localStorage
        if (store.moods.length === 0) {
          await loadMoodImages()
        }
        setIsLoading(false)
      } catch (error) {
        console.error('Failed to load journal data:', error)
        setIsLoading(false)
      }
    }

    loadData()
  }, [])

  const loadMoodImages = async () => {
    try {
      // Map tên file mood sang tiếng Việt
      const moodNameMap = {
        'angry': 'Tức giận',
        'curious': 'Tò mò',
        'embarrassed': 'Xấu hổ',
        'empty': 'Rỗng tuếch',
        'excited': 'Phấn khích',
        'fun': 'Vui nhộn',
        'grateful': 'Biết ơn',
        'happy': 'Vui vẻ',
        'helpless': 'Bất lực',
        'jealous': 'Ghen tị',
        'lonely': 'Cô đơn',
        'nostalgic': 'Hoài niệm',
        'peaceful': 'Yên bình',
        'proud': 'Tự hào',
        'regret': 'Hối tiếc',
        'sad': 'Buồn',
        'sulk': 'Bực bội',
        'surprised': 'Ngạc nhiên',
        'tired': 'Mệt mỏi',
        'worry': 'Lo lắng',
      }

      // Tạo mood objects từ danh sách PNG
      const moods = Object.entries(moodNameMap).map(([filename, name], idx) => ({
        id: idx + 1,
        name: name,
        path: `/moods/${filename}.png`
      }))

      store.setMoods(moods)
    } catch (error) {
      console.error('Error loading moods:', error)
    }
  }

  return {
    ...store,
    isLoading,
  }
}
