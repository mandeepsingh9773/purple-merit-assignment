export default function SectionHead({ title, count, note }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <h2 className="text-[11px] leading-[14px] font-semibold tracking-wide text-tertiary uppercase">
        {title}
      </h2>
      <span className="rounded-full bg-muted px-[7px] py-0.5 text-[11px] leading-[14px] font-medium">
        {count}
      </span>
      {note && <p className="w-full text-xs text-tertiary sm:ml-auto sm:w-auto">{note}</p>}
    </div>
  )
}
