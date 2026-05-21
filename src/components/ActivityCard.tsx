interface ActivityCardProps {
  emoji: string
  title: string
  description: string
  circleColor: string
  selected?: boolean
  onClick: () => void
}

export default function ActivityCard({ emoji, title, description, circleColor, selected, onClick }: ActivityCardProps) {
  return (
    <button
      onClick={onClick}
      className={`w-full bg-white rounded-2xl p-4 shadow-sm text-left flex items-start gap-4 transition-all border-2 ${
        selected ? 'border-violet-600' : 'border-transparent'
      }`}
    >
      <div
        className={`w-12 h-12 rounded-full flex items-center justify-center text-xl flex-shrink-0 ${circleColor}`}
      >
        {emoji}
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-bold underline text-gray-900 text-sm">{title}</p>
        <p className="text-xs text-gray-500 mt-0.5 leading-snug">{description}</p>
      </div>
    </button>
  )
}
