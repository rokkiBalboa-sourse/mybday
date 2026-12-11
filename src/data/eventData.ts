export interface EventData {
  headline: string
  aboutText: string
  venue: string
  address: string
  date: string
  dateWords: string
  time: string
  ticketId: string
  receiptNumber: string
  mapUrl: string
  wishlistUrl: string
  wishlistNote: string
  photoUrl: string
}

export const EVENT_DATA: EventData = {
  headline: 'А у меня скоро ДР, го?',
  aboutText:
    'Привет здоровяк! Приглашаю тебя на свой день рождения. Ничего серьезного, просто дружеская посиделка',
  venue: 'Кальян-бар «Мята»',
  address: 'г. Новосибирск, ул. Ленина, д. 1',
  date: '20.12.2026',
  dateWords: '20 декабря',
  time: '18:00',
  ticketId: '#BDAY-201226',
  receiptNumber: '0120122026',
  mapUrl: 'https://go.2gis.com/q66I2',
  wishlistUrl: 'https://followish.io/mywishlist/vaijbv3kai1qun',
  wishlistNote:
    'Можно ему не следовать, я буду рад даже, если придёте без подарка',
  photoUrl: '/images/egor-photo.jpg',
}

export interface MenuPage {
  id: number
  label: string
  src: string
}

export const MENU_PAGES: MenuPage[] = [
  { id: 1, label: 'Коктейли', src: '/images/menu/1-bar.jpg' },
  { id: 2, label: 'Вина', src: '/images/menu/2-wine.jpg' },
  { id: 3, label: 'Чай и пиво', src: '/images/menu/3-drinks.jpg' },
  { id: 4, label: 'Закуски и роллы', src: '/images/menu/4-snacks.jpg' },
  { id: 5, label: 'Горячее и пицца', src: '/images/menu/5-hot.jpg' },
]

export function getStatusLabel(confirmed: boolean): string {
  return confirmed ? 'Ты в списке' : 'Жду тебя'
}

export function downloadCalendarEvent(): void {
  // 20.12.2026 18:00 - 23:30 Asia/Novosibirsk (UTC+7) => 11:00Z - 16:30Z
  const icsLines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//MyBday//Invitation//RU',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    'UID:bday-201226-egor@invitation.local',
    'DTSTAMP:20261211T000000Z',
    'DTSTART:20261220T110000Z',
    'DTEND:20261220T163000Z',
    `SUMMARY:${EVENT_DATA.headline}`,
    `LOCATION:${EVENT_DATA.venue}, ${EVENT_DATA.address}`,
    `DESCRIPTION:${EVENT_DATA.aboutText}\\n2ГИС: ${EVENT_DATA.mapUrl}\\nВиш-лист: ${EVENT_DATA.wishlistUrl}`,
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n')

  const blob = new Blob([icsLines], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = 'bday-20-december-2026.ics'
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
