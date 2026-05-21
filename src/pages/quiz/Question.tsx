import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { supabase } from '../../lib/supabaseClient'
import { useSessionStore } from '../../stores/useSessionStore'
import { useUserStore } from '../../stores/useUserStore'
import QuizOption from '../../components/QuizOption'
import Timer from '../../components/Timer'

interface Question {
  id: string
  question: string
  options: string[]
  correct_answer: string
  explanation: string
  fun_fact: string
  question_type: string
}

// Fallback seed questions if Supabase isn't configured
const FALLBACK_QUESTIONS: Question[] = [
  { id: '1', question: 'Who is the god of the afterlife?', options: ['Anubis', 'Ra', 'Horus', 'Osiris'], correct_answer: 'Anubis', explanation: 'Anubis was the jackal-headed god who guided souls to the afterlife.', fun_fact: 'Ancient Egyptians believed Anubis weighed your heart to judge your soul.', question_type: 'multiple_choice' },
  { id: '2', question: 'Which god has the head of a falcon?', options: ['Seth', 'Horus', 'Thoth', 'Osiris'], correct_answer: 'Horus', explanation: 'Horus was the sky god depicted with the head of a falcon.', fun_fact: 'The Eye of Horus was used as a symbol of protection and healing.', question_type: 'multiple_choice' },
  { id: '3', question: 'Who is the Egyptian god of the sun?', options: ['Osiris', 'Isis', 'Ra', 'Seth'], correct_answer: 'Ra', explanation: 'Ra was the sun god and one of the most important Egyptian deities.', fun_fact: 'Ra was believed to travel across the sky by day and through the underworld by night.', question_type: 'multiple_choice' },
  { id: '4', question: 'Which goddess is known for magic and motherhood?', options: ['Hathor', 'Isis', 'Nephthys', 'Bastet'], correct_answer: 'Isis', explanation: 'Isis was revered for her magical powers and role as mother of Horus.', fun_fact: 'Isis was so beloved her cult spread throughout the Roman Empire.', question_type: 'multiple_choice' },
  { id: '5', question: 'Which god has the head of an ibis?', options: ['Anubis', 'Horus', 'Thoth', 'Seth'], correct_answer: 'Thoth', explanation: 'Thoth was the god of writing and wisdom, depicted with the head of an ibis.', fun_fact: 'Thoth was said to have invented writing and was scribe of the gods.', question_type: 'multiple_choice' },
  { id: '6', question: 'What symbol represents eternal life in ancient Egypt?', options: ['Scarab', 'Ankh', 'Djed', 'Eye of Ra'], correct_answer: 'Ankh', explanation: 'The Ankh represents life and immortality in ancient Egypt.', fun_fact: 'The Ankh is one of the earliest and most popular motifs in Egyptian art.', question_type: 'multiple_choice' },
  { id: '7', question: 'Which goddess was associated with cats?', options: ['Isis', 'Nephthys', 'Hathor', 'Bastet'], correct_answer: 'Bastet', explanation: 'Bastet was the goddess of home, fertility, and cats.', fun_fact: 'Killing a cat in ancient Egypt, even accidentally, was punishable by death.', question_type: 'multiple_choice' },
  { id: '8', question: 'Who killed Osiris and scattered his body?', options: ['Ra', 'Horus', 'Seth', 'Thoth'], correct_answer: 'Seth', explanation: 'Seth, god of chaos, killed his brother Osiris out of jealousy.', fun_fact: 'Isis reassembled Osiris\' body and resurrected him to conceive Horus.', question_type: 'multiple_choice' },
  { id: '9', question: 'What is the Egyptian underworld called?', options: ['Olympus', 'Valhalla', 'Duat', 'Hades'], correct_answer: 'Duat', explanation: 'The Duat was the realm of the dead where souls were judged.', fun_fact: 'The Book of the Dead was a guide to help Egyptians navigate the Duat.', question_type: 'multiple_choice' },
  { id: '10', question: 'Ra traveled across the sky in a boat?', options: ['True', 'False'], correct_answer: 'True', explanation: 'Egyptians believed Ra sailed across the sky in a solar barque during the day.', fun_fact: 'At night, Egyptians believed Ra traveled through the underworld to rise again.', question_type: 'true_false' },
]

const LETTERS = ['A', 'B', 'C', 'D']

