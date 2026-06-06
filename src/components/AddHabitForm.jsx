import { useState } from 'react'

const AddHabitForm = ({ onAdd }) => {
  const [value, setValue] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmed = value.trim()
    if (!trimmed) return
    onAdd(trimmed)
    setValue('')
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-3">
      <input
        type="text"
        value={value}
        onChange={e => setValue(e.target.value)}
        placeholder="新しい習慣（例：ランニング）"
        className="flex-1 border-2 border-duo-border rounded-xl px-4 py-3 text-sm font-bold text-duo-dark placeholder:text-duo-gray focus:outline-none focus:border-duo-blue transition-colors"
      />
      <button
        type="submit"
        className="bg-duo-green text-white px-5 py-3 rounded-xl text-sm font-black uppercase tracking-wide border-b-4 border-duo-green-dark hover:brightness-105 active:border-b-0 active:translate-y-[2px] transition-all select-none"
      >
        追加
      </button>
    </form>
  )
}

export default AddHabitForm
