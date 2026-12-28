// Whether Urban Dictionary words and definitions are on. Unlike the other versions, this
// one starts ON: with nothing stored the answer is yes. Switching it off is remembered
// explicitly ('0'), so it stays off after a reload; switching it back on stores '1'.

const KEY = 'hangman-urban-dictionary'

export function loadUrbanOptIn(): boolean {
  try {
    return localStorage.getItem(KEY) !== '0'
  } catch {
    return true // storage blocked: use the default
  }
}

export function saveUrbanOptIn(on: boolean): void {
  try {
    localStorage.setItem(KEY, on ? '1' : '0')
  } catch {
    // storage blocked; the choice just won't be remembered
  }
}
