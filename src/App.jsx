import { useEffect, useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { RutaDetalja } from './Details.jsx'
import { Kosarica } from './Kosarica.jsx'
import { KosaricaContext } from './kosaricaContext.js'
import { Rezultati } from './Rezultati.jsx'
import { useDropdown } from './useDropdown.jsx'
import './App.css'

const api = 'http://127.0.0.1:3001'

function Katalog() {
  const [vrste, setVrste] = useState([])
  const [sorte, setSorte] = useState([])
  const [rezultati, setRezultati] = useState([])
  const [odabirSorte, sorta, setSorta] = useDropdown(
    'Sorta', [{ id: '', naziv: 'Sve sorte' }, ...sorte], '',
  )

  function ponistiSortu() {
    setSorta('')
    setSorte([])
  }

  const [odabirVrste, vrsta] = useDropdown('Vrsta vina', vrste, 'bijelo', ponistiSortu)

  useEffect(() => {
    fetch(`${api}/vrste`)
      .then((odgovor) => odgovor.json())
      .then(setVrste)
      .catch(console.error)
  }, [])

  useEffect(() => {
    let odabirVrijedi = true

    fetch(`${api}/vrste/${vrsta}/sorte`)
      .then((odgovor) => odgovor.json())
      .then((opcije) => {
        if (odabirVrijedi) setSorte(opcije)
      })
      .catch(console.error)

    return () => {
      odabirVrijedi = false
    }
  }, [vrsta])

  function primijeniFilter(event) {
    event.preventDefault()

    fetch(`${api}/vina`)
      .then((odgovor) => odgovor.json())
      .then((vina) => {
        setRezultati(vina.filter((vino) =>
          vino.vrsta === vrsta && (sorta === '' || vino.sorta === sorta),
        ))
      })
      .catch(console.error)
  }

  return (
    <main>
      <h1>Katalog dalmatinskih vina</h1>
      <form onSubmit={primijeniFilter}>
        {odabirVrste}
        {odabirSorte}
        <button type="submit">Prikaži vina</button>
      </form>
      <Rezultati vina={rezultati} />
    </main>
  )
}

export default function App() {
  const [stavke, setStavke] = useState([])

  function dodajVino(vino) {
    setStavke((trenutneStavke) => {
      if (trenutneStavke.some((stavka) => stavka.id === vino.id)) {
        return trenutneStavke.map((stavka) =>
          stavka.id === vino.id
            ? { ...stavka, kolicina: stavka.kolicina + 1 }
            : stavka,
        )
      }

      return [...trenutneStavke, { id: vino.id, naziv: vino.naziv, kolicina: 1 }]
    })
  }

  return (
    <KosaricaContext.Provider value={{ stavke, dodajVino }}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Katalog />} />
          <Route path="/vina/:id" element={<RutaDetalja />} />
          <Route path="/kosarica" element={<Kosarica />} />
        </Routes>
      </BrowserRouter>
    </KosaricaContext.Provider>
  )
}
