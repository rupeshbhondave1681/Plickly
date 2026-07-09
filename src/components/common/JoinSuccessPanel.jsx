import { m } from 'framer-motion'
import { HiOutlineCheckCircle, HiOutlineArrowPath } from 'react-icons/hi2'

export default function JoinSuccessPanel({ firstName, status }) {
  return (
    <m.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="text-center py-4"
    >
      <span className="inline-grid place-items-center w-14 h-14 rounded-full bg-jade/15 text-jade text-3xl mb-5">
        <HiOutlineCheckCircle />
      </span>
      <h3 className="font-display font-semibold text-xl mb-2">Welcome, {firstName}!</h3>
      <p className="text-sm text-ink/65 dark:text-paper/65 flex items-center justify-center gap-2">
        {status === 'redirecting' && <HiOutlineArrowPath className="animate-spin" />}
        Taking you to your creator dashboard…
      </p>
    </m.div>
  )
}
