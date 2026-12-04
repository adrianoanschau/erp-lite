export default function Logo({ inverted = false }: { inverted?: boolean }) {
  return (
    <span
      className={`grid h-8 w-8 place-items-center rounded-md font-mark text-lg font-black leading-none ${
        inverted ? "bg-surface text-action" : "bg-action text-on-action"
      }`}
      aria-hidden="true"
    >
      E
    </span>
  )
}
