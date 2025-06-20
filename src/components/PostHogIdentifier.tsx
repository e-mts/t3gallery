'use client'

import { useUser } from '@clerk/nextjs'
import { useEffect, useRef } from 'react'
import posthog from 'posthog-js'

export function PostHogIdentifier() {
  const { user, isLoaded } = useUser()
  const previousUserId = useRef<string | null>(null)

  useEffect(() => {
    if (isLoaded) {
      if (user) {
        // User is signed in - identify them
        posthog.identify(user.id, {
          email: user.emailAddresses[0]?.emailAddress,
          name: user.fullName,
          username: user.username,
        })
        previousUserId.current = user.id
      } else if (previousUserId.current) {
        // User was previously signed in but now signed out - reset
        posthog.reset()
        previousUserId.current = null
      }
    }
  }, [user, isLoaded])

  return null
}