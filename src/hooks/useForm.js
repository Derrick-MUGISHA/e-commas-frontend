import { useState } from 'react'

// Keeps a form's values in one object. Inputs only need a `name` and onChange={handleChange}.
export function useForm(initialValues) {
  const [values, setValues] = useState(initialValues)

  function handleChange(event) {
    const { name, value, type, checked } = event.target
    setValues(previous => ({ ...previous, [name]: type === 'checkbox' ? checked : value }))
  }

  return { values, setValues, handleChange, reset: () => setValues(initialValues) }
}
