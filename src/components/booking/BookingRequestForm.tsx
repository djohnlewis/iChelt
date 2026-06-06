/** 
 * @file BookingRequestForm component that collects booking details from the user.
 * Includes preferred date, basic contact info, and a simple CAPTCHA gate.
 */

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { BookingCaptcha } from './BookingCaptcha'
import { useBookingStore, type BookingRequestInput } from '../../store/bookingStore'

/**
 * Validation schema for the public booking request form.
 */
const BookingRequestSchema = z.object({
  name: z
    .string()
    .min(2, 'Please enter your full name.')
    .max(100, 'Name is too long.'),
  email: z
    .string()
    .email('Please enter a valid email.')
    .max(160, 'Email is too long.'),
  preferredDate: z.string().min(1, 'Please choose a preferred date.'),
  preferredWindow: z
    .string()
    .min(1, 'Please select a preferred time window.')
    .max(80, 'Preferred time window is too long.'),
  notes: z
    .string()
    .max(1000, 'Notes are too long.')
    .optional()
    .or(z.literal('')),
})

/**
 * Strongly typed values inferred from the Zod schema.
 */
type BookingRequestFormValues = z.infer<typeof BookingRequestSchema>

/**
 * BookingRequestForm renders the main form used by authenticated users
 * to request a booking slot with their preferred date and time window.
 */
export function BookingRequestForm() {
  const createRequest = useBookingStore((state) => state.createRequest)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<BookingRequestFormValues>({
    resolver: zodResolver(BookingRequestSchema),
    defaultValues: {
      name: '',
      email: '',
      preferredDate: '',
      preferredWindow: '',
      notes: '',
    },
  })

  const [captchaVerified, setCaptchaVerified] = useState(false)
  const [captchaError, setCaptchaError] = useState<string | null>(null)
  const [submitMessage, setSubmitMessage] = useState<string | null>(null)

  /**
   * Handles validated form submission, enforcing the CAPTCHA check
   * and creating a new request in the global booking store.
   */
  const onSubmit = async (values: BookingRequestFormValues) => {
    setSubmitMessage(null)

    if (!captchaVerified) {
      setCaptchaError('Please confirm that you are not a robot.')
      return
    }

    setCaptchaError(null)

    const payload: BookingRequestInput = {
      name: values.name.trim(),
      email: values.email.trim().toLowerCase(),
      preferredDate: values.preferredDate,
      preferredWindow: values.preferredWindow,
      notes: values.notes?.trim() || undefined,
    }

    // In a real application, this is where you would:
    // 1. Call your backend API.
    // 2. Persist the request to a database.
    // 3. Trigger any server-side validation or workflows.
    createRequest(payload)

    setSubmitMessage(
      'Your request has been submitted. You will receive a confirmation email once a slot is assigned.',
    )
    reset()
    setCaptchaVerified(false)
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-6 rounded-2xl border border-slate-200 bg-white/80 p-6 shadow-sm shadow-slate-200 backdrop-blur"
    >
      <div>
        <h2 className="text-xl font-semibold text-slate-900">Request a booking slot</h2>
        <p className="mt-1 text-sm text-slate-600">
          Choose your preferred date and time window. An iChelt coordinator will review your
          request and confirm the exact slot by email.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-slate-800" htmlFor="name">
            Full name
          </label>
          <input
            id="name"
            type="text"
            {...register('name')}
            className="block w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
            placeholder="e.g. Alex Johnson"
          />
          {errors.name ? (
            <p className="text-xs font-medium text-red-600">{errors.name.message}</p>
          ) : null}
        </div>

        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-slate-800" htmlFor="email">
            Email address
          </label>
          <input
            id="email"
            type="email"
            {...register('email')}
            className="block w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
            placeholder="you@example.com"
          />
          {errors.email ? (
            <p className="text-xs font-medium text-red-600">{errors.email.message}</p>
          ) : null}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-slate-800" htmlFor="preferredDate">
            Preferred date
          </label>
          <input
            id="preferredDate"
            type="date"
            {...register('preferredDate')}
            className="block w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
          />
          {errors.preferredDate ? (
            <p className="text-xs font-medium text-red-600">{errors.preferredDate.message}</p>
          ) : null}
        </div>

        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-slate-800" htmlFor="preferredWindow">
            Preferred time window
          </label>
          <select
            id="preferredWindow"
            {...register('preferredWindow')}
            className="block w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
            defaultValue=""
          >
            <option value="" disabled>
              Select a time window
            </option>
            <option value="Morning (09:00–11:00)">Morning (09:00–11:00)</option>
            <option value="Midday (11:30–13:30)">Midday (11:30–13:30)</option>
            <option value="Afternoon (14:00–16:00)">Afternoon (14:00–16:00)</option>
            <option value="Evening (16:30–18:30)">Evening (16:30–18:30)</option>
          </select>
          {errors.preferredWindow ? (
            <p className="text-xs font-medium text-red-600">{errors.preferredWindow.message}</p>
          ) : null}
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="block text-sm font-medium text-slate-800" htmlFor="notes">
          Additional notes (optional)
        </label>
        <textarea
          id="notes"
          rows={4}
          {...register('notes')}
          className="block w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
          placeholder="Share any context, accessibility needs, or constraints."
        />
        {errors.notes ? (
          <p className="text-xs font-medium text-red-600">{errors.notes.message}</p>
        ) : null}
      </div>

      <BookingCaptcha
        value={captchaVerified}
        onChange={(checked) => {
          setCaptchaVerified(checked)
          if (checked) setCaptchaError(null)
        }}
        error={captchaError ?? undefined}
      />

      <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:bg-blue-300"
        >
          {isSubmitting ? 'Submitting…' : 'Submit request'}
        </button>
        <p className="text-xs text-slate-500">
          Your request will be reviewed by iChelt. Submitting this form does not guarantee a
          specific slot until you receive a confirmation email.
        </p>
      </div>

      {submitMessage ? (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-800">
          {submitMessage}
        </div>
      ) : null}
    </form>
  )
}