import { useContext } from 'react'
import { Link } from 'react-router-dom'
import { KosaricaContext } from './kosaricaContext.js'

export function Kosarica() {
  const { stavke } = useContext(KosaricaContext)

  return (
    <main>
      <Link to="/">Povratak u katalog</Link>
      <h1>Košarica</h1>
      <ul>
        {stavke.map((stavka) => (
          <li key={stavka.id}>{stavka.naziv} · količina: {stavka.kolicina}</li>
        ))}
      </ul>
    </main>
  )
}