export default function Question() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [questions, setQuestions] = useState<Question[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedOption, setSelectedOption] = useState<string | null>(null)
  const [checked, setChecked] = useState(false)
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null)
  const [timerKey, setTimerKey] = useState(0)

  const { currentQuestion, xpEarned, selectedActivity, nextQuestion, addScore, addXp, resetSession } = useSessionStore()
  const { completeSession } = useUserStore()

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const { data, error } = await supabase
          .from('quiz_questions')
          .select('*')
          .eq('activity_id', id)
        if (error || !data?.length) throw new Error('fallback')
        setQuestions(
          data.map((q) => ({ ...q, options: Array.isArray(q.options) ? q.options : JSON.parse(q.options) }))
        )
      } catch {
        setQuestions(FALLBACK_QUESTIONS)
      } finally {
        setLoading(false)
      }
    }
    fetchQuestions()
  }, [id])

  const currentQ = questions[currentQuestion]

  const handleCheck = () => {
    if (!selectedOption || checked) return
    const correct = selectedOption === currentQ.correct_answer
    setIsCorrect(correct)
    setChecked(true)
    if (correct) { addScore(); addXp(10) } else { addXp(5) }
  }

  const handleContinue = () => {
    const isLast = currentQuestion + 1 >= questions.length
    if (isLast) {
      const timeSaved = selectedActivity?.duration_minutes ?? 5
      completeSession(timeSaved, xpEarned)
      resetSession()
      navigate('/home')
    } else {
      setSelectedOption(null)
      setChecked(false)
      setIsCorrect(null)
      setTimerKey((k) => k + 1)
      nextQuestion()
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#EBEBF0] flex items-center justify-center">
        <p className="text-[#2D2B5E] font-bold">Loading...</p>
      </div>
    )
  }
  if (!currentQ) return null

  const options = currentQ.question_type === 'true_false' ? ['True', 'False'] : currentQ.options

  return (
    <div className="min-h-screen bg-[#EBEBF0] flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-6 pt-8 pb-2">
        <button onClick={() => navigate(-1)} className="text-[#2D2B5E] text-2xl">←</button>
        <span className="font-bold text-[#2D2B5E]">⚡ Quick Quizz</span>
        <button onClick={() => navigate('/home')} className="text-gray-400 text-xl font-bold">✕</button>
      </div>

      {/* Progress + Timer */}
      <div className="flex justify-between px-6 pb-4">
        <span className="bg-[#2D2B5E] text-white px-4 py-1.5 rounded-full text-sm font-bold">
          {currentQuestion + 1}/{questions.length}
        </span>
        <span className="bg-[#2D2B5E] text-white px-4 py-1.5 rounded-full text-sm font-bold">
          ⏱ <Timer key={timerKey} seconds={59} onExpire={handleContinue} />
        </span>
      </div>

      {/* Question */}
      <div className="px-6 flex-1">
        <div className="bg-white rounded-2xl p-5 shadow-sm mb-4">
          <p className="font-black text-lg uppercase text-[#2D2B5E] leading-snug">{currentQ.question}</p>
        </div>

        <div className="flex flex-col gap-3">
          {options.map((option, i) => (
            <QuizOption
              key={option}
              letter={LETTERS[i]}
              text={option}
              selected={selectedOption === option}
              checked={checked}
              isCorrectAnswer={checked && option === currentQ.correct_answer}
              onSelect={() => !checked && setSelectedOption(option)}
            />
          ))}
        </div>
      </div>

      {/* Check button */}
      {!checked && (
        <div className="px-6 pb-8 mt-4">
          <button
            onClick={handleCheck}
            disabled={!selectedOption}
            className={`w-full py-4 rounded-full font-bold text-lg transition-all ${
              selectedOption ? 'bg-[#2D2B5E] text-white' : 'bg-gray-300 text-gray-400 cursor-not-allowed'
            }`}
          >
            Check
          </button>
        </div>
      )}

      {/* Result panel */}
      {checked && (
        <div className={`px-6 pb-8 pt-5 rounded-t-3xl ${isCorrect ? 'bg-green-50' : 'bg-gray-50'}`}>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="text-2xl">{isCorrect ? '🐪' : '🤔'}</span>
              <span className="font-black text-lg text-[#2D2B5E]">{isCorrect ? 'Correct!' : 'Incorrect!'}</span>
            </div>
            <span className="text-yellow-500 font-bold text-sm">✨ +{isCorrect ? 10 : 5} XP</span>
          </div>
          {!isCorrect && (
            <p className="font-bold text-sm text-gray-700 mb-2">{currentQ.explanation}</p>
          )}
          <div className="bg-white rounded-2xl p-4 mb-4">
            <p className="text-sm text-gray-500 leading-relaxed">{currentQ.fun_fact}</p>
          </div>
          <button
            onClick={handleContinue}
            className={`w-full py-4 rounded-full font-bold text-lg text-white ${
              isCorrect ? 'bg-green-500' : 'bg-[#2D2B5E]'
            }`}
          >
            Continue
          </button>
        </div>
      )}
    </div>
  )
}
