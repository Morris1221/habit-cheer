import { isCompletedToday } from '../utils/dateUtils'

const HabitItem = ({ habit, onToggle, onDelete }) => {
  const completed = isCompletedToday(habit.lastCheckedDate)

  return (
    <li className={`flex items-center gap-4 p-4 rounded-2xl border-2 transition-all ${
      completed
        ? 'bg-duo-green-light border-duo-green'
        : 'bg-white border-duo-border hover:border-duo-gray'
    }`}>
      {/* Circle toggle button */}
      <button
        onClick={onToggle}
        className={`w-12 h-12 rounded-full border-4 flex items-center justify-center flex-shrink-0 transition-all active:scale-95 ${
          completed
            ? 'bg-duo-green border-duo-green-dark shadow-[0_4px_0_#58A700]'
            : 'bg-white border-duo-border hover:border-duo-gray'
        }`}
      >
        {completed && (
          <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        )}
      </button>

      {/* Habit info */}
      <div className="flex-1 min-w-0">
        <p className={`font-extrabold text-base leading-tight ${
          completed ? 'text-duo-green-dark line-through' : 'text-duo-dark'
        }`}>
          {habit.name}
        </p>
        <div className="flex items-center gap-1 mt-0.5">
          <span className="text-base">🔥</span>
          <span className="font-black text-duo-orange">{habit.streak}</span>
          <span className="text-xs font-bold text-duo-gray">日連続</span>
        </div>
      </div>

      {/* Delete button */}
      <button
        onClick={onDelete}
        className="w-8 h-8 rounded-full flex items-center justify-center text-duo-gray hover:text-duo-red hover:bg-red-50 transition-all text-lg font-bold"
        aria-label="削除"
      >
        ×
      </button>
    </li>
  )
}

export default HabitItem
