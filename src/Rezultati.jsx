import { Link } from 'react-router-dom'

const valuta = new Intl.NumberFormat('hr-HR', { style: 'currency', currency: 'EUR' })

export function Rezultati({ vina }) {
  return (
    <section aria-labelledby="naslov-rezultata">
      <h2 id="naslov-rezultata">Rezultati</h2>
      {vina.length === 0 ? (
        <p>Nema vina koja odgovaraju odabranom filtru.</p>
      ) : (
        <ul>
          {vina.map((vino) => (
            <li key={vino.id}>
              <span>{vino.naziv} · {valuta.format(vino.cijena)} </span>
              <Link to={`/vina/${vino.id}`}>Detalji za {vino.naziv}</Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
