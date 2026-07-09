import { m, AnimatePresence } from 'framer-motion'
import { HiOutlineArrowRight } from 'react-icons/hi2'
import { useJoinForm } from '../../hooks/useJoinForm.js'
import FormField from '../common/FormField.jsx'
import JoinSuccessPanel from '../common/JoinSuccessPanel.jsx'

export default function JoinCommunity() {
  const { form, errors, status, updateField, submit } = useJoinForm()
  const isDone = status === 'success' || status === 'redirecting'

  return (
    <section id="join" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-spotlight-light dark:bg-spotlight-dark" aria-hidden="true" />
      <div className="max-w-xl mx-auto px-5 sm:px-8 relative z-10">
        <div className="text-center mb-10">
          <m.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-display font-semibold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-balance"
          >
            Your stage is waiting.
          </m.h2>
          <m.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-4 text-ink/65 dark:text-paper/65"
          >
            Set up your free page in under 30 seconds. You must be over 18 to join.
          </m.p>
        </div>

        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="rounded-3xl border border-black/8 dark:border-white/10 bg-paper dark:bg-ink p-6 sm:p-9 shadow-card"
        >
          <AnimatePresence mode="wait">
            {isDone ? (
              <JoinSuccessPanel key="success" firstName={form.firstName} status={status} />
            ) : (
              <m.form key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onSubmit={submit} noValidate className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <FormField id="firstName" label="First name" value={form.firstName} onChange={updateField('firstName')} placeholder="Ananya" error={errors.firstName} />
                  <FormField id="lastName" label="Last name" value={form.lastName} onChange={updateField('lastName')} placeholder="Rao" error={errors.lastName} />
                </div>

                <FormField id="mobile" label="Mobile number" type="tel" inputMode="numeric" value={form.mobile} onChange={updateField('mobile')} placeholder="98765 43210" error={errors.mobile} />
                <FormField id="email" label="Email ID" type="email" value={form.email} onChange={updateField('email')} placeholder="you@example.com" error={errors.email} />
                <FormField id="age" label="Age" type="number" min="1" value={form.age} onChange={updateField('age')} placeholder="21" error={errors.age} hint="Must be older than 18 to join." />

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="group w-full inline-flex items-center justify-center gap-2 rounded-full bg-ink dark:bg-paper text-paper dark:text-ink font-semibold px-6 py-3.5 hover:shadow-glow transition-all disabled:opacity-60"
                >
                  {status === 'submitting' ? 'Joining…' : 'Join now'}
                  <HiOutlineArrowRight className="transition-transform group-hover:translate-x-1" />
                </button>
              </m.form>
            )}
          </AnimatePresence>
        </m.div>
      </div>
    </section>
  )
}
