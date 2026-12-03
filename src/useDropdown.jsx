import { useState } from 'react'

export function useDropdown({
  id,
  name,
  label,
  options,
  initialValue = '',
  placeholder,
  disabled = false,
  onValueChange,
}) {
  const [value, setValue] = useState(initialValue)

  function handleChange(event) {
    const novaVrijednost = event.target.value
    if (novaVrijednost === value) return

    setValue(novaVrijednost)
    onValueChange?.()
  }

  const dropdown = (
    <>
      <label htmlFor={id}>{label}</label>{' '}
      <select
        id={id}
        name={name}
        value={options.length ? value : ''}
        onChange={handleChange}
        disabled={disabled}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map(({ id: optionId, naziv }) => (
          <option key={optionId} value={optionId}>{naziv}</option>
        ))}
      </select>
    </>
  )

  return { dropdown, value, setValue }
}
