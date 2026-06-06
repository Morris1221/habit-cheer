import { useState } from 'react'
import { useLocalStorage } from './hooks/useLocalStorage'
import { getTodayString, getYesterdayString, isCompletedToday, getTimeSlot } from './utils/dateUtils'
import AddHabitForm from './components/AddHabitForm'
import HabitItem from './components/HabitItem'
import CheerMessage from './components/CheerMessage'

const CHEER_SLOTS = [
  {
    label: '朝',
    time: '6:00〜11:59',
    icon: '🌅',
    colorClass: 'yellow',
    messages: [
      '今日も一日頑張ろう！小さな積み重ねが大きな変化を生む。',
      '朝の習慣が1日を決める。今日もスタートダッシュ！',
      '昨日の自分を超えていこう！今日も前へ進もう。',
    ],
  },
  {
    label: '昼',
    time: '12:00〜14:59',
    icon: '☀️',
    colorClass: 'blue',
    messages: [
      '半分来たね！午後も引き続き頑張ろう。',
      'お昼休憩中でも習慣を忘れずに！',
      '今日の進捗はどう？着実に前進してるよ！',
    ],
  },
  {
    label: '夕方',
    time: '15:00〜17:59',
    icon: '🌤️',
    colorClass: 'orange',
    messages: [
      'もう少しで今日も終わり！ラストスパート！',
      '今日の習慣、達成できそう？あと少しだ！',
      '継続は力なり。今日も諦めないで！',
    ],
  },
  {
    label: '夜',
    time: '18:00〜5:59',
    icon: '🌙',
    colorClass: 'purple',
    messages: [
      '今日も一日お疲れ様！習慣を続けている自分を褒めてあげよう。',
      '今日の積み重ねが明日の自分を作る。よく頑張った！',
      '継続してる君は最高！明日もまた一緒に頑張ろう。',
    ],
  },
]

function App() {
  const [habits, setHabits] = useLocalStorage('habits', [])
  const [cheerIndices, setCheerIndices] = useLocalStorage('cheerIndices', [0, 0, 0, 0])
  const [simulatedHour, setSimulatedHour] = useState(new Date().getHours())

  const currentSlot = getTimeSlot(simulatedHour)
  const completedCount = habits.filter(h => isCompletedToday(h.lastCheckedDate)).length
  const totalStreak = habits.reduce((sum, h) => sum + h.streak, 0)
  const progress = habits.length > 0 ? Math.round((completedCount / habits.length) * 100) : 0

  const addHabit = (name) => {
    setHabits([...habits, {
      id: Date.now().toString(),
      name,
      streak: 0,
      lastCheckedDate: null,
    }])
  }

  const deleteHabit = (id) => {
    setHabits(habits.filter(h => h.id !== id))
  }

  const toggleHabit = (id) => {
    const today = getTodayString()
    const yesterday = getYesterdayString()

    setHabits(habits.map(habit => {
      if (habit.id !== id) return habit
      if (isCompletedToday(habit.lastCheckedDate)) {
        return { ...habit, lastCheckedDate: null, streak: Math.max(0, habit.streak - 1) }
      }
      const newStreak = habit.lastCheckedDate === yesterday ? habit.streak + 1 : 1
      return { ...habit, lastCheckedDate: today, streak: newStreak }
    }))
  }

  const nextCheerMessage = (slotIndex) => {
    const updated = [...cheerIndices]
    updated[slotIndex] = (updated[slotIndex] + 1) % CHEER_SLOTS[slotIndex].messages.length
    setCheerIndices(updated)
  }

  return (
    <div className="min-h-screen bg-duo-bg font-sans">
      {/* Top Navigation Bar */}
      <header className="bg-white border-b-2 border-duo-border sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🌟</span>
            <span className="text-xl font-black text-duo-green tracking-tight">HABIT CHEER</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <span className="text-xl">🔥</span>
              <span className="font-black text-lg text-duo-orange">{totalStreak}</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="text-xl">⭐</span>
              <span className="font-black text-lg text-duo-yellow">{completedCount * 10} XP</span>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-6 space-y-5">

        {/* Progress Section */}
        {habits.length > 0 && (
          <div className="bg-white rounded-2xl border-2 border-duo-border p-5">
            <div className="flex justify-between items-center mb-3">
              <span className="font-extrabold text-duo-dark">今日の進捗</span>
              <span className="font-black text-duo-green">{completedCount}/{habits.length}</span>
            </div>
            <div className="w-full bg-duo-border rounded-full h-4 overflow-hidden">
              <div
                className="h-4 rounded-full bg-duo-green transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
            {progress === 100 && (
              <p className="text-center font-extrabold text-duo-green mt-3 text-sm">
                🎉 今日の習慣コンプリート！
              </p>
            )}
          </div>
        )}

        {/* Cheer Messages */}
        <div>
          <h2 className="font-black text-duo-dark text-lg mb-3 uppercase tracking-wide">
            応援メッセージ
          </h2>
          <div className="grid grid-cols-2 gap-3">
            {CHEER_SLOTS.map((slot, index) => (
              <CheerMessage
                key={index}
                slotIndex={index}
                slot={slot}
                messageIndex={cheerIndices[index]}
                isActive={index === currentSlot}
                onNext={() => nextCheerMessage(index)}
              />
            ))}
          </div>
        </div>

        {/* Time Simulator */}
        <div className="bg-white rounded-2xl border-2 border-duo-border p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="font-extrabold text-duo-dark uppercase tracking-wide text-sm">
              時刻シミュレーター
            </span>
            <span className="font-black text-duo-blue text-lg">
              {String(simulatedHour).padStart(2, '0')}:00
            </span>
          </div>
          <input
            type="range"
            min="0"
            max="23"
            value={simulatedHour}
            onChange={e => setSimulatedHour(Number(e.target.value))}
            className="w-full accent-duo-green h-2 cursor-pointer"
          />
          <div className="flex justify-between text-xs font-bold text-duo-gray mt-2">
            <span>0時</span><span>6時</span><span>12時</span><span>18時</span><span>23時</span>
          </div>
        </div>

        {/* Habits Section */}
        <div>
          <h2 className="font-black text-duo-dark text-lg mb-3 uppercase tracking-wide">
            今日の習慣
          </h2>
          <div className="bg-white rounded-2xl border-2 border-duo-border p-5 space-y-4">
            <AddHabitForm onAdd={addHabit} />
            {habits.length === 0 ? (
              <div className="text-center py-10">
                <p className="text-5xl mb-3">🦉</p>
                <p className="font-extrabold text-duo-gray">習慣を追加してみよう！</p>
                <p className="text-sm text-duo-gray mt-1">毎日続けると連続記録が伸びるよ</p>
              </div>
            ) : (
              <ul className="space-y-3">
                {habits.map(habit => (
                  <HabitItem
                    key={habit.id}
                    habit={habit}
                    onToggle={() => toggleHabit(habit.id)}
                    onDelete={() => deleteHabit(habit.id)}
                  />
                ))}
              </ul>
            )}
          </div>
        </div>

      </div>
    </div>
  )
}

export default App
