import { LOGO_LETTERS } from '../data/logoLetters'

export default function LogoCHI({ className }) {
  return (
    <svg
      viewBox="185 420 710 235"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="CHI"
    >
      <g fill="currentColor">
        <path d={LOGO_LETTERS.C} />
        <path d={LOGO_LETTERS.H} />
        <path d={LOGO_LETTERS.I} />
      </g>
    </svg>
  )
}
