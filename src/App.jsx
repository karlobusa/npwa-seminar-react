import { useEffect, useState } from 'react'
import { useDropdown } from './useDropdown.jsx'
import './App.css'

const api = 'http://127.0.0.1:3001'

async function dohvatiOpcije(putanja, signal) {
  const odgovor = await fetch(`${api}${putanja}`, { signal })

  if (!odgovor.ok) {
    throw new Error(`HTTP ${odgovor.status}`)
  }

  return odgovor.json()
}

function App() {
  const [vrste, setVrste] = useState([])
  const [sorte, setSorte] = useState([])
  const [ucitavaSorte, setUcitavaSorte] = useState(true)
  const [greskaVrsta, setGreskaVrsta] = useState('')
  const [greskaSorti, setGreskaSorti] = useState('')

  const { dropdown: odabirSorte, setValue: setSorta } = useDropdown({
    id: 'sorta-vina',
    name: 'sorta',
    label: 'Sorta',
    options: sorte,
    placeholder: ucitavaSorte ? 'Učitavanje sorti…' : 'Odaberi sortu',
    disabled: !vrste.length || ucitavaSorte || !!greskaSorti,
  })

  function ponistiSortu() {
    setSorta('')
    setSorte([])
    setGreskaSorti('')
    setUcitavaSorte(true)
  }

  const { dropdown: odabirVrste, value: vrsta } = useDropdown({
    id: 'vrsta-vina',
    name: 'vrsta',
    label: 'Vrsta vina',
    options: vrste,
    initialValue: 'bijelo',
    placeholder: vrste.length ? undefined : greskaVrsta ? 'Vrste nisu dostupne' : 'Učitavanje vrsta…',
    disabled: !vrste.length,
    onValueChange: ponistiSortu,
  })

  useEffect(() => {
    const zahtjev = new AbortController()

    dohvatiOpcije('/vrste', zahtjev.signal)
      .then((opcije) => {
        if (!zahtjev.signal.aborted) setVrste(opcije)
      })
      .catch(() => {
        if (!zahtjev.signal.aborted) {
          setGreskaVrsta('Vrste vina nisu učitane. Provjeri je li Mockoon pokrenut.')
        }
      })

    return () => zahtjev.abort()
  }, [])

  useEffect(() => {
    const zahtjev = new AbortController()

    dohvatiOpcije(`/vrste/${vrsta}/sorte`, zahtjev.signal)
      .then((opcije) => {
        if (!zahtjev.signal.aborted) setSorte(opcije)
      })
      .catch(() => {
        if (!zahtjev.signal.aborted) {
          setGreskaSorti('Sorte za odabranu vrstu vina nisu učitane.')
        }
      })
      .finally(() => {
        if (!zahtjev.signal.aborted) setUcitavaSorte(false)
      })

    return () => zahtjev.abort()
  }, [vrsta])

  return (
    <main>
      <h1>Katalog dalmatinskih vina</h1>

      <div>
        {odabirVrste}
        {greskaVrsta && <p role="alert">{greskaVrsta}</p>}
      </div>

      <div>
        {odabirSorte}
        {greskaSorti && !greskaVrsta && <p role="alert">{greskaSorti}</p>}
      </div>
    </main>
  )
}

export default App
