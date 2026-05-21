interface QuizOptionProps {
  letter: string
  text: string
  selected: boolean
  checked: boolean
  isCorrectAnswer: boolean
  onSelect: () => void
}

export default function QuizOption({ letter, text, selected, checked, isCorrectAnswer, onSelect }: QuizOptionProps) {
  let cardClass = 'bg-white border-2 border-transparent'
  let badgeClass = 'bg-gray-200 text-gray-600'

  if (selected && !checked) {
    cardClass = 'bg-white border-2 border-[#2D2B5E]'
    badgeClass = 'bg-[#2D2B5E] text-white'
  }

  if (checked && isCorrectAnswer) {
    cardClass = 'bg-green-50 border-2 border-green-500'
    badgeClass = 'bg-green-500 text-white'
  } else if (checked && selected && !isCorrectAnswer) {
    cardClass = 'bg-gray-100 border-2 border-gray-300'
    badgeClass = 'bg-gray-400 text-white'
  }

  return (
    <button
      onClick={onSelect}
      disabled={checked}
      className={`w-full flex items-center gap-3 p-4 rounded-2xl shadow-sm transition-all ${cardClass}`}
    >
      <span
        className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0 ${badgeClass}`}
      >
        {checked && isCorrectAnswer ? '✓' : letter}
      </span>
      <span className="font-medium text-left text-gray-800">{text}</span>
    </button>
  )
}
