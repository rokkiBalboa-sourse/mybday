const SOUND_URL = '/sounds/apple-pay.mp3'

let preloadedAudio: HTMLAudioElement | null = null

function getAudioElement(): HTMLAudioElement | null {
  if (typeof window === 'undefined') return null
  if (!preloadedAudio) {
    preloadedAudio = new Audio(SOUND_URL)
    preloadedAudio.preload = 'auto'
    preloadedAudio.load()
  }
  return preloadedAudio
}

// Preload immediately in the browser so first tap plays with zero delay
if (typeof window !== 'undefined') {
  getAudioElement()
}

/**
 * Plays the user-supplied Apple Pay confirmation sound immediately on button press.
 */
export function playApplePaySound(): void {
  try {
    const audio = getAudioElement()
    if (!audio) return
    audio.currentTime = 0
    void audio.play().catch(() => {
      // Fallback: fresh Audio instance if browser paused the shared element
      const fallback = new Audio(SOUND_URL)
      void fallback.play().catch(() => {})
    })
  } catch {
    // Gracefully ignore if browser blocks media playback
  }
}
