export function getStorageItem<T>(key: string): T | null {
  try {
    const item = localStorage.getItem(key)
    return item ? (JSON.parse(item) as T) : null
  } catch {
    return null
  }
}

export function setStorageItem<T>(key: string, value: T): void {
  localStorage.setItem(key, JSON.stringify(value))
}

export function removeStorageItem(key: string): void {
  localStorage.removeItem(key)
}

export function getStorageString(key: string): string | null {
  return localStorage.getItem(key)
}

export function setStorageString(key: string, value: string): void {
  localStorage.setItem(key, value)
}
