// Eyebrow label + heading pattern used throughout the site.
// label: small uppercase tag, title: main heading, as: heading tag ('h1'|'h2'|'h3')
export default function SectionHeading({ label, title, as: Tag = 'h2', className = '' }) {
  return (
    <div className={className}>
      {label && (
        <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#8a807a]">{label}</p>
      )}
      <Tag className="mt-2 text-2xl font-bold uppercase tracking-[0.08em] text-[#1c1713]">
        {title}
      </Tag>
    </div>
  )
}
