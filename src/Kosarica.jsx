import { useContext, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import { KosaricaContext } from './kosaricaContext.js'

export function KosaricaProvider({ children }) {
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
      {children}
    </KosaricaContext.Provider>
  )
}

function PotvrdaDodavanja({ onClose }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (dialog && !dialog.open) dialog.showModal()
  }, [])

  return createPortal(
    <dialog ref={dialogRef} onClose={onClose} aria-labelledby="naslov-potvrde">
      <h2 id="naslov-potvrde">Proizvod je dodan u košaricu</h2>
      <p>Želiš li vidjeti trenutno stanje košarice?</p>
      <form method="dialog">
        <button type="submit">Ne</button>{' '}
        <Link to="/kosarica" onClick={onClose}>Da, otvori košaricu</Link>
      </form>
    </dialog>,
    document.body,
  )
}

export function DodajUKosaricu({ vino }) {
  const { dodajVino } = useContext(KosaricaContext)
  const [prikaziPotvrdu, setPrikaziPotvrdu] = useState(false)

  function dodaj() {
    dodajVino(vino)
    setPrikaziPotvrdu(true)
  }

  return (
    <>
      <button type="button" onClick={dodaj}>Dodaj u košaricu</button>
      {prikaziPotvrdu && (
        <PotvrdaDodavanja onClose={() => setPrikaziPotvrdu(false)} />
      )}
    </>
  )
}

export function Kosarica() {
  const { stavke } = useContext(KosaricaContext)

  return (
    <main>
      <p><Link to="/">Povratak u katalog</Link></p>
      <h1>Košarica</h1>
      {stavke.length === 0 ? (
        <p>Košarica je prazna.</p>
      ) : (
        <ul>
          {stavke.map((stavka) => (
            <li key={stavka.id}>
              {stavka.naziv} · količina: {stavka.kolicina}
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}
