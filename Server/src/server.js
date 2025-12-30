import express from 'express'
import cors from 'cors'

const app = express()
const PORT = 5000

// Middleware
app.use(cors())
app.use(express.json())

// In-memory storage
let conversionHistory = []
const exchangeRates = { USD: 1, EUR: 0.85, GBP: 0.73, JPY: 110, INR: 74 }

// Routes
app.get('/api/data', (req, res) => {
  res.json([])
})

app.get('/api/rates', (req, res) => {
  res.json(exchangeRates)
})

app.get('/api/history', (req, res) => {
  res.json(conversionHistory)
})

app.post('/api/history', (req, res) => {
  const entry = { id: Date.now(), ...req.body, timestamp: new Date().toISOString() }
  conversionHistory.push(entry)
  res.json(entry)
})

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})
