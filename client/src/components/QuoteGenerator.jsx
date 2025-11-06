import React, { useState } from 'react'
import { getQuote } from '../services/api'

function QuoteGenerator() {
  const [loading, setLoading] = useState(false)
  const [quote, setQuote] = useState('Click generate to get a motivational quote')
  const [error, setError] = useState(null)

  async function fetchQuote() {
    setLoading(true); setError(null)
    try {
      const d = await getQuote()
      setQuote(d.quote)
    } catch (e) {
      setError(e.message)
    } finally { setLoading(false) }
  }

  return (
    <div>
      <h2>Motivational Quotes</h2>
      <div style={{ marginBottom: 12 }}>
        <button onClick={fetchQuote}>Generate</button>
      </div>
      {loading && <p>Fetching quote...</p>}
      {error && <p style={{ color: 'crimson' }}>Error: {error}</p>}
      <blockquote style={{ fontStyle: 'italic', borderLeft: '3px solid #ddd', paddingLeft: 12 }}>{quote}</blockquote>
    </div>
  )
}

export default QuoteGenerator