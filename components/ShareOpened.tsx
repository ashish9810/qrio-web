'use client'

import { useEffect, useRef } from 'react'
import { getWebId } from '@/lib/analytics'
import { detectDevice } from '@/lib/device'
import { pageShare } from '@/lib/share'

/**
 * Reports "Share Link Opened" once per page view when the address carries a
 * share code. Runs in the browser, so the page itself stays cached and bots
 * that only read the HTML are not counted. Failures are silent.
 */
export default function ShareOpened() {
  const sent = useRef(false)
  useEffect(() => {
    if (sent.current) return
    sent.current = true
    const share = pageShare()
    if (!share?.s) return
    void fetch('/api/share-open', {
      method: 'POST',
      keepalive: true,
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        s: share.s,
        kind: share.kind,
        slug: share.slug,
        part: share.part,
        device: detectDevice().device,
        web_id: getWebId(),
      }),
    }).catch(() => {})
  }, [])
  return null
}
