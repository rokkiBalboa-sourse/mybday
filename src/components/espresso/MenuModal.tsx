import React, { useEffect, useMemo, useRef, useState } from 'react'
import {
  BookOpen,
  Check,
  ChevronDown,
  Copy,
  Flame,
  LayoutGrid,
  List,
  ListCollapse,
  Search,
  Sparkles,
  X,
} from 'lucide-react'
import {
  MENU_CATEGORIES,
  type MenuItem,
  type MenuSection,
} from '../../data/menuData'

type MenuVariant = 'list' | 'cards' | 'accordion' | 'editorial'

const MENU_VARIANTS: {
  id: MenuVariant
  label: string
  hint: string
  icon: React.FC<{ className?: string; strokeWidth?: number }>
}[] = [
  { id: 'list', label: 'Список', hint: 'Компактные строки с составом', icon: List },
  { id: 'cards', label: 'Карточки', hint: 'Сетка 2 колонки', icon: LayoutGrid },
  { id: 'accordion', label: 'Аккордеон', hint: 'Сворачиваемые разделы', icon: ListCollapse },
  { id: 'editorial', label: 'Карта', hint: 'Ресторанная барная карта', icon: BookOpen },
]

interface MenuModalProps {
  open: boolean
  onClose: () => void
}

export const MenuModal: React.FC<MenuModalProps> = ({ open, onClose }) => {
  const [variant, setVariant] = useState<MenuVariant>('cards')
  const [activeCategoryId, setActiveCategoryId] = useState<string>(
    MENU_CATEGORIES[0].id,
  )
  const [query, setQuery] = useState<string>('')
  const [selectedItems, setSelectedItems] = useState<string[]>([])
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({})
  const [copied, setCopied] = useState<boolean>(false)

  const scrollRef = useRef<HTMLDivElement | null>(null)
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({})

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
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  useEffect(() => {
    if (!open) return
    tabRefs.current[activeCategoryId]?.scrollIntoView({
      behavior: 'smooth',
      inline: 'center',
      block: 'nearest',
    })
    scrollRef.current?.scrollTo({ top: 0 })

    // Open first subsection by default in Accordion mode when switching category
    const cat = MENU_CATEGORIES.find((c) => c.id === activeCategoryId)
    if (cat?.sections[0]) {
      setOpenSections({ [cat.sections[0].title]: true })
    }
  }, [activeCategoryId, open])

  const normalizedQuery = query.trim().toLowerCase()

  const displayedSections: MenuSection[] = useMemo(() => {
    if (!normalizedQuery) {
      const cat =
        MENU_CATEGORIES.find((c) => c.id === activeCategoryId) ??
        MENU_CATEGORIES[0]
      return cat.sections
    }

    return MENU_CATEGORIES.flatMap((cat) =>
      cat.sections
        .map((section) => ({
          ...section,
          items: section.items.filter(
            (item) =>
              item.name.toLowerCase().includes(normalizedQuery) ||
              (item.description?.toLowerCase().includes(normalizedQuery) ?? false),
          ),
        }))
        .filter((section) => section.items.length > 0),
    )
  }, [activeCategoryId, normalizedQuery])

  if (!open) return null

  const toggleItem = (itemName: string) => {
    setSelectedItems((prev) =>
      prev.includes(itemName)
        ? prev.filter((name) => name !== itemName)
        : [...prev, itemName],
    )
  }

  const toggleSection = (title: string) => {
    setOpenSections((prev) => ({ ...prev, [title]: !prev[title] }))
  }

  const handleCopySelection = async () => {
    if (selectedItems.length === 0) return
    const text = `Мой выбор из меню «Мяты»:\n${selectedItems
      .map((item) => `• ${item}`)
      .join('\n')}`
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text)
      }
    } catch {
      // Ignore clipboard errors gracefully
    }
    setCopied(true)
    window.setTimeout(() => setCopied(false), 2200)
  }

  const renderBadge = (badge: MenuItem['badge']) => {
    if (!badge) return null
    if (badge === 'Острое') {
      return (
        <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-rose-500/15 text-rose-300 text-[10px] font-medium shrink-0">
          <Flame className="w-2.5 h-2.5" strokeWidth={2} />
          Острое
        </span>
      )
    }
    if (badge === 'Фирменный') {
      return (
        <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-300 text-[10px] font-medium shrink-0">
          <Sparkles className="w-2.5 h-2.5" strokeWidth={2} />
          Мята
        </span>
      )
    }
    return (
      <span className="inline-flex items-center px-1.5 py-0.5 rounded bg-blue-500/18 text-blue-300 text-[10px] font-medium shrink-0">
        Хит
      </span>
    )
  }

  const renderListVariant = () => (
    <div className="space-y-6">
      {displayedSections.map((section) => (
        <section key={section.title}>
          <div className="flex items-baseline justify-between gap-2 mb-2.5 px-0.5">
            <h3 className="text-sm font-semibold text-white">{section.title}</h3>
            {section.subtitle && (
              <span className="text-xs text-slate-400">{section.subtitle}</span>
            )}
          </div>

          <div className="rounded-2xl bg-[#111622] border border-white/[0.07] divide-y divide-white/[0.06] overflow-hidden">
            {section.items.map((item) => {
              const isPicked = selectedItems.includes(item.name)
              return (
                <button
                  key={`${section.title}-${item.name}`}
                  type="button"
                  onClick={() => toggleItem(item.name)}
                  className={`w-full px-3.5 py-3 text-left flex items-start justify-between gap-3 transition-colors cursor-pointer ${
                    isPicked ? 'bg-blue-500/[0.11]' : 'hover:bg-white/[0.03]'
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center flex-wrap gap-1.5">
                      <span className="text-[13.5px] font-medium text-slate-100 leading-snug">
                        {item.name}
                      </span>
                      {renderBadge(item.badge)}
                    </div>
                    {item.description && (
                      <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                        {item.description}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-2.5 shrink-0 pt-0.5">
                    {item.meta && (
                      <span className="text-[11px] font-mono tabular-nums text-slate-400">
                        {item.meta}
                      </span>
                    )}
                    <span
                      className={`w-5 h-5 rounded-full flex items-center justify-center border transition-colors ${
                        isPicked
                          ? 'bg-[#2563EB] border-[#2563EB] text-white'
                          : 'border-white/20 text-transparent'
                      }`}
                    >
                      <Check className="w-3 h-3" strokeWidth={2.5} />
                    </span>
                  </div>
                </button>
              )
            })}
          </div>
        </section>
      ))}
    </div>
  )

  const renderCardsVariant = () => (
    <div className="space-y-6">
      {displayedSections.map((section) => (
        <section key={section.title}>
          <div className="flex items-baseline justify-between gap-2 mb-3 px-0.5">
            <h3 className="text-sm font-semibold text-white">{section.title}</h3>
            {section.subtitle && (
              <span className="text-xs text-slate-400">{section.subtitle}</span>
            )}
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {section.items.map((item) => {
              const isPicked = selectedItems.includes(item.name)
              return (
                <button
                  key={`${section.title}-${item.name}`}
                  type="button"
                  onClick={() => toggleItem(item.name)}
                  className={`rounded-2xl p-3.5 text-left flex flex-col justify-between gap-2.5 border transition-colors cursor-pointer ${
                    isPicked
                      ? 'bg-[#172540] border-blue-400/60'
                      : 'bg-[#111622] border-white/[0.08] hover:border-white/[0.16]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-1.5 mb-2">
                      {item.meta ? (
                        <span className="text-[10.5px] font-mono tabular-nums text-slate-400 px-2 py-0.5 rounded-md bg-white/[0.05]">
                          {item.meta}
                        </span>
                      ) : (
                        <span />
                      )}
                      <span
                        className={`w-5 h-5 rounded-full flex items-center justify-center border shrink-0 transition-colors ${
                          isPicked
                            ? 'bg-[#2563EB] border-[#2563EB] text-white'
                            : 'border-white/20 text-transparent'
                        }`}
                      >
                        <Check className="w-3 h-3" strokeWidth={2.5} />
                      </span>
                    </div>

                    <div className="text-[13px] font-semibold text-white leading-snug">
                      {item.name}
                    </div>

                    {item.description && (
                      <p className="mt-1.5 text-[11.5px] text-slate-400 leading-relaxed line-clamp-3">
                        {item.description}
                      </p>
                    )}
                  </div>

                  {item.badge && <div className="pt-0.5">{renderBadge(item.badge)}</div>}
                </button>
              )
            })}
          </div>
        </section>
      ))}
    </div>
  )

  const renderAccordionVariant = () => (
    <div className="space-y-2.5">
      {displayedSections.map((section) => {
        const isOpen = normalizedQuery ? true : Boolean(openSections[section.title])
        const pickedCount = section.items.filter((i) =>
          selectedItems.includes(i.name),
        ).length

        return (
          <section
            key={section.title}
            className="rounded-2xl bg-[#111622] border border-white/[0.08] overflow-hidden"
          >
            <button
              type="button"
              onClick={() => toggleSection(section.title)}
              aria-expanded={isOpen}
              className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-white/[0.03] transition-colors cursor-pointer"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-white truncate">
                    {section.title}
                  </span>
                  <span className="text-[11px] font-mono tabular-nums text-slate-400">
                    {section.items.length}
                  </span>
                  {pickedCount > 0 && (
                    <span className="px-1.5 py-0.5 rounded-full bg-[#2563EB] text-[10px] font-mono font-semibold text-white tabular-nums">
                      +{pickedCount}
                    </span>
                  )}
                </div>
                {section.subtitle && (
                  <div className="text-xs text-slate-400 mt-0.5">
                    {section.subtitle}
                  </div>
                )}
              </div>

              <ChevronDown
                className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${
                  isOpen ? 'rotate-180 text-white' : ''
                }`}
                strokeWidth={1.75}
              />
            </button>

            {isOpen && (
              <div className="border-t border-white/[0.07] divide-y divide-white/[0.05]">
                {section.items.map((item) => {
                  const isPicked = selectedItems.includes(item.name)
                  return (
                    <button
                      key={`${section.title}-${item.name}`}
                      type="button"
                      onClick={() => toggleItem(item.name)}
                      className={`w-full px-4 py-3 text-left flex items-start justify-between gap-3 transition-colors cursor-pointer ${
                        isPicked ? 'bg-blue-500/[0.11]' : 'hover:bg-white/[0.02]'
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center flex-wrap gap-1.5">
                          <span className="text-[13px] font-medium text-slate-100 leading-snug">
                            {item.name}
                          </span>
                          {renderBadge(item.badge)}
                        </div>
                        {item.description && (
                          <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                            {item.description}
                          </p>
                        )}
                      </div>

                      <div className="flex items-center gap-2 shrink-0 pt-0.5">
                        {item.meta && (
                          <span className="text-[11px] font-mono tabular-nums text-slate-400">
                            {item.meta}
                          </span>
                        )}
                        <span
                          className={`w-5 h-5 rounded-md flex items-center justify-center border transition-colors ${
                            isPicked
                              ? 'bg-[#2563EB] border-[#2563EB] text-white'
                              : 'border-white/20 text-transparent'
                          }`}
                        >
                          <Check className="w-3 h-3" strokeWidth={2.5} />
                        </span>
                      </div>
                    </button>
                  )
                })}
              </div>
            )}
          </section>
        )
      })}
    </div>
  )

  const renderEditorialVariant = () => (
    <div className="rounded-[24px] bg-[#0D111A] border border-white/[0.09] px-5 py-6 space-y-8">
      {displayedSections.map((section) => (
        <section key={section.title}>
          <div className="pb-2.5 border-b border-white/[0.10] mb-4 flex items-baseline justify-between gap-2">
            <h3 className="font-serif text-[20px] font-medium text-white leading-tight">
              {section.title}
            </h3>
            {section.subtitle && (
              <span className="text-[11px] text-slate-400">{section.subtitle}</span>
            )}
          </div>

          <div className="space-y-4">
            {section.items.map((item) => {
              const isPicked = selectedItems.includes(item.name)
              return (
                <button
                  key={`${section.title}-${item.name}`}
                  type="button"
                  onClick={() => toggleItem(item.name)}
                  className={`w-full text-left group rounded-xl px-2.5 py-2 -mx-2.5 transition-colors cursor-pointer ${
                    isPicked ? 'bg-blue-500/[0.12]' : 'hover:bg-white/[0.03]'
                  }`}
                >
                  <div className="flex items-baseline gap-2">
                    <span
                      className={`text-[14px] font-medium leading-snug ${
                        isPicked ? 'text-blue-200' : 'text-slate-100'
                      }`}
                    >
                      {item.name}
                    </span>

                    {item.badge && renderBadge(item.badge)}

                    {/* Classic printed-menu dotted leader */}
                    <span
                      aria-hidden="true"
                      className="flex-1 border-b border-dotted border-white/15 translate-y-[-3px] min-w-[16px]"
                    />

                    {item.meta && (
                      <span className="text-[11px] font-mono tabular-nums text-slate-400 shrink-0">
                        {item.meta}
                      </span>
                    )}

                    <span
                      className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 self-center transition-colors ${
                        isPicked
                          ? 'bg-[#2563EB] text-white'
                          : 'border border-white/20 text-transparent'
                      }`}
                    >
                      <Check className="w-2.5 h-2.5" strokeWidth={2.5} />
                    </span>
                  </div>

                  {item.description && (
                    <p className="mt-1 text-xs text-slate-400 leading-relaxed pr-6">
                      {item.description}
                    </p>
                  )}
                </button>
              )
            })}
          </div>
        </section>
      ))}
    </div>
  )

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Меню кальян-бара Мята"
      className="fixed inset-0 z-50 bg-[#080A0F]/96 backdrop-blur-md flex flex-col animate-modal-in"
    >
      {/* Top sticky header + layout variant switcher + search + category tabs */}
      <div className="shrink-0 w-full max-w-[460px] mx-auto px-4 pt-3.5 pb-3 border-b border-white/[0.07]">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-semibold text-white leading-tight">
              Меню «Мята»
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              {MENU_VARIANTS.find((v) => v.id === variant)?.hint}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть меню"
            className="w-9 h-9 rounded-full bg-white/[0.08] hover:bg-white/[0.16] text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" strokeWidth={1.85} />
          </button>
        </div>

        {/* 4 Menu Layout Variants Switcher */}
        <div
          role="group"
          aria-label="Варианты оформления меню"
          className="mt-3 p-1 rounded-xl bg-[#101520] border border-white/[0.08] grid grid-cols-4 gap-1"
        >
          {MENU_VARIANTS.map((item) => {
            const Icon = item.icon
            const active = variant === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setVariant(item.id)}
                className={`h-8 px-1.5 rounded-lg text-[11px] font-medium inline-flex items-center justify-center gap-1 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#2563EB] text-white shadow-xs'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} />
                <span className="truncate">{item.label}</span>
              </button>
            )
          })}
        </div>

        {/* Search input */}
        <div className="mt-2.5 relative">
          <Search
            className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            strokeWidth={1.75}
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Поиск по блюдам и напиткам"
            className="w-full h-9 pl-10 pr-9 rounded-xl bg-[#131926] border border-white/[0.09] focus:border-blue-400/60 focus:outline-none text-xs text-white placeholder:text-slate-500 transition-colors"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Очистить поиск"
              className="absolute right-2 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full text-slate-400 hover:text-white flex items-center justify-center cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Category tabs */}
        {!normalizedQuery && (
          <div
            role="tablist"
            aria-label="Разделы меню"
            className="mt-2.5 flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5"
          >
            {MENU_CATEGORIES.map((category) => {
              const active = category.id === activeCategoryId
              return (
                <button
                  key={category.id}
                  ref={(el) => {
                    tabRefs.current[category.id] = el
                  }}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategoryId(category.id)}
                  className={`shrink-0 h-8 px-3.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-white text-[#0F172A]'
                      : 'bg-[#131926] text-slate-300 hover:text-white border border-white/[0.08]'
                  }`}
                >
                  {category.label}
                </button>
              )
            })}
          </div>
        )}
      </div>

      {/* Scrollable active layout view */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto px-4 pt-4 pb-8 w-full max-w-[460px] mx-auto"
      >
        {displayedSections.length === 0 ? (
          <div className="py-16 text-center text-sm text-slate-400">
            По запросу «{query}» ничего не нашлось
          </div>
        ) : (
          <div key={variant} className="animate-modal-in">
            {variant === 'list' && renderListVariant()}
            {variant === 'cards' && renderCardsVariant()}
            {variant === 'accordion' && renderAccordionVariant()}
            {variant === 'editorial' && renderEditorialVariant()}
          </div>
        )}
      </div>

      {/* Sticky bottom pre-selection summary bar */}
      {selectedItems.length > 0 && (
        <div className="shrink-0 w-full max-w-[460px] mx-auto px-4 py-3 border-t border-white/[0.08] bg-[#0B0E16]/95 backdrop-blur-md flex items-center justify-between gap-2.5">
          <div className="min-w-0">
            <div className="text-xs font-semibold text-white">
              Выбрано: {selectedItems.length}
            </div>
            <button
              type="button"
              onClick={() => setSelectedItems([])}
              className="text-[11px] text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
            >
              Очистить
            </button>
          </div>

          <button
            type="button"
            onClick={handleCopySelection}
            className="h-10 px-4 rounded-full bg-[#2563EB] hover:bg-[#3B82F6] active:scale-[0.98] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-[background-color,transform] duration-150 cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5" strokeWidth={2.25} />
                <span>Список скопирован</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" strokeWidth={1.85} />
                <span>Скопировать выбор</span>
              </>
            )}
          </button>
        </div>
      )}
    </div>
  )
}
