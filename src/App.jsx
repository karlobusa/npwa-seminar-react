import { useState } from 'react'
import './App.css'

const sortePoVrsti = {
  bijelo: [
    { id: 'posip', naziv: 'Pošip' },
    { id: 'grk', naziv: 'Grk' },
  ],
  crno: [
    { id: 'plavac-mali', naziv: 'Plavac mali' },
    { id: 'babic', naziv: 'Babić' },
  ],
}

function App() {
  const [vrsta, setVrsta] = useState('bijelo')
  const [sorta, setSorta] = useState('')

  function promijeniVrstu(event) {
    setVrsta(event.target.value)
    setSorta('')
  }

  return (
    <main>
      <h1>Katalog dalmatinskih vina</h1>

      <div>
        <label htmlFor="vrsta-vina">Vrsta vina</label>{' '}
        <select id="vrsta-vina" name="vrsta" value={vrsta} onChange={promijeniVrstu}>
          <option value="bijelo">Bijelo</option>
          <option value="crno">Crno</option>
        </select>
      </div>

      <div>
        <label htmlFor="sorta-vina">Sorta</label>{' '}
        <select
          id="sorta-vina"
          name="sorta"
          value={sorta}
          onChange={(event) => setSorta(event.target.value)}
        >
          <option value="">Odaberi sortu</option>
          {sortePoVrsti[vrsta].map(({ id, naziv }) => (
            <option key={id} value={id}>{naziv}</option>
          ))}
        </select>
      </div>
    </main>
  )
}

export default App
