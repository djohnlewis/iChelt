/**
 * @file AdminReviewPage allows staff to review booking requests, assign slots, and mark emails as sent.
 * This page is intended for internal use and is gated by the same Google-style auth mock.
 * Additional logic limits access to specific admin email accounts.
 */

import { useState } from 'react'
import { GoogleAuthGuard } from '../components/auth/GoogleAuthGuard'
import { useBookingStore, type BookingRequest, type BookingSlot } from '../store/bookingStore'
import { useAuthStore } from '../store/authStore'

/**
 * Describes the local mapping between request IDs and slot selections in the UI.
 */
type SelectionState = Record<string, string>

/**
 * List of email addresses that are allowed to access the admin interface.
 * Replace these with your real iChelt admin accounts.
 */
const ADMIN_EMAILS: string[] = [
  'djohnlewis@gmail.com',
]

/**
 * useIsAdmin determines if the currently authenticated user is an allowed admin.
 */
function useIsAdmin(): boolean {
  const user = useAuthStore((state) => state.user)
  if (!user) return false
  return ADMIN_EMAILS.includes(user.email)
}

/**
 * AdminReviewPage lists all captured booking requests and allows an authenticated
 * staff member to assign concrete slots and mark confirmation emails as sent.
 * Access is further limited to users whose email is present in ADMIN_EMAILS.
 */
export default function AdminReviewPage() {
  const slots = useBookingStore((state) => state.slots)
  const requests = useBookingStore((state) => state.requests)
  const assignSlot = useBookingStore((state) => state.assignSlot)
  const markNotified = useBookingStore((state) => state.markNotified)

  const [selectedSlots, setSelectedSlots] = useState<SelectionState>({})

  const isAdmin = useIsAdmin()
  const user = useAuthStore((state) => state.user)

  /**
   * Returns the label describing the current status of a booking request.
   */
  const getStatusLabel = (request: BookingRequest): string => {
    if (request.status === 'notified') return 'Email sent'
    if (request.status === 'assigned') return 'Slot assigned – email not yet sent'
    return 'Pending review'
  }

  /**
   * Handles assigning a slot to a particular booking request.
   */
  const handleAssignSlot = (requestId: string, slotId: string) => {
    setSelectedSlots((prev) => ({ ...prev, [requestId]: slotId }))
    assignSlot(requestId, slotId)
  }

  /**
   * Mocks sending a confirmation email and updates the request status.
   * Replace this with a call to your email-sending backend in production.
   */
  const handleSendEmail = (request: BookingRequest) => {
    if (!request.assignedSlot) {
      // In a real UI you might show a non-blocking toast here.
      window.alert('Please assign a slot before sending an email.')
      return
    }

    // TODO: Integrate with your email provider (SendGrid, SES, etc.).
    // Example pseudo-code:
    // await api.sendConfirmationEmail({ requestId: request.id })

    markNotified(request.id)
    window.alert('Confirmation email marked as sent (demo only).')
  }

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8">
      <GoogleAuthGuard
        title="Admin access required"
        description="Only authenticated iChelt staff can review and assign booking slots."
      >
        {!isAdmin ? (
          <div className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-6 text-sm text-amber-900">
            <h1 className="text-base font-semibold">Admin access limited</h1>
            <p className="mt-2">
              You are signed in
              {user?.email ? (
                <span>
                  {' '}
                  as <span className="font-mono text-xs font-semibold">{user.email}</span>
                </span>
              ) : null}
              , but this account is not configured as an iChelt admin.
            </p>
            <p className="mt-2 text-xs text-amber-800">
              Ask an administrator to add your email to the allowed admin list in the frontend code
              (ADMIN_EMAILS) and, in production, also to the backend security rules or role
              configuration.
            </p>
          </div>
        ) : (
          <>
            <header className="mb-6 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
              <div>
                <h1 className="text-2xl font-semibold text-slate-900">Booking requests</h1>
                <p className="mt-1 text-sm text-slate-600">
                  Review incoming requests, assign concrete slots, and confirm by email.
                </p>
              </div>
              <div className="text-xs text-slate-500">
                <p>
                  Requests in this demo are stored in browser memory only. Connect your own backend
                  to persist data and enforce real access control.
                </p>
              </div>
            </header>

            {requests.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-4 py-10 text-center text-sm text-slate-600">
                No booking requests yet. Once users submit the public form, their requests will
                appear here for review.
              </div>
            ) : (
              <div className="space-y-4">
                {requests.map((request) => (
                  <RequestCard
                    key={request.id}
                    request={request}
                    slots={slots}
                    selectedSlotId={selectedSlots[request.id] ?? request.assignedSlot?.id ?? ''}
                    onSlotChange={(slotId) => handleAssignSlot(request.id, slotId)}
                    onSendEmail={() => handleSendEmail(request)}
                    statusLabel={getStatusLabel(request)}
                  />
                ))}
              </div>
            )}
          </>
        )}
      </GoogleAuthGuard>
    </div>
  )
}

