import type { ReactNode } from 'react'

interface InfoBlockProps {
  title: string
  children: ReactNode
}

function InfoBlock({ title, children }: InfoBlockProps) {
  return (
    <div className="info-block">
      <h2>{title}</h2>
      {children}
    </div>
  )
}

export default InfoBlock
