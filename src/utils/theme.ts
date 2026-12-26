export type Theme = 'light' | 'dark'

const STORAGE_KEY = 'gamehub-theme'

export function getSavedTheme(): Theme {
  try {
    const savedTheme = localStorage.getItem(STORAGE_KEY)
    return savedTheme === 'dark' ? 'dark' : 'light'
  } catch {
    // Si localStorage no está disponible, el tema por defecto es el claro
    return 'light'
  }
}

export function saveTheme(theme: Theme) {
  try {
    localStorage.setItem(STORAGE_KEY, theme)
  } catch {
    // Si falla el guardado, la elección solo dura esta sesión
  }
}

export function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme
}
