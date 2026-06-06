/** 
 * @file Application entry routing for the iChelt booking app.
 * Defines routes for the home page, booking request page, and admin review page.
 */

import { HashRouter, Route, Routes, Link } from 'react-router'
import HomePage from './pages/Home'
import BookingRequestPage from './pages/BookingRequestPage'
import AdminReviewPage from './pages/AdminReviewPage'

/**
 * App renders the top-level navigation shell and route configuration.
 */
export default function App() {
  return (
    <HashRouter>
      <div className="min-h-screen bg-slate-950 text-slate-50">
        <AppHeader />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/book" element={<BookingRequestPage />} />
          <Route path="/admin" element={<AdminReviewPage />} />
        </Routes>
      </div>
    </HashRouter>
  )
}

/**
 * AppHeader renders the simple, persistent navigation bar.
 */
function AppHeader() {
  return (
    <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-blue-500 text-xs font-semibold text-white">
            IC
          </span>
          <span className="text-sm font-semibold text-slate-50">ICHelt Booking</span>
        </Link>
        <nav className="flex items-center gap-3 text-xs font-medium text-slate-300">
          <Link
            to="/book"
            className="rounded-full px-3 py-1.5 transition hover:bg-slate-800 hover:text-white"
          >
            Request booking
          </Link>
          <Link
            to="/admin"
            className="rounded-full px-3 py-1.5 transition hover:bg-slate-800 hover:text-white"
          >
            Admin review
          </Link>
        </nav>
      </div>
    </header>
  )
}