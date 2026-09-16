import { Fragment } from 'react'

/**
 * Renders the `**bold**` ranges kept in the content files as <strong>. The
 * previous site marked these same phrases with <strong>; storing them inline
 * keeps the content module plain data instead of JSX.
 */
export function Emphasis({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g)
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith('**') && part.endsWith('**') ? (
          <strong key={i}>{part.slice(2, -2)}</strong>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  )
}
