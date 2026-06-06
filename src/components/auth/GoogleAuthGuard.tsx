/** 
 * @file GoogleAuthGuard component that gates content behind a mock Google sign-in.
 * Replace the mock with a real Google auth flow for production use.
 */

import type { ReactNode } from 'react'
import { useAuthStore } from '../../store/authStore'

/**
 * Props for the GoogleAuthGuard component.
 */
interface GoogleAuthGuardProps {
  /** Content to render when the user is authenticated. */
  children: ReactNode
  /** Optional title shown on the sign-in card. */
  title?: string
  /** Optional description shown under the title. */
  description?: string
}

/**
 * GoogleAuthGuard will render its children only when the user is authenticated.
 * Otherwise it shows a sign-in card with a mock "Sign in with Google" button.
 */
export function GoogleAuthGuard(props: GoogleAuthGuardProps) {
  const { children, title, description } = props
  const { isAuthenticated, user, signInWithGoogleMock, signOut } = useAuthStore()

  if (!isAuthenticated) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center px-4 py-8">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white/80 p-8 shadow-lg shadow-slate-200 backdrop-blur">
          <h1 className="text-2xl font-semibold text-slate-900">
            {title ?? 'Sign in to continue'}
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            {description ??
              'Please sign in with your Google account before booking or reviewing slots.'}
          </p>
          <button
            type="button"
            onClick={signInWithGoogleMock}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-blue-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
          >
            <span className="h-5 w-5 rounded-full bg-white">
              <span className="sr-only">Google logo (mock)</span>
            </span>
            <span>Sign in with Google (demo)</span>
          </button>
          <p className="mt-4 text-xs text-slate-500">
            This is a demo-only sign-in. Connect real Google authentication here using Google
            Identity Services or your preferred auth provider.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex min-h-[60vh] flex-col">
      <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">
        <div className="flex items-center gap-3">
          <img
            src={user?.avatarUrl ?? 'https://pub-cdn.sider.ai/u/U0AWHZ00V2/web-coder/6a242984614ae89139df04f4/resource/44ff7506-ac0e-449f-865c-5e65378c3180.jpg'}
            alt={user?.name ?? 'User avatar'}
            className="h-8 w-8 rounded-full object-cover"
          />
          <div>
            <p className="font-medium text-slate-900">{user?.name}</p>
            <p className="text-xs text-slate-600">{user?.email}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={signOut}
          className="rounded-full border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-100"
        >
          Sign out
        </button>
      </div>
      <div className="mt-4 flex-1">{children}</div>
    </div>
  )
}