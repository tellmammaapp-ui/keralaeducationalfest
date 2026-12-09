import type {
  ButtonHTMLAttributes,
  MouseEventHandler,
  ReactNode,
} from 'react'
import { KefArrow } from './KefBrandMarks'

export type KefPillHoverColor = 'green' | 'red' | 'yellow' | 'blue'

interface KefPillButtonProps {
  children: ReactNode
  className?: string
  hoverColor: KefPillHoverColor
  href?: string
  onClick?: MouseEventHandler<HTMLAnchorElement>
  target?: string
  rel?: string
  type?: ButtonHTMLAttributes<HTMLButtonElement>['type']
  disabled?: boolean
}

export function KefPillButton({
  children,
  className = '',
  hoverColor,
  href,
  onClick,
  target,
  rel,
  type = 'button',
  disabled = false,
}: KefPillButtonProps) {
  const classes = `tc-pill-btn tc-pill-btn--${hoverColor} ${className}`.trim()
  const contents = (
    <>
      {children}
      <KefArrow className="tc-pill-btn__icon" />
    </>
  )

  if (href) {
    return (
      <a className={classes} href={href} onClick={onClick} target={target} rel={rel}>
        {contents}
      </a>
    )
  }

  return (
    <button className={classes} type={type} disabled={disabled}>
      {contents}
    </button>
  )
}
