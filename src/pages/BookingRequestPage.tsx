/** 
 * @file BookingRequestPage renders the authenticated, CAPTCHA-protected booking form.
 * Users must be signed in with Google (mock) to submit a booking request.
 */

import { GoogleAuthGuard } from '../components/auth/GoogleAuthGuard'
import { BookingRequestForm } from '../components/booking/BookingRequestForm'

/**
 * BookingRequestPage is the public-facing entry point for users
 * to request an ICHelt booking, protected by authentication and CAPTCHA.
 */
export default function BookingRequestPage() {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-8">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-start">
        <div>
          <GoogleAuthGuard
            title="Sign in to request an ICHelt booking"
            description="For your security and to reduce spam, bookings require a Google sign-in and a simple human check."
          >
            <BookingRequestForm />
          </GoogleAuthGuard>
        </div>

        <aside className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50/80 p-5 shadow-sm">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-700">
            How booking works
          </h2>
          <ol className="space-y-3 text-sm text-slate-700">
            <li>
              <span className="font-semibold text-slate-900">1. Submit a request.</span> Choose
              your preferred date and time window, then send your request.
            </li>
            <li>
              <span className="font-semibold text-slate-900">2. ICHelt reviews slots.</span> A
              coordinator reviews availability and assigns the most suitable slot.
            </li>
            <li>
              <span className="font-semibold text-slate-900">3. Receive confirmation.</span> You
              get an email with your confirmed date, time, and any additional details.
            </li>
          </ol>

          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
            <img
              src="https://pub-cdn.sider.ai/u/U0AWHZ00V2/web-coder/6a242984614ae89139df04f4/resource/7298965d-4168-474a-8fd8-9a1cf9def528.jpg"
              alt="ICHelt consultation illustration"
              className="h-40 w-full object-cover"
            />
          </div>
        </aside>
      </div>
    </div>
  )
}