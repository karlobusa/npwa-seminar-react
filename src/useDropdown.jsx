import { useState } from 'react'

export function useDropdown(oznaka, opcije, pocetnaVrijednost, priPromjeni) {
  const [vrijednost, postaviVrijednost] = useState(pocetnaVrijednost)

  function promijeni(event) {
    postaviVrijednost(event.target.value)
    if (priPromjeni) priPromjeni()
  }

  const odabir = (
    <label>
      {oznaka}{' '}
      <select value={vrijednost} onChange={promijeni}>
        {opcije.map((opcija) => (
          <option key={opcija.id} value={opcija.id}>{opcija.naziv}</option>
        ))}
      </select>
    </label>
  )

  return [odabir, vrijednost, postaviVrijednost]
}
