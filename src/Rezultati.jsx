import { useNavigate } from 'react-router-dom'

const valuta = new Intl.NumberFormat('hr-HR', { style: 'currency', currency: 'EUR' })

export function Rezultati({ vina }) {
  const navigate = useNavigate()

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
              <button type="button" onClick={() => navigate(`/vina/${vino.id}`)}>
                Detalji za {vino.naziv}
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
