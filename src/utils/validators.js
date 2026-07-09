export function validateJoinForm(form) {
  const errors = {}

  if (!form.firstName.trim()) errors.firstName = 'First name is required.'
  if (!form.lastName.trim()) errors.lastName = 'Last name is required.'

  const mobileDigits = form.mobile.replace(/\D/g, '')
  if (!mobileDigits) {
    errors.mobile = 'Mobile number is required.'
  } else if (mobileDigits.length !== 10) {
    errors.mobile = 'Enter a valid 10-digit mobile number.'
  }

  if (!form.email.trim()) {
    errors.email = 'Email is required.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errors.email = 'Enter a valid email address.'
  }

  if (!form.age) {
    errors.age = 'Age is required.'
  } else if (Number.isNaN(Number(form.age))) {
    errors.age = 'Age must be a number.'
  } else if (Number(form.age) <= 18) {
    errors.age = 'You must be older than 18 to join.'
  }

  return errors
}
