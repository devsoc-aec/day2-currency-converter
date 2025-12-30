import { useState, useEffect } from 'react'

function App() {
  const [amount, setAmount] = useState('')
  const [fromCurrency, setFromCurrency] = useState('USD')
  const [toCurrency, setToCurrency] = useState('EUR')
  const [result, setResult] = useState('')
  const [rates, setRates] = useState({})
  const [history, setHistory] = useState([])

  useEffect(() => {
    fetchRates()
    fetchHistory()
  }, [])

  const fetchRates = async () => {
    try {
      const response = await fetch('/api/rates').then(res => res.json())
      setRates(response.data)
    } catch (error) {
      console.error('Error:', error)
    }
  }

  const fetchHistory = async () => {
    try {
      const response = await fetch('/api/history').then(res => res.json())
      setHistory(response.data)
    } catch (error) {
      console.error('Error:', error)
    }
  }

  const convert = async () => {
    if (!amount) return
    const amt = parseFloat(amount)
    const fromRate = rates[fromCurrency] || 1
    const toRate = rates[toCurrency] || 1
    const converted = (amt / fromRate) * toRate
    setResult(converted.toFixed(2))

    try {
      await axios.post('/api/history', {
        from: amount,
        fromCurrency,
        to: converted.toFixed(2),
        toCurrency
      })
      fetchHistory()
    } catch (error) {
      console.error('Error:', error)
    }
  }

  const currencies = Object.keys(rates)

  return (
    <div className="container">
      <h1 style={{ textAlign: 'center', margin: '20px 0' }}>💱 Currency Converter</h1>

      <div className="card">
        <h2>Convert Currency</h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: '15px', alignItems: 'end' }}>
          <div>
            <label>From</label>
            <input
              type="number"
              placeholder="Amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
            <select value={fromCurrency} onChange={(e) => setFromCurrency(e.target.value)}>
              {currencies.map(curr => (
                <option key={curr} value={curr}>{curr}</option>
              ))}
            </select>
          </div>

          <button onClick={convert} style={{ marginBottom: '10px' }}>→</button>

          <div>
            <label>To</label>
            <input
              type="text"
              value={result}
              readOnly
              placeholder="Result"
              style={{ background: '#f8f9fa' }}
            />
            <select value={toCurrency} onChange={(e) => setToCurrency(e.target.value)}>
              {currencies.map(curr => (
                <option key={curr} value={curr}>{curr}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="card">
        <h3>Exchange Rates (Base: USD)</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '10px' }}>
          {Object.entries(rates).map(([curr, rate]) => (
            <div key={curr} style={{ padding: '10px', background: '#f8f9fa', borderRadius: '4px', textAlign: 'center' }}>
              <div style={{ fontWeight: 'bold', fontSize: '18px' }}>{curr}</div>
              <div style={{ color: '#666' }}>{rate}</div>
            </div>
          ))}
        </div>
      </div>

      {history.length > 0 && (
        <div className="card">
          <h3>Recent Conversions</h3>
          {history.slice(-5).reverse().map(h => (
            <div key={h.id} style={{ padding: '10px', background: '#f8f9fa', borderRadius: '4px', marginBottom: '10px' }}>
              {h.from} {h.fromCurrency} = {h.to} {h.toCurrency}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default App
