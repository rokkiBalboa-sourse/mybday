import React, { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react'
import { MENU_PAGES } from '../../data/eventData'

interface MenuModalProps {
  open: boolean
  onClose: () => void
}

export const MenuModal: React.FC<MenuModalProps> = ({ open, onClose }) => {
  const [activeIndex, setActiveIndex] = useState(0)
  const [zoomed, setZoomed] = useState(false)
  const touchStartX = useRef<number | null>(null)
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])
  const scrollRef = useRef<HTMLDivElement | null>(null)

  const goPrev = useCallback(() => {
    setZoomed(false)
    setActiveIndex((prev) => (prev <= 0 ? MENU_PAGES.length - 1 : prev - 1))
  }, [])

  const goNext = useCallback(() => {
    setZoomed(false)
    setActiveIndex((prev) => (prev >= MENU_PAGES.length - 1 ? 0 : prev + 1))
  }, [])

  useEffect(() => {
    if (!open) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prevOverflow
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowLeft') goPrev()
      else if (e.key === 'ArrowRight') goNext()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose, goPrev, goNext])

  useEffect(() => {
    if (!open) return
    tabRefs.current[activeIndex]?.scrollIntoView({
      behavior: 'smooth',
      inline: 'center',
      block: 'nearest',
    })
    scrollRef.current?.scrollTo({ top: 0, left: 0 })
  }, [activeIndex, open])

  if (!open) return null

  const current = MENU_PAGES[activeIndex]

  const handleTouchStart = (e: React.TouchEvent) => {
    if (zoomed) return
    touchStartX.current = e.touches[0]?.clientX ?? null
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (zoomed || touchStartX.current === null) return
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current
    const delta = endX - touchStartX.current
    touchStartX.current = null
    if (Math.abs(delta) >= 56) {
      if (delta < 0) goNext()
      else goPrev()
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Меню кальян-бара Мята"
      className="fixed inset-0 z-50 bg-[#080A0F]/95 backdrop-blur-md flex flex-col animate-modal-in"
    >
      {/* Top sticky header */}
      <div className="shrink-0 w-full max-w-[540px] mx-auto px-3.5 pt-3.5 pb-2.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <h2 className="text-base font-semibold text-white">Меню</h2>
            <span className="px-2 py-0.5 rounded-md bg-white/[0.08] font-mono text-[11px] text-slate-300 tabular-nums">
              {activeIndex + 1} / {MENU_PAGES.length}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setZoomed((z) => !z)}
              aria-label={zoomed ? 'Уменьшить' : 'Увеличить'}
              className="h-9 px-3 rounded-full bg-white/[0.08] hover:bg-white/[0.15] text-xs font-medium text-slate-100 inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              {zoomed ? (
                <>
                  <ZoomOut className="w-4 h-4" strokeWidth={1.75} />
                  <span>1×</span>
                </>
              ) : (
                <>
                  <ZoomIn className="w-4 h-4" strokeWidth={1.75} />
                  <span>Приблизить</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Закрыть меню"
              className="w-9 h-9 rounded-full bg-white/[0.08] hover:bg-white/[0.16] text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" strokeWidth={1.85} />
            </button>
          </div>
        </div>

        {/* Category tabs */}
        <div
          role="tablist"
          aria-label="Разделы меню"
          className="mt-2.5 flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5"
        >
          {MENU_PAGES.map((page, idx) => {
            const active = idx === activeIndex
            return (
              <button
                key={page.id}
                ref={(el) => {
                  tabRefs.current[idx] = el
                }}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setZoomed(false)
                  setActiveIndex(idx)
                }}
                className={`shrink-0 h-8 px-3 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#2563EB] text-white'
                    : 'bg-[#161D2B] text-slate-300 hover:text-white border border-white/[0.08]'
                }`}
              >
                {page.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Scrollable / zoomable menu sheet viewer */}
      <div
        ref={scrollRef}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="flex-1 overflow-auto px-3 pb-4"
      >
        <div
          className={`mx-auto transition-[width] duration-200 ${
            zoomed ? 'w-[185%] max-w-[920px]' : 'w-full max-w-[540px]'
          }`}
        >
          <img
            src={current.src}
            alt={`Меню — ${current.label}`}
            onClick={() => setZoomed((z) => !z)}
            className="w-full h-auto rounded-2xl border border-white/[0.08] shadow-2xl cursor-zoom-in select-none"
            style={zoomed ? { cursor: 'zoom-out' } : undefined}
          />
          {!zoomed && (
            <p className="text-center text-[11px] text-slate-400 mt-2.5">
              Нажми на меню, чтобы приблизить, или свайпни влево/вправо
            </p>
          )}
        </div>
      </div>

      {/* Bottom quick Prev / Next bar */}
      <div className="shrink-0 w-full max-w-[540px] mx-auto px-3.5 py-3 border-t border-white/[0.07] flex items-center justify-between gap-2 bg-[#080A0F]/90">
        <button
          type="button"
          onClick={goPrev}
          className="h-10 px-4 rounded-full bg-[#161D2B] hover:bg-[#1E2738] border border-white/[0.08] text-xs font-medium text-slate-100 inline-flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" strokeWidth={1.75} />
          <span>Назад</span>
        </button>

        <span className="text-xs font-medium text-slate-300 truncate">
          {current.label}
        </span>

        <button
          type="button"
          onClick={goNext}
          className="h-10 px-4 rounded-full bg-[#161D2B] hover:bg-[#1E2738] border border-white/[0.08] text-xs font-medium text-slate-100 inline-flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          <span>Дальше</span>
          <ChevronRight className="w-4 h-4" strokeWidth={1.75} />
        </button>
      </div>
    </div>
  )
}
