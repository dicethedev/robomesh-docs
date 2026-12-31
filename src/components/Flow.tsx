/** Numbered steps in a row, or in a column on a phone. For showing how something moves along. */
export function Flow({ steps }: { steps: { title: string; text: string; who?: string }[] }) {
  return (
    <ol className="rm-flow">
      {steps.map((s) => (
        <li key={s.title}>
          <strong>{s.title}</strong>
          <span>{s.text}</span>
          {s.who ? <small>{s.who}</small> : null}
        </li>
      ))}
    </ol>
  )
}

/** A screenshot of the app, with a line under it saying what it shows. */
export function Shot({ src, alt, children }: { src: string; alt: string; children?: React.ReactNode }) {
  return (
    <figure className="rm-shot">
      <img src={src} alt={alt} width={1600} height={1000} loading="lazy" />
      {children ? <figcaption>{children}</figcaption> : null}
    </figure>
  )
}
