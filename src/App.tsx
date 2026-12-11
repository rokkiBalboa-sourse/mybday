import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { EventDetailScreen } from './components/espresso/EventDetailScreen'
import { MenuModal } from './components/espresso/MenuModal'
import { TicketScreen } from './components/espresso/TicketScreen'

type Screen = 'detail' | 'ticket'

export function App() {
  const [screen, setScreen] = useState<Screen>('detail')
  const [confirmed, setConfirmed] = useState<boolean>(false)
  const [calendarSaved, setCalendarSaved] = useState<boolean>(false)
  const [menuOpen, setMenuOpen] = useState<boolean>(false)
  const [toastMessage, setToastMessage] = useState<string | null>(null)
  const [stageHeight, setStageHeight] = useState<number | undefined>(undefined)

  const detailRef = useRef<HTMLDivElement | null>(null)
  const ticketRef = useRef<HTMLDivElement | null>(null)
  const touchStartX = useRef<number | null>(null)
  const toastTimeoutRef = useRef<number | null>(null)

  const isTicket = screen === 'ticket'

  const measureActiveHeight = useCallback(() => {
    const activeEl = isTicket ? ticketRef.current : detailRef.current
    if (activeEl) {
      setStageHeight(activeEl.offsetHeight)
    }
  }, [isTicket])

  useLayoutEffect(() => {
    measureActiveHeight()
  }, [measureActiveHeight])

  useEffect(() => {
    const activeEl = isTicket ? ticketRef.current : detailRef.current
    if (!activeEl || typeof ResizeObserver === 'undefined') return
    const observer = new ResizeObserver(() => measureActiveHeight())
    observer.observe(activeEl)
    return () => observer.disconnect()
  }, [isTicket, measureActiveHeight])

  const showToast = useCallback((text: string) => {
    setToastMessage(text)
    if (toastTimeoutRef.current) window.clearTimeout(toastTimeoutRef.current)
    toastTimeoutRef.current = window.setTimeout(() => setToastMessage(null), 2600)
  }, [])

  const handleGetTicket = useCallback(() => {
    setConfirmed(true)
    setScreen('ticket')
  }, [])

  const handleCalendarSaved = useCallback(() => {
    setCalendarSaved(true)
    showToast('Событие сохранено в календарь (.ics)')
    window.setTimeout(() => setCalendarSaved(false), 2600)
  }, [showToast])

  useEffect(() => {
    if (menuOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') setScreen('ticket')
      else if (e.key === 'ArrowLeft') setScreen('detail')
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  useEffect(() => {
    return () => {
      if (toastTimeoutRef.current) window.clearTimeout(toastTimeoutRef.current)
    }
  }, [])

  const handleTouchStart = (e: React.TouchEvent) => {
    if (menuOpen) return
    touchStartX.current = e.touches[0]?.clientX ?? null
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (menuOpen || touchStartX.current === null) return
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current
    const delta = endX - touchStartX.current
    touchStartX.current = null
    if (Math.abs(delta) >= 52) {
      if (delta < 0) setScreen('ticket')
      else setScreen('detail')
    }
  }

  return (
    <div className="min-h-dvh w-full flex flex-col items-center justify-center px-3.5 py-4 sm:py-6 overflow-x-clip">
      <main
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="w-full max-w-[404px] animate-card-mount"
      >
        <div className="flip-scene">
          <div
            className={`flip-stage ${isTicket ? 'is-flipped' : ''}`}
            style={stageHeight ? { height: `${stageHeight}px` } : undefined}
          >
            {/* Front face: Invitation */}
            <div
              ref={detailRef}
              aria-hidden={isTicket}
              className={`flip-face flip-face-front ${
                isTicket ? 'pointer-events-none' : ''
              }`}
            >
              <EventDetailScreen
                confirmed={confirmed}
                onGetTicket={handleGetTicket}
                onOpenMenu={() => setMenuOpen(true)}
                calendarSaved={calendarSaved}
                onCalendarSaved={handleCalendarSaved}
              />
            </div>

            {/* Back face: Ticket */}
            <div
              ref={ticketRef}
              aria-hidden={!isTicket}
              className={`flip-face flip-face-back ${
                isTicket ? '' : 'pointer-events-none'
              }`}
            >
              <TicketScreen
                confirmed={confirmed}
                onBack={() => setScreen('detail')}
                onOpenMenu={() => setMenuOpen(true)}
                calendarSaved={calendarSaved}
                onCalendarSaved={handleCalendarSaved}
              />
            </div>
          </div>
        </div>
      </main>

      <MenuModal open={menuOpen} onClose={() => setMenuOpen(false)} />

      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 max-w-[360px] text-center px-4 py-2.5 rounded-2xl bg-[#161D2B]/95 backdrop-blur-md border border-white/15 text-xs font-medium text-white shadow-lg leading-snug"
        >
          {toastMessage}
        </div>
      )}
    </div>
  )
}

export default App
