import type { ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  className?: string
}

// Wraps arbitrary JSX passed between <Card> and </Card> using the children prop.
function Card({ children, className = '' }: CardProps) {
  const combinedClassName = className ? `card ${className}` : 'card'

  return <div className={combinedClassName}>{children}</div>
}

export default Card
