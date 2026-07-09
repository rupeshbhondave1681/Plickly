import { useState } from 'react'
import { validateJoinForm } from '../utils/validators.js'
import { registerCreator, goToMemberApp } from '../services/authService.js'

const initialForm = { firstName: '', lastName: '', mobile: '', email: '', age: '' }

// idle -> submitting -> success -> (auto) redirecting
export function useJoinForm() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')

  const updateField = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }))
    setErrors((err) => ({ ...err, [field]: undefined }))
  }

  const submit = async (e) => {
    e.preventDefault()
    const nextErrors = validateJoinForm(form)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setStatus('submitting')
    const { slug } = await registerCreator(form)
    setStatus('success')

    // Behind-the-scenes handoff to the member app / login flow.
    setTimeout(() => {
      setStatus('redirecting')
      goToMemberApp(slug)
    }, 1400)
  }

  const reset = () => {
    setForm(initialForm)
    setErrors({})
    setStatus('idle')
  }

  return { form, errors, status, updateField, submit, reset }
}
