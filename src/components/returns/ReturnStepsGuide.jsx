export default function ReturnStepsGuide() {
  const steps = [
    {
      step: '01',
      title: 'Submit Request',
      desc: 'Enter your Order ID below or via your Profile page within 30 days of receiving your package.'
    },
    {
      step: '02',
      title: 'Doorstep Pickup',
      desc: 'Our delivery associate will collect the item from your doorstep. No printing or repacking required.'
    },
    {
      step: '03',
      title: 'Instant Refund / Exchange',
      desc: 'Upon collection verification, your replacement is dispatched immediately or refund credited to your UPI/Card.'
    }
  ]

  return (
    <div className="grid gap-6 md:grid-cols-3 max-w-5xl mx-auto mb-16">
      {steps.map((s) => (
        <div
          key={s.step}
          className="rounded-[24px] border border-[#efe4dc] bg-[#fffaf7] p-6 text-center space-y-3"
        >
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#1c1713] text-xs font-bold text-white">
            {s.step}
          </span>
          <h3 className="text-base font-bold uppercase tracking-[0.1em] text-[#1c1713]">{s.title}</h3>
          <p className="text-xs leading-6 text-[#5d534f]">{s.desc}</p>
        </div>
      ))}
    </div>
  )
}
