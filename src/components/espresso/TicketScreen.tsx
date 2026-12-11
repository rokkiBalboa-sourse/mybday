import React from 'react'
import {
  ArrowUpRight,
  CalendarCheck,
  CalendarPlus,
  ChevronLeft,
  MapPin,
  UtensilsCrossed,
} from 'lucide-react'
import {
  downloadCalendarEvent,
  EVENT_DATA,
  getStatusLabel,
} from '../../data/eventData'
import { BarcodeSVG } from '../TicketPrimitives'

interface TicketScreenProps {
  confirmed: boolean
  onBack: () => void
  onOpenMenu: () => void
  calendarSaved: boolean
  onCalendarSaved: () => void
}

export const TicketScreen: React.FC<TicketScreenProps> = ({
  confirmed,
  onBack,
  onOpenMenu,
  calendarSaved,
  onCalendarSaved,
}) => {
  const handleCalendarClick = () => {
    downloadCalendarEvent()
    onCalendarSaved()
  }

  return (
    <article
      aria-label="Экран билета"
      className="relative w-full rounded-[34px] overflow-hidden bg-gradient-to-b from-[#161D2B] via-[#101520] to-[#0B0E16] text-white ring-1 ring-white/[0.09] shadow-[0_28px_64px_rgba(0,0,0,0.68)] px-4 pt-4 pb-5 flex flex-col"
    >
      {/* Top navigation bar */}
      <div className="flex items-center justify-between mb-4">
        <button
          type="button"
          onClick={onBack}
          aria-label="Назад к приглашению"
          className="w-10 h-10 rounded-full bg-white/[0.09] hover:bg-white/[0.16] text-white flex items-center justify-center transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" strokeWidth={1.75} />
        </button>

        <span className="text-[15px] font-semibold tracking-tight text-white">
          Билет
        </span>

        <div className="w-10 h-10" aria-hidden="true" />
      </div>

      {/* Dark slate-navy outer ticket holder */}
      <div className="rounded-[26px] bg-[#1C2333] p-3.5 shadow-inner border border-white/[0.05]">
        {/* Top portrait banner inside ticket holder */}
        <div className="relative h-[148px] w-full rounded-[18px] overflow-hidden bg-[#0F141F]">
          <img
            src={EVENT_DATA.photoUrl}
            alt="Обложка билета"
            className="w-full h-full object-cover object-[50%_26%]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0F141F]/45 via-transparent to-transparent"
          />
        </div>

        {/* Pure white notched ticket card */}
        <div className="relative mt-3.5 rounded-[20px] bg-white text-[#0F172A] overflow-hidden shadow-sm">
          {/* Upper ticket headline */}
          <div className="px-5 pt-5 pb-4 text-center">
            <h2 className="text-[18px] font-semibold tracking-[-0.015em] text-[#0F172A] leading-snug">
              {EVENT_DATA.headline}
            </h2>
          </div>

          <div className="mx-5 border-t border-dashed border-slate-200" />

          {/* 2x2 ticket fields */}
          <div className="px-5 py-4 grid grid-cols-2 gap-y-4 gap-x-3 text-left">
            <div>
              <div className="text-[11px] text-slate-400">Дата</div>
              <div className="text-[13px] font-semibold text-[#0F172A] mt-0.5 tabular-nums">
                {EVENT_DATA.dateWords} 2026
              </div>
            </div>

            <div className="text-right">
              <div className="text-[11px] text-slate-400">Время</div>
              <div className="text-[13px] font-semibold text-[#0F172A] mt-0.5 tabular-nums">
                {EVENT_DATA.time}
              </div>
            </div>

            <div>
              <div className="text-[11px] text-slate-400">Место</div>
              <a
                href={EVENT_DATA.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 text-[13px] font-semibold text-[#0F172A] hover:text-[#2563EB] mt-0.5 transition-colors"
              >
                <span>{EVENT_DATA.venue}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 shrink-0" strokeWidth={1.75} />
              </a>
            </div>

            <div className="text-right">
              <div className="text-[11px] text-slate-400">Статус</div>
              <div
                className={`text-[13px] font-semibold mt-0.5 ${
                  confirmed ? 'text-emerald-700' : 'text-[#2563EB]'
                }`}
              >
                {getStatusLabel(confirmed)}
              </div>
            </div>
          </div>

          {/* Semicircular side notches matching #1C2333 outer holder */}
          <div className="relative flex items-center my-0.5" aria-hidden="true">
            <div className="w-4 h-7 bg-[#1C2333] rounded-r-full -ml-1.5 shrink-0" />
            <div className="flex-1 border-t border-dashed border-slate-200 mx-2" />
            <div className="w-4 h-7 bg-[#1C2333] rounded-l-full -mr-1.5 shrink-0" />
          </div>

          {/* Barcode footer */}
          <div className="px-5 pt-3 pb-5 flex flex-col items-center justify-center">
            <BarcodeSVG
              value={EVENT_DATA.receiptNumber}
              color="#0F172A"
              height={58}
              showLabel
              labelClassName="text-[10px] tracking-[0.26em] font-mono text-slate-500 mt-1.5 text-center w-full"
            />
          </div>
        </div>
      </div>

      {/* Bottom actions: Calendar + Maps */}
      <div className="mt-5 flex flex-col gap-2.5">
        <button
          type="button"
          onClick={handleCalendarClick}
          className="w-full h-12 rounded-full bg-[#2563EB] hover:bg-[#3B82F6] active:scale-[0.98] text-white text-[15px] font-semibold inline-flex items-center justify-center gap-2 shadow-[0_8px_24px_rgba(37,99,235,0.28)] transition-[background-color,transform] duration-150 cursor-pointer"
        >
          {calendarSaved ? (
            <>
              <CalendarCheck className="w-4 h-4" strokeWidth={2} />
              <span>Добавлено в календарь</span>
            </>
          ) : (
            <>
              <CalendarPlus className="w-4 h-4" strokeWidth={2} />
              <span>Добавить в календарь</span>
            </>
          )}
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
    </article>
  )
}
