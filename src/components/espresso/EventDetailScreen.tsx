import React from 'react'
import {
  ArrowUpRight,
  Calendar,
  Check,
  Gift,
  Heart,
  MapPin,
  UtensilsCrossed,
} from 'lucide-react'
import { downloadCalendarEvent, EVENT_DATA } from '../../data/eventData'
import { playApplePaySound } from '../../utils/applePaySound'

interface EventDetailScreenProps {
  confirmed: boolean
  onGetTicket: () => void
  onOpenMenu: () => void
  calendarSaved: boolean
  onCalendarSaved: () => void
}

export const EventDetailScreen: React.FC<EventDetailScreenProps> = ({
  confirmed,
  onGetTicket,
  onOpenMenu,
  calendarSaved,
  onCalendarSaved,
}) => {
  const handlePrimaryClick = () => {
    playApplePaySound()
    onGetTicket()
  }

  const handleCalendarClick = () => {
    downloadCalendarEvent()
    onCalendarSaved()
  }

  return (
    <article
      aria-label="Приглашение на День рождения"
      className="relative w-full rounded-[34px] overflow-hidden bg-gradient-to-b from-[#161D2B] via-[#101520] to-[#0B0E16] text-slate-100 ring-1 ring-white/[0.09] shadow-[0_28px_64px_rgba(0,0,0,0.68)] flex flex-col"
    >
      {/* Clean unobstructed photo hero */}
      <div className="relative h-[308px] w-full overflow-hidden shrink-0 bg-[#0D111A]">
        <img
          src={EVENT_DATA.photoUrl}
          alt="Приглашение на день рождения"
          className="w-full h-full object-cover object-[50%_26%]"
        />

        {/* Smooth dark slate-navy fade into lower card body */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#101520] via-[#101520]/80 to-transparent"
        />

        {/* Headline only */}
        <div className="absolute bottom-3 inset-x-5">
          <h1 className="text-[24px] font-semibold tracking-[-0.02em] leading-tight text-white">
            {EVENT_DATA.headline}
          </h1>
        </div>
      </div>

      {/* Main obsidian / dark-navy content */}
      <div className="px-5 pt-4 pb-5 flex flex-col gap-5">
        <div className="flex flex-col gap-5">
          {/* Date & Time row + Calendar button */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-6">
              <div>
                <div className="text-sm font-semibold tabular-nums text-white leading-tight">
                  20
                </div>
                <div className="text-xs text-slate-400 mt-0.5">Декабря</div>
              </div>

              <div>
                <div className="text-sm font-semibold text-white leading-tight">
                  Воскресенье
                </div>
                <div className="text-xs text-slate-400 tabular-nums mt-0.5">
                  {EVENT_DATA.time} — до позднего вечера
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCalendarClick}
              title="Сохранить в календарь (.ics)"
              aria-label="Сохранить в календарь"
              className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                calendarSaved
                  ? 'bg-emerald-500/20 text-emerald-400 ring-1 ring-emerald-400/35'
                  : 'bg-white/[0.08] hover:bg-white/[0.15] text-slate-200'
              }`}
            >
              {calendarSaved ? (
                <Check className="w-4 h-4" strokeWidth={2} />
              ) : (
                <Calendar className="w-4 h-4" strokeWidth={1.65} />
              )}
            </button>
          </div>

          {/* Personal message */}
          <p className="text-[13.5px] leading-relaxed text-slate-200">
            {EVENT_DATA.aboutText}
          </p>

          {/* Детали */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-semibold text-white">Детали</span>
              <a
                href={EVENT_DATA.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-blue-400 hover:text-blue-300 transition-colors"
              >
                <span>2ГИС</span>
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} />
              </a>
            </div>

            <ul className="space-y-2.5 text-[13px] text-slate-300">
              <li className="flex items-center gap-2.5">
                <span className="w-4 h-4 rounded-full bg-white/[0.10] text-slate-200 flex items-center justify-center shrink-0">
                  <Check className="w-2.5 h-2.5" strokeWidth={2.5} />
                </span>
                <span>Еда, напитки, кальян — за мой счёт</span>
              </li>

              <li className="flex items-center gap-2.5">
                <span className="w-4 h-4 rounded-full bg-white/[0.10] text-slate-200 flex items-center justify-center shrink-0">
                  <Check className="w-2.5 h-2.5" strokeWidth={2.5} />
                </span>
                <a
                  href={EVENT_DATA.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white underline decoration-slate-500 underline-offset-2 transition-colors"
                >
                  Место: {EVENT_DATA.venue}
                </a>
              </li>

              <li className="flex items-center gap-2.5">
                <span className="w-4 h-4 rounded-full bg-white/[0.10] text-slate-200 flex items-center justify-center shrink-0">
                  <Check className="w-2.5 h-2.5" strokeWidth={2.5} />
                </span>
                <span>Главное, что ты придёшь</span>
              </li>
            </ul>
          </div>

          {/* Виш-лист */}
          <a
            href={EVENT_DATA.wishlistUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group block rounded-[16px] bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] hover:border-blue-400/35 px-4 py-3 transition-colors"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-white">
                <Gift className="w-4 h-4 text-blue-400 shrink-0" strokeWidth={1.65} />
                <span>Виш-лист</span>
              </span>
              <ArrowUpRight
                className="w-4 h-4 text-slate-400 group-hover:text-blue-300 shrink-0 transition-colors"
                strokeWidth={1.65}
              />
            </div>
            <p className="mt-1.5 text-xs text-slate-400 leading-relaxed">
              {EVENT_DATA.wishlistNote}
              <Heart
                className="inline-block w-3.5 h-3.5 text-rose-400 fill-rose-400 ml-1 align-[-2px]"
                aria-hidden="true"
              />
            </p>
          </a>
        </div>

        {/* Bottom actions */}
        <div className="pt-1 flex flex-col gap-2.5">
          <button
            type="button"
            onClick={handlePrimaryClick}
            className="w-full h-12 rounded-full bg-[#2563EB] hover:bg-[#3B82F6] active:scale-[0.98] text-white text-[15px] font-semibold inline-flex items-center justify-center gap-2 shadow-[0_10px_28px_rgba(37,99,235,0.28)] transition-[background-color,transform] duration-150 cursor-pointer"
          >
            {confirmed && <Check className="w-4 h-4" strokeWidth={2.25} />}
            <span>Я приду</span>
          </button>

          <div className="grid grid-cols-[auto_1fr] gap-2">
            <button
              type="button"
              onClick={onOpenMenu}
              className="h-11 px-4 rounded-full bg-[#1C2333] hover:bg-[#242D42] active:scale-[0.98] text-slate-100 border border-white/[0.10] text-sm font-medium inline-flex items-center justify-center gap-2 transition-[background-color,transform] duration-150 cursor-pointer"
            >
              <UtensilsCrossed className="w-4 h-4 text-blue-400 shrink-0" strokeWidth={1.75} />
              <span>Меню</span>
            </button>

            <a
              href={EVENT_DATA.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="h-11 px-4 rounded-full bg-[#1C2333] hover:bg-[#242D42] active:scale-[0.98] text-slate-100 border border-white/[0.10] text-sm font-medium inline-flex items-center justify-center gap-2 transition-[background-color,transform] duration-150"
            >
              <MapPin className="w-4 h-4 text-blue-400 shrink-0" strokeWidth={1.75} />
              <span className="truncate">Открыть на картах</span>
            </a>
          </div>
        </div>
      </div>
    </article>
  )
}
