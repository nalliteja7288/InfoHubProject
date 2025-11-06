import React, { useState } from 'react'
import WeatherModule from './components/WeatherModule'
import CurrencyConverter from './components/CurrencyConverter'
import QuoteGenerator from './components/QuoteGenerator'
import './App.css'

function App() {
  const [activeTab, setActiveTab] = useState('Weather')

  return (
    <div style={{ fontFamily: 'system-ui, Arial', maxWidth: 900, margin: '24px auto', padding: 20 }}>
      <h1>InfoHub</h1>
      <p style={{ color: '#444' }}>Weather · Currency · Quotes — single-page app</p>

      <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
        <button onClick={() => setActiveTab('Weather')} aria-pressed={activeTab === 'Weather'}>Weather</button>
        <button onClick={() => setActiveTab('Currency')} aria-pressed={activeTab === 'Currency'}>Currency</button>
        <button onClick={() => setActiveTab('Quotes')} aria-pressed={activeTab === 'Quotes'}>Quotes</button>
      </div>

      <div style={{ marginTop: 20 }}>
        {activeTab === 'Weather' && <WeatherModule />}
        {activeTab === 'Currency' && <CurrencyConverter />}
        {activeTab === 'Quotes' && <QuoteGenerator />}
      </div>
    </div>
  )
}

export default App
