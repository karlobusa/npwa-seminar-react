import { useEffect, useState } from 'react'
import { BrowserRouter, Link, Route, Routes, useParams } from 'react-router-dom'
import { Details } from './Details.jsx'
import { Kosarica, KosaricaProvider } from './Kosarica.jsx'
import { Rezultati } from './Rezultati.jsx'
import { useDropdown } from './useDropdown.jsx'
import './App.css'

const api = 'http://127.0.0.1:3001'

async function dohvatiPodatke(putanja, signal) {
  const odgovor = await fetch(`${api}${putanja}`, { signal })

  if (!odgovor.ok) {
    throw new Error(`HTTP ${odgovor.status}`)
  }

  return odgovor.json()
}

function dohvatiVina(signal) {
  return dohvatiPodatke('/vina', signal)
}

function Katalog() {
  const [vrste, setVrste] = useState([])
  const [sorte, setSorte] = useState([])
  const [ucitavaSorte, setUcitavaSorte] = useState(true)
  const [greskaVrsta, setGreskaVrsta] = useState('')
  const [greskaSorti, setGreskaSorti] = useState('')
  const [vina, setVina] = useState(null)
  const [greskaVina, setGreskaVina] = useState('')
  const [filter, setFilter] = useState(null)

  const { dropdown: odabirSorte, value: sorta, setValue: setSorta } = useDropdown({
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

    dohvatiPodatke('/vrste', zahtjev.signal)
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

    dohvatiPodatke(`/vrste/${vrsta}/sorte`, zahtjev.signal)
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

  useEffect(() => {
    const zahtjev = new AbortController()

    dohvatiVina(zahtjev.signal)
      .then((podaci) => {
        if (!zahtjev.signal.aborted) setVina(podaci)
      })
      .catch(() => {
        if (!zahtjev.signal.aborted) setGreskaVina('Popis vina nije učitan.')
      })

    return () => zahtjev.abort()
  }, [])

  function primijeniFilter(event) {
    event.preventDefault()
    setFilter({ vrsta, sorta })
  }

  const rezultati = filter && vina
    ? vina.filter((vino) =>
      vino.vrsta === filter.vrsta && (!filter.sorta || vino.sorta === filter.sorta),
    )
    : null

  return (
    <main>
      <h1>Katalog dalmatinskih vina</h1>
      <p><Link to="/kosarica">Otvori košaricu</Link></p>

      <form onSubmit={primijeniFilter}>
        <div>
          {odabirVrste}
          {greskaVrsta && <p role="alert">{greskaVrsta}</p>}
        </div>
        <div>
          {odabirSorte}
          {greskaSorti && !greskaVrsta && <p role="alert">{greskaSorti}</p>}
        </div>
        <button type="submit" disabled={!vrste.length || ucitavaSorte || !!greskaSorti}>
          Prikaži vina
        </button>
      </form>

      {greskaVina && <p role="alert">{greskaVina}</p>}
      {filter && !vina && !greskaVina && <p role="status">Učitavanje vina…</p>}
      {rezultati && <Rezultati vina={rezultati} />}
    </main>
  )
}

function RutaDetalja() {
  const { id } = useParams()

  return <Details key={id} id={id} dohvatiVina={dohvatiVina} />
}

function App() {
  return (
    <BrowserRouter>
      <KosaricaProvider>
        <Routes>
          <Route path="/" element={<Katalog />} />
          <Route path="/vina/:id" element={<RutaDetalja />} />
          <Route path="/kosarica" element={<Kosarica />} />
        </Routes>
      </KosaricaProvider>
    </BrowserRouter>
  )
}

export default App
