import React, { useState } from 'react'
import { convertCurrency } from '../services/api'

function CurrencyConverter() {
  const [from, setFrom] = useState('INR')
  const [to, setTo] = useState('USD')
  const [amount, setAmount] = useState(100)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [result, setResult] = useState(null)

  async function doConvert() {
    setError(null); setLoading(true)
    try {
      const d = await convertCurrency(from, to, amount)
      setResult(d.result)
    } catch (e) {
      setError(e.message)
      setResult(null)
    } finally { setLoading(false) }
  }

  return (
    <div>
      <h2>Currency Converter</h2>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        <input value={amount} onChange={(e) => setAmount(e.target.value)} style={{ width: 120 }} />
        <select value={from} onChange={(e) => setFrom(e.target.value)}>
          <option>INR</option>
          <option>USD</option>
          <option>EUR</option>
        </select>
        <span>→</span>
        <select value={to} onChange={(e) => setTo(e.target.value)}>
          <option>USD</option>
          <option>EUR</option>
          <option>INR</option>
        </select>
        <button onClick={doConvert}>Convert</button>
      </div>

      {loading && <p>Converting...</p>}
      {error && <p style={{ color: 'crimson' }}>Error: {error}</p>}
      {result !== null && <p>Result: {result}</p>}
    </div>
  )
}

export default CurrencyConverter