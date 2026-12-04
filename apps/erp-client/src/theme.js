const KEY = "erp-theme"

export function getTheme() {
  return localStorage.getItem(KEY) === "dark" ? "dark" : "light"
}

export function applyTheme(theme) {
  document.documentElement.dataset.theme = theme
  localStorage.setItem(KEY, theme)
}
