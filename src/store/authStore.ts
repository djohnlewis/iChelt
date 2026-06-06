/** 
 * @file Defines a minimal authentication store for Google-style sign-in.
 * This is a front-end mock that simulates Google authentication.
 */

import { create } from 'zustand'

/**
 * Represents a simplified Google user profile.
 */
export interface GoogleUser {
  /** Display name of the authenticated user. */
  name: string
  /** Email address of the authenticated user. */
  email: string
  /** Optional avatar URL for the authenticated user. */
  avatarUrl?: string
}

/**
 * Authentication store state and actions.
 */
interface AuthState {
  /** Currently authenticated user, if any. */
  user: GoogleUser | null
  /** Convenience flag derived from user presence. */
  isAuthenticated: boolean
  /**
   * Mock Google sign-in action.
   * In production, replace this with a real Google Identity Services flow.
   */
  signInWithGoogleMock: () => void
  /**
   * Signs the current user out.
   */
  signOut: () => void
}

/**
 * Global auth store used across the app to gate access to pages.
 */
export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  signInWithGoogleMock: () =>
    set(() => ({
      user: {
        name: 'Demo User',
        email: 'demo.user@example.com',
        avatarUrl: 'https://pub-cdn.sider.ai/u/U0AWHZ00V2/web-coder/6a242984614ae89139df04f4/resource/9f016cbd-cdbb-4ca8-96c4-23ee9af5745b.jpg',
      },
      isAuthenticated: true,
    })),
  signOut: () =>
    set(() => ({
      user: null,
      isAuthenticated: false,
    })),
}))