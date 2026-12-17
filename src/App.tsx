import { BrowserRouter, Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import WorkPage from './pages/WorkPage/WorkPage'
import AboutPage from './pages/AboutPage/AboutPage'
import NotesPage from './pages/NotesPage/NotesPage'
import DesignLanguageEssay from './pages/NotesPage/DesignLanguageEssay'
import { SHOW_NOTES } from './data/notes'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/work" element={<WorkPage />} />
        {SHOW_NOTES && <Route path="/notes" element={<NotesPage />} />}
        {SHOW_NOTES && <Route path="/notes/design-language" element={<DesignLanguageEssay />} />}
        <Route path="/about" element={<AboutPage />} />
      </Routes>
    </BrowserRouter>
  )
}
