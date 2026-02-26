type PrimaryButtonProps = {
  label: string
  onClick?: () => void
  className?: string
}

function PrimaryButton({ label, onClick, className = '' }: PrimaryButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
    className={`inline-flex items-center justify-center rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition-transform duration-200 hover:bg-indigo-500 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 ${className}`}
    >
      {label}
    </button>
  )
}

export default PrimaryButton
