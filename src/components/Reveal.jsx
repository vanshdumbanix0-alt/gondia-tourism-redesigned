import useReveal from '../utils/useReveal.js'

/**
 * Wraps any element/component in a scroll-triggered reveal animation.
 * variant: 'up' | 'left' | 'right' | 'scale'
 * Usage: <Reveal as={Link} to="/x" variant="up">...</Reveal>
 */
export default function Reveal({ as: Tag = 'div', className = '', variant = 'up', children, ...rest }) {
  const ref = useReveal()
  return (
    <Tag ref={ref} className={`reveal reveal-${variant} ${className}`} {...rest}>
      {children}
    </Tag>
  )
}
