export default function SectionHeading({
  id,
  eyebrow,
  title,
  text,
  center = true,
}) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-xl"}>
      <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
        {eyebrow}
      </p>
      <h2
        id={id}
        className="mt-2 text-balance text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl"
      >
        {title}
      </h2>
      {text ? <p className="mt-3 text-slate-600">{text}</p> : null}
    </div>
  );
}
