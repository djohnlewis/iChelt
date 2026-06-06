/** 
 * @file Central store for booking slots and booking requests.
 * Uses Zustand to share state between the booking and admin pages.
 */

import { create } from 'zustand'

/**
 * Represents a discrete booking slot that can be assigned to a request.
 */
export interface BookingSlot {
  /** Unique identifier for the slot. */
  id: string
  /** Human-readable label, e.g. "Morning (09:00–11:00)". */
  label: string
  /** Optional ISO start time for integration with a backend. */
  start?: string
  /** Optional ISO end time for integration with a backend. */
  end?: string
}

/**
 * Input data collected from the public request form.
 */
export interface BookingRequestInput {
  /** Full name of the requester. */
  name: string
  /** Contact email of the requester. */
  email: string
  /** Preferred date for the appointment (YYYY-MM-DD). */
  preferredDate: string
  /** Optional preferred time window description. */
  preferredWindow?: string
  /** Additional notes or context. */
  notes?: string
}

/**
 * Full booking request persisted in the store.
 */
export interface BookingRequest extends BookingRequestInput {
  /** Unique identifier for the request. */
  id: string
  /** Creation timestamp in ISO format. */
  createdAt: string
  /** Current state of the request in the workflow. */
  status: 'pending' | 'assigned' | 'notified'
  /** Slot assigned by an admin, if any. */
  assignedSlot?: BookingSlot
}

/**
 * Store shape handling booking slots and requests.
 */
interface BookingStoreState {
  /** Available booking slots for admins to assign. */
  slots: BookingSlot[]
  /** All captured booking requests. */
  requests: BookingRequest[]
  /**
   * Creates a new booking request from public form input.
   */
  createRequest: (data: BookingRequestInput) => BookingRequest
  /**
   * Assigns a booking slot to a specific request.
   */
  assignSlot: (requestId: string, slotId: string) => void
  /**
   * Marks a request as notified after a confirmation email is sent.
   */
  markNotified: (requestId: string) => void
}

/**
 * Static example slots. In production you may want to fetch these from an API.
 */
const DEFAULT_SLOTS: BookingSlot[] = [
  {
    id: 'morning',
    label: 'Morning (09:00–11:00)',
  },
  {
    id: 'midday',
    label: 'Midday (11:30–13:30)',
  },
  {
    id: 'afternoon',
    label: 'Afternoon (14:00–16:00)',
  },
  {
    id: 'evening',
    label: 'Evening (16:30–18:30)',
  },
]

/**
 * Global booking store for slots and requests.
 */
export const useBookingStore = create<BookingStoreState>((set, get) => ({
  slots: DEFAULT_SLOTS,
  requests: [],
  createRequest: (data: BookingRequestInput) => {
    const newRequest: BookingRequest = {
      ...data,
      id: `req_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      createdAt: new Date().toISOString(),
      status: 'pending',
    }

    set((state) => ({
      requests: [newRequest, ...state.requests],
    }))

    return newRequest
  },
  assignSlot: (requestId: string, slotId: string) => {
    const slot = get().slots.find((s) => s.id === slotId)
    if (!slot) return

    set((state) => ({
      requests: state.requests.map((req) =>
        req.id === requestId
          ? {
              ...req,
              status: 'assigned',
              assignedSlot: slot,
            }
          : req,
      ),
    }))
  },
  markNotified: (requestId: string) => {
    set((state) => ({
      requests: state.requests.map((req) =>
        req.id === requestId
          ? {
              ...req,
              status: 'notified',
            }
          : req,
      ),
    }))
  },
}))