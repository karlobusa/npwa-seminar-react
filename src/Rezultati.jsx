import { useNavigate } from 'react-router-dom'

export function Rezultati({ vina }) {
  const navigate = useNavigate()

  return (
    <ul>
      {vina.map((vino) => (
        <li key={vino.id}>
          {vino.naziv}{' '}
          <button type="button" onClick={() => navigate(`/vina/${vino.id}`)}>
            Detalji
          </button>
        </li>
      ))}
    </ul>
  )
}
