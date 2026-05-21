import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Splash from './pages/onboarding/Splash'
import Intro from './pages/onboarding/Intro'
import ValueProp from './pages/onboarding/ValueProp'
import SocialProof from './pages/onboarding/SocialProof'
import VibeCheck from './pages/onboarding/VibeCheck'
import Goal from './pages/onboarding/Goal'
import Subjects from './pages/onboarding/Subjects'
import Confirmation from './pages/onboarding/Confirmation'
import Home from './pages/Home'
import Location from './pages/session/Location'
import Setup from './pages/session/Setup'
import Pick from './pages/session/Pick'
import QuizIntro from './pages/quiz/Intro'
import Question from './pages/quiz/Question'
import SketchIntro from './pages/sketch/Intro'
import SketchDraw from './pages/sketch/Draw'

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#EBEBF0] flex justify-center">
        <div className="w-full max-w-[390px] relative min-h-screen overflow-x-hidden">
          <Routes>
            <Route path="/" element={<Splash />} />
            <Route path="/onboarding/intro" element={<Intro />} />
            <Route path="/onboarding/value-prop" element={<ValueProp />} />
            <Route path="/onboarding/social-proof" element={<SocialProof />} />
            <Route path="/onboarding/vibe-check" element={<VibeCheck />} />
            <Route path="/onboarding/goal" element={<Goal />} />
            <Route path="/onboarding/subjects" element={<Subjects />} />
            <Route path="/onboarding/confirmation" element={<Confirmation />} />
            <Route path="/home" element={<Home />} />
            <Route path="/session/location" element={<Location />} />
            <Route path="/session/setup" element={<Setup />} />
            <Route path="/session/pick" element={<Pick />} />
            <Route path="/quiz/:id" element={<QuizIntro />} />
            <Route path="/quiz/:id/question" element={<Question />} />
            <Route path="/sketch/:id" element={<SketchIntro />} />
            <Route path="/sketch/:id/draw" element={<SketchDraw />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  )
}
