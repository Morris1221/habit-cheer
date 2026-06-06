const SLOT_STYLES = {
  yellow: {
    inactive: 'bg-white border-duo-border text-duo-gray',
    active: 'bg-[#FFF9E6] border-duo-yellow',
    badge: 'bg-duo-yellow text-[#7A5800]',
    text: 'text-[#7A5800]',
    btn: 'text-[#CC9900] hover:text-[#7A5800]',
  },
  blue: {
    inactive: 'bg-white border-duo-border text-duo-gray',
    active: 'bg-[#E6F7FF] border-duo-blue',
    badge: 'bg-duo-blue text-white',
    text: 'text-duo-blue-dark',
    btn: 'text-duo-blue hover:text-duo-blue-dark',
  },
  orange: {
    inactive: 'bg-white border-duo-border text-duo-gray',
    active: 'bg-[#FFF3E6] border-duo-orange',
    badge: 'bg-duo-orange text-white',
    text: 'text-[#CC6600]',
    btn: 'text-duo-orange hover:text-[#CC6600]',
  },
  purple: {
    inactive: 'bg-white border-duo-border text-duo-gray',
    active: 'bg-[#F5EEFF] border-duo-purple',
    badge: 'bg-duo-purple text-white',
    text: 'text-duo-purple-dark',
    btn: 'text-duo-purple hover:text-duo-purple-dark',
  },
}

const CheerMessage = ({ slotIndex, slot, messageIndex, isActive, onNext }) => {
  const styles = SLOT_STYLES[slot.colorClass]

  return (
    <div className={`rounded-2xl border-2 p-4 transition-all ${
      isActive ? styles.active : styles.inactive
    }`}>
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-1.5">
          <span className="text-lg">{slot.icon}</span>
          <span className={`text-xs font-black uppercase tracking-wide ${isActive ? styles.text : 'text-duo-gray'}`}>
            {slot.label}
          </span>
        </div>
        {isActive && (
          <span className={`text-xs font-black px-2 py-0.5 rounded-full ${styles.badge}`}>
            NOW
          </span>
        )}
      </div>

      <p className={`text-xs font-bold leading-snug ${isActive ? styles.text : 'text-duo-gray'}`}>
        {isActive ? slot.messages[messageIndex] : slot.time}
      </p>

      {isActive && (
        <button
          onClick={onNext}
          className={`mt-2 text-xs font-extrabold transition-colors ${styles.btn}`}
        >
          次のメッセージ →
        </button>
      )}
    </div>
  )
}

export default CheerMessage
