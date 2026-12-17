const express = require('express')
const cors = require('cors')
const vina = require('./vina.json')

const app = express()
app.use(cors())

function opcije(popis, polje) {
  const izbor = []
  for (const vino of popis) {
    const id = vino[polje]
    if (!izbor.some((opcija) => opcija.id === id)) {
      izbor.push({ id, naziv: vino[polje + 'Naziv'] })
    }
  }
  return izbor
}

app.get('/vrste', (req, res) => {
  res.json(opcije(vina, 'vrsta'))
})

app.get('/vrste/:vrsta/sorte', (req, res) => {
  const odabranaVina = vina.filter((vino) => vino.vrsta === req.params.vrsta)
  res.json(opcije(odabranaVina, 'sorta'))
})

app.get('/vina', (req, res) => {
  res.json(vina)
})

app.listen(3001, '127.0.0.1', () => {
  console.log('API za vina radi na http://127.0.0.1:3001')
})
