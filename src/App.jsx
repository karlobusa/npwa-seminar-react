import { useEffect, useState } from 'react'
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
  const [vrsta, setVrsta] = useState('bijelo')
  const [sorta, setSorta] = useState('')
  const [vrste, setVrste] = useState([])
  const [sorte, setSorte] = useState([])
  const [ucitavaSorte, setUcitavaSorte] = useState(true)
  const [greskaVrsta, setGreskaVrsta] = useState('')
  const [greskaSorti, setGreskaSorti] = useState('')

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

  function promijeniVrstu(event) {
    setVrsta(event.target.value)
    setSorta('')
    setSorte([])
    setGreskaSorti('')
    setUcitavaSorte(true)
  }

  return (
    <main>
      <h1>Katalog dalmatinskih vina</h1>

      <div>
        <label htmlFor="vrsta-vina">Vrsta vina</label>{' '}
        <select
          id="vrsta-vina"
          name="vrsta"
          value={vrste.length ? vrsta : ''}
          onChange={promijeniVrstu}
          disabled={!vrste.length}
        >
          {!vrste.length && (
            <option value="">{greskaVrsta ? 'Vrste nisu dostupne' : 'Učitavanje vrsta…'}</option>
          )}
          {vrste.map(({ id, naziv }) => (
            <option key={id} value={id}>{naziv}</option>
          ))}
        </select>
        {greskaVrsta && <p role="alert">{greskaVrsta}</p>}
      </div>

      <div>
        <label htmlFor="sorta-vina">Sorta</label>{' '}
        <select
          id="sorta-vina"
          name="sorta"
          value={sorta}
          onChange={(event) => setSorta(event.target.value)}
          disabled={!vrste.length || ucitavaSorte || !!greskaSorti}
        >
          <option value="">{ucitavaSorte ? 'Učitavanje sorti…' : 'Odaberi sortu'}</option>
          {sorte.map(({ id, naziv }) => (
            <option key={id} value={id}>{naziv}</option>
          ))}
        </select>
        {greskaSorti && !greskaVrsta && <p role="alert">{greskaSorti}</p>}
      </div>
    </main>
  )
}

export default App
