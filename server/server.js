// Server.js
const express = require('express')
const cors = require('cors')
const axios = require('axios')

const app = express()
app.use(cors())
app.use(express.json())

const OPENWEATHER_KEY = process.env.OPENWEATHER_API_KEY || ''

function sendError(res, msg, code=400){ return res.status(code).json({ ok:false, error: msg }) }

const QUOTES = [
  "The only way to do great work is to love what you do. — Steve Jobs",
  "Don't watch the clock; do what it does. Keep going. — Sam Levenson",
  "You are never too old to set another goal or to dream a new dream. — C.S. Lewis",
  "Action is the foundational key to all success. — Pablo Picasso",
  "The future depends on what you do today. — Mahatma Gandhi"
]
app.get('/api/quote', (req,res) => {
  const q = QUOTES[Math.floor(Math.random()*QUOTES.length)]
  res.json({ ok:true, data: { quote: q } })
})

app.get('/api/weather', async (req,res) => {
  const city = (req.query.city || '').trim()
  if (!city) return sendError(res, 'Missing city')
  try {
    if (!OPENWEATHER_KEY) {
      return res.json({ ok:true, data: { city, tempC: 25, description: 'Clear sky (mock)' } })
    }
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${OPENWEATHER_KEY}&units=metric`
    const r = await axios.get(url)
    const j = r.data
    const data = { city: j.name, tempC: j.main.temp, description: j.weather?.[0]?.description }
    res.json({ ok:true, data })
  } catch(err) {
    return sendError(res, 'Failed to fetch weather', 500)
  }
})

app.get('/api/convert', async (req,res) => {
  const from = (req.query.from || 'INR').toUpperCase()
  const to = (req.query.to || 'USD').toUpperCase()
  const amount = Number(req.query.amount || 0)
  if (!amount || isNaN(amount)) return sendError(res, 'Invalid amount')
  try {
    const url = `https://api.exchangerate.host/convert?from=${from}&to=${to}&amount=${amount}`
    const r = await axios.get(url)
    if (!r.data || r.data.success === false) return sendError(res, 'Currency API error', 500)
    return res.json({ ok:true, data: { result: r.data.result, query: r.data.query } })
  } catch(e){
    return sendError(res, 'Failed to convert currency', 500)
  }
})

app.get('/api/health', (req,res) => res.json({ ok:true, now: Date.now() }))

if (require.main === module) {
  const PORT = process.env.PORT || 3001
  app.listen(PORT, ()=> console.log(`API listening on http://localhost:${PORT}`))
} else {
  module.exports = app
}
