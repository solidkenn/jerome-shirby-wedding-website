/** Fired only when the guest opens the door (keyboard Enter or door Enter button). */
export const WEDDING_MUSIC_START = 'wedding:music-start'
/** Warm the MP3 while the door is visible (no playback). */
export const WEDDING_MUSIC_PRELOAD = 'wedding:music-preload'

export function requestMusicPreload() {
  window.dispatchEvent(new CustomEvent(WEDDING_MUSIC_PRELOAD))
}

export function requestBackgroundMusic() {
  window.dispatchEvent(new CustomEvent(WEDDING_MUSIC_START))
}