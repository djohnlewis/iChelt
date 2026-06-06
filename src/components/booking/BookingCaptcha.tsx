/** 
 * @file BookingCaptcha component providing a simple human check UI.
 * This is a visual placeholder; integrate a real CAPTCHA (e.g. reCAPTCHA) for production.
 */

import type { ChangeEvent } from 'react'

/**
 * Props for the BookingCaptcha component.
 */
interface BookingCaptchaProps {
  /** Current verification state. */
  value: boolean
  /** Called whenever the verification state changes. */
  onChange: (verified: boolean) => void
  /** Optional error message to display under the control. */
  error?: string
}

/**
 * BookingCaptcha displays a simple "I'm not a robot" checkbox-style control.
 * It is not a secure CAPTCHA; replace with a real CAPTCHA widget in production.
 */
export function BookingCaptcha(props: BookingCaptchaProps) {
  const { value, onChange, error } = props

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange(event.target.checked)
  }

  return (
    <div className="space-y-2">
      <label className="flex items-center gap-3 rounded-xl border border-slate-300 bg-slate-50 px-3 py-2.5 text-sm text-slate-800">
        <input
          type="checkbox"
          checked={value}
          onChange={handleChange}
          className="h-4 w-4 rounded border-slate-400 text-blue-600 focus:ring-blue-500"
        />
        <span>I&apos;m not a robot</span>
      </label>
      <p className="text-xs text-slate-500">
        Demo-only human check. Connect Google reCAPTCHA or another verification service here.
      </p>
      {error ? <p className="text-xs font-medium text-red-600">{error}</p> : null}
    </div>
  )
}