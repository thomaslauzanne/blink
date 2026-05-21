interface SpeechBubbleProps {
  text: string
  tailSide?: 'bottom-left' | 'bottom-center' | 'bottom-right'
  className?: string
}

export default function SpeechBubble({ text, tailSide = 'bottom-center', className = '' }: SpeechBubbleProps) {
  const tailPos =
    tailSide === 'bottom-left' ? 'left-6' : tailSide === 'bottom-right' ? 'right-6' : 'left-1/2 -translate-x-1/2'

  return (
    <div className={`relative bg-white rounded-2xl px-4 py-3 shadow-sm ${className}`}>
      <p className="text-sm font-medium text-gray-700 leading-snug">{text}</p>
      <div
        className={`absolute -bottom-2 ${tailPos} w-4 h-4 bg-white rotate-45`}
        style={{ boxShadow: '2px 2px 2px rgba(0,0,0,0.04)' }}
      />
    </div>
  )
}
