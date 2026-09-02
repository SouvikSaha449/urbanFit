import { createContext, useContext } from 'react'

const CardContext = createContext(null)

/**
 * CompoundCard — Expressive Compound Component Primitive
 *
 * Demonstrates React compound component pattern with subcomponents:
 * - <CompoundCard.Media />
 * - <CompoundCard.Body />
 * - <CompoundCard.Category />
 * - <CompoundCard.Title />
 * - <CompoundCard.Price />
 * - <CompoundCard.Actions />
 */
export default function CompoundCard({ children, className = '', ...props }) {
  return (
    <CardContext.Provider value={{}}>
      <article
        className={`group flex flex-col justify-between overflow-hidden rounded-[20px] border border-[#efe4dc] bg-white p-3 transition-all duration-300 hover:shadow-lg ${className}`}
        {...props}
      >
        {children}
      </article>
    </CardContext.Provider>
  )
}

CompoundCard.Media = function CardMedia({
  src,
  alt = '',
  badge,
  action,
  className = '',
}) {
  return (
    <div className={`relative overflow-hidden rounded-[14px] bg-[#f5f1ee] aspect-[3/4] ${className}`}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      {badge && <div className="absolute left-2 top-2">{badge}</div>}
      {action && <div className="absolute right-2 top-2">{action}</div>}
    </div>
  )
}

CompoundCard.Body = function CardBody({ children, className = '' }) {
  return <div className={`mt-3 space-y-1 text-left ${className}`}>{children}</div>
}

CompoundCard.Category = function CardCategory({ children, className = '' }) {
  return (
    <p
      className={`text-[9px] font-bold uppercase tracking-[0.16em] text-[#8a807a] truncate ${className}`}
    >
      {children}
    </p>
  )
}

CompoundCard.Title = function CardTitle({ children, className = '' }) {
  return (
    <h3
      className={`text-xs font-bold uppercase tracking-wide text-[#1c1713] truncate ${className}`}
    >
      {children}
    </h3>
  )
}

CompoundCard.Price = function CardPrice({ children, className = '' }) {
  return <div className={`pt-1 ${className}`}>{children}</div>
}

CompoundCard.Actions = function CardActions({ children, className = '' }) {
  return <div className={`mt-3 pt-2 border-t border-[#efe4dc] ${className}`}>{children}</div>
}