/**
 * Props for the per-request card component.
 */
interface RequestCardProps {
  /** The booking request to render. */
  request: BookingRequest
  /** Available booking slots for assignment. */
  slots: BookingSlot[]
  /** Currently selected slot ID for this request. */
  selectedSlotId: string
  /** Called when the admin changes the slot selection. */
  onSlotChange: (slotId: string) => void
  /** Called when the admin clicks "Send confirmation email". */
  onSendEmail: () => void
  /** Human-readable status label derived from the request status. */
  statusLabel: string
}

/**
 * RequestCard renders a single booking request with controls
 * to assign a slot and mark that an email has been sent.
 */
function RequestCard(props: RequestCardProps) {
  const { request, slots, selectedSlotId, onSlotChange, onSendEmail, statusLabel } = props

  const createdDate = new Date(request.createdAt)

  return (
    <article className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <header className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-base font-semibold text-slate-900">{request.name}</h2>
          <p className="text-xs text-slate-600">
            Requested on{' '}
            <span className="font-medium">
              {createdDate.toLocaleDateString()} at {createdDate.toLocaleTimeString()}
            </span>
          </p>
        </div>
        <span className="inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
          {statusLabel}
        </span>
      </header>

      <div className="grid gap-3 text-sm text-slate-800 sm:grid-cols-2">
        <div className="space-y-1">
          <p className="font-medium text-slate-900">Contact</p>
          <p>{request.email}</p>
        </div>
        <div className="space-y-1">
          <p className="font-medium text-slate-900">Preferred date</p>
          <p>{request.preferredDate || 'Not specified'}</p>
          <p className="font-medium text-slate-900">Preferred time window</p>
          <p>{request.preferredWindow || 'Not specified'}</p>
        </div>
      </div>

      {request.notes ? (
        <div className="rounded-xl bg-slate-50 px-3 py-2 text-sm text-slate-700">
          <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-500">
            Notes
          </p>
          <p>{request.notes}</p>
        </div>
      ) : null}

      <div className="flex flex-col gap-3 border-t border-slate-100 pt-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1 text-sm">
          <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600">
            Assign slot
          </label>
          <select
            value={selectedSlotId}
            onChange={(event) => onSlotChange(event.target.value)}
            className="mt-1 block w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 sm:w-64"
          >
            <option value="">Select a slot</option>
            {slots.map((slot) => (
              <option key={slot.id} value={slot.id}>
                {slot.label}
              </option>
            ))}
          </select>
          {request.assignedSlot ? (
            <p className="text-xs text-slate-500">
              Assigned:{' '}
              <span className="font-medium text-slate-800">{request.assignedSlot.label}</span>
            </p>
          ) : (
            <p className="text-xs text-slate-500">
              Choose a slot to propose to the requester in the confirmation email.
            </p>
          )}
        </div>

        <div className="flex flex-col items-start gap-2 sm:items-end">
          <button
            type="button"
            onClick={onSendEmail}
            className="inline-flex items-center justify-center rounded-full bg-emerald-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
          >
            Send confirmation email (demo)
          </button>
          <p className="max-w-xs text-[11px] text-slate-500">
            This button only updates local status in this demo. Connect it to your email backend to
            send real confirmation messages.
          </p>
        </div>
      </div>
    </article>
  )
}
