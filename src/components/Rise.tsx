import type { CSSProperties } from 'react'

/** Text for a heading that comes up word by word. The heading itself needs the classes "reveal rise". */
export default function Rise({ children }: { children: string }) {
  return <>{children.split(' ').map((w, i) => <span key={i}>{i ? ' ' : ''}<span className="word"><span style={{ '--i': i } as CSSProperties}>{w}</span></span></span>)}</>
}
