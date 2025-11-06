const API_ROOT = import.meta.env.VITE_API_ROOT || '' 

async function fetchJSON(path) {
  const res = await fetch(API_ROOT + path)
  if (!res.ok) throw new Error('Network response not ok')
  const j = await res.json()
  if (!j.ok) throw new Error(j.error || 'API returned error')
  return j.data
}

export function getWeather(city) {
  return fetchJSON(`/api/weather?city=${encodeURIComponent(city)}`)
}
export function convertCurrency(from, to, amount) {
  return fetchJSON(`/api/currency?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}&amount=${encodeURIComponent(amount)}`)
}
export function getQuote() {
  return fetchJSON('/api/quote')
}