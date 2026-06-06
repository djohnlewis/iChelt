/** 
 * @file Home page for the iChelt booking application.
 * Provides clear entry points to the public booking form and the admin review area.
 */

import { Link } from 'react-router'

/**
 * HomePage introduces the iChelt booking flow and links to key actions.
 */
export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 py-12">
        <header className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-300">
            ICHelt booking
          </p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
            Coordinate iChelt sessions with clarity and confidence.
          </h1>
          <p className="max-w-2xl text-sm text-slate-200 sm:text-base">
            Securely capture booking requests, review them as a team, and confirm slots by email.
            Google sign-in and a simple human check help reduce spam and protect your users.
          </p>

          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              to="/book"
              className="inline-flex items-center justify-center rounded-full bg-blue-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition hover:bg-blue-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
            >
              Request a booking
            </Link>
            <Link
              to="/admin"
              className="inline-flex items-center justify-center rounded-full border border-slate-500 bg-slate-900/40 px-5 py-2.5 text-sm font-semibold text-slate-100 transition hover:bg-slate-800/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
            >
              Admin review
            </Link>
          </div>
        </header>

        <main className="grid gap-6 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
          <section className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-5 shadow-xl shadow-slate-950/40">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-300">
              Booking workflow at a glance
            </h2>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-xl bg-slate-900/80 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-blue-300">
                  Step 1
                </p>
                <h3 className="mt-1 text-sm font-semibold text-white">Request</h3>
                <p className="mt-1 text-xs text-slate-300">
                  Authenticated users submit their preferred date and time window via a protected
                  request form.
                </p>
              </div>
              <div className="rounded-xl bg-slate-900/80 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-blue-300">
                  Step 2
                </p>
                <h3 className="mt-1 text-sm font-semibold text-white">Review</h3>
                <p className="mt-1 text-xs text-slate-300">
                  iChelt coordinators review each request, assign a concrete slot, and track
                  status.
                </p>
              </div>
              <div className="rounded-xl bg-slate-900/80 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-blue-300">
                  Step 3
                </p>
                <h3 className="mt-1 text-sm font-semibold text-white">Confirm</h3>
                <p className="mt-1 text-xs text-slate-300">
                  Once a slot is confirmed, coordinators send a confirmation email back to the
                  requester.
                </p>
              </div>
            </div>
          </section>

          <aside className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-300">
              Why Google auth & CAPTCHA?
            </h2>
            <ul className="space-y-3 text-xs text-slate-200">
              <li className="flex gap-3">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-blue-400" />
                <div>
                  <p className="font-semibold text-white">Reduce spam and abuse</p>
                  <p>
                    Require sign-in and a human check before users can submit high-value booking
                    requests.
                  </p>
                </div>
              </li>
              <li className="flex gap-3">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-blue-400" />
                <div>
                  <p className="font-semibold text-white">Protect sensitive workflows</p>
                  <p>
                    Keep the admin review tools behind authentication while still offering a smooth
                    experience.
                  </p>
                </div>
              </li>
              <li className="flex gap-3">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-blue-400" />
                <div>
                  <p className="font-semibold text-white">Ready for backend integration</p>
                  <p>
                    The current setup includes clear integration points for real Google auth,
                    CAPTCHA, and email APIs.
                  </p>
                </div>
              </li>
            </ul>
          </aside>
        </main>
      </div>
    </div>
  )
}