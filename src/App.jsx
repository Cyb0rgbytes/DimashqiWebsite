import { Navigate, Route, Routes } from 'react-router-dom'

import Layout from './components/Layout.jsx'
import HomePage from './pages/HomePage.jsx'
import StoryPage from './pages/StoryPage.jsx'
import HighlightsPage from './pages/HighlightsPage.jsx'
import GalleryPage from './pages/GalleryPage.jsx'
import MenuPage from './pages/MenuPage.jsx'
import ExperiencePage from './pages/ExperiencePage.jsx'
import VisitPage from './pages/VisitPage.jsx'

/**
 * One route per nav tab. The paths here must stay in step with `path` on each
 * NAV entry in src/i18n/content.js — that is what the header and footer link to.
 */
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="story" element={<StoryPage />} />
        <Route path="highlights" element={<HighlightsPage />} />
        <Route path="gallery" element={<GalleryPage />} />
        <Route path="menu" element={<MenuPage />} />
        <Route path="experience" element={<ExperiencePage />} />
        <Route path="visit" element={<VisitPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
