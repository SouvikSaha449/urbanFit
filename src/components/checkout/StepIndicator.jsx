import { useEffect, useRef, useState } from 'react'

// ─── Keyframes injected once ──────────────────────────────────────────────────
const STYLES = `
@keyframes ci-fill {
  from { width: 0%; }
}
@keyframes ci-pop {
  0%   { transform: scale(0.55); opacity: 0; }
  65%  { transform: scale(1.12); }
  100% { transform: scale(1);   opacity: 1; }
}
@keyframes ci-label {
  from { opacity: 0; transform: translateY(5px); }
  to   { opacity: 1; transform: translateY(0);   }
}
@keyframes ci-pulse-ring {
  0%,100% { box-shadow: 0 0 0 0 rgba(176,135,90,0.5), 0 0 0 0 rgba(176,135,90,0.2); }
  50%      { box-shadow: 0 0 0 7px rgba(176,135,90,0), 0 0 0 13px rgba(176,135,90,0); }
}
@keyframes ci-ping {
  0%   { transform: scale(1);   opacity: 0.7; }
  80%  { transform: scale(2.4); opacity: 0;   }
  100% { transform: scale(2.4); opacity: 0;   }
}
.ci-active-glow { animation: ci-pulse-ring 2s ease infinite; }
.ci-back-step { cursor: pointer; }
.ci-back-step:hover .ci-node {
  box-shadow: 0 0 0 4px rgba(176,135,90,0.22);
  transform: scale(1.07);
}
.ci-back-step .ci-node { transition: transform 0.18s ease, box-shadow 0.18s ease; }
`

const STEPS = [
  { label: 'Shipping',  sublabel: 'Address & contact', icon: 'fa-location-dot', doneIcon: 'fa-check' },
  { label: 'Payment',   sublabel: 'Choose payment',    icon: 'fa-credit-card',  doneIcon: 'fa-check' },
  { label: 'Confirmed', sublabel: "You're all set!",   icon: 'fa-circle-check', doneIcon: 'fa-circle-check' },
]

// onGoToStep(n) — called when user clicks a PAST step (back navigation only)
export default function StepIndicator({ step, onGoToStep }) {
  const prevStep = useRef(step)
  const [animKey, setAnimKey] = useState(0)

  useEffect(() => {
    if (prevStep.current !== step) {
      prevStep.current = step
      setAnimKey((k) => k + 1)
    }
  }, [step])

  const fillPct = step === 1 ? 0 : step === 2 ? 50 : 100

  return (
    <>
      <style>{STYLES}</style>

      <div className="relative w-full max-w-lg mx-auto select-none" aria-label="Checkout progress">

        {/* Track background */}
        <div
          className="absolute top-[20px] rounded-full"
          style={{ left: '10%', right: '10%', height: '3px', background: '#e8e0d8' }}
        />

        {/* Animated fill bar */}
        <div
          key={`fill-${animKey}`}
          style={{
            position: 'absolute',
            top: '20px',
            left: '10%',
            width: `${fillPct * 0.8}%`,
            height: '3px',
            borderRadius: '9999px',
            background: 'linear-gradient(90deg, #c9a87a 0%, #b0875a 60%, #96683f 100%)',
            boxShadow: fillPct > 0 ? '0 0 8px rgba(176,135,90,0.55)' : 'none',
            animation: fillPct > 0 ? 'ci-fill 0.7s cubic-bezier(0.4,0,0.2,1) both' : 'none',
          }}
        />

        {/* Nodes */}
        <div
          className="relative flex justify-between"
          style={{ paddingLeft: '10%', paddingRight: '10%' }}
        >
          {STEPS.map((s, idx) => {
            const value    = idx + 1
            const isDone   = value < step
            const isActive = value === step
            const isPending = value > step
            // Only past (done) steps are back-navigable, and only if a handler is provided
            const isClickable = isDone && typeof onGoToStep === 'function'

            return (
              <div
                key={s.label}
                role={isClickable ? 'button' : undefined}
                tabIndex={isClickable ? 0 : undefined}
                aria-label={isClickable ? `Go back to ${s.label}` : undefined}
                title={isClickable ? `← Back to ${s.label}` : undefined}
                onClick={isClickable ? () => onGoToStep(value) : undefined}
                onKeyDown={isClickable ? (e) => e.key === 'Enter' && onGoToStep(value) : undefined}
                className={`flex flex-col items-center gap-2.5 ${isClickable ? 'ci-back-step group' : ''}`}
                style={{ animation: `ci-label 0.4s ${idx * 0.1}s both` }}
              >
                {/* Circle node */}
                <div
                  className={`ci-node relative flex items-center justify-center rounded-full border-2 ${
                    isActive
                      ? 'ci-active-glow border-[#b0875a]'
                      : isDone
                        ? 'border-[#b0875a]'
                        : 'border-[#d9cdc4] bg-white'
                  }`}
                  style={{
                    width: '40px',
                    height: '40px',
                    background: isActive || isDone
                      ? 'linear-gradient(135deg, #c9a87a 0%, #96683f 100%)'
                      : undefined,
                    animation: (isActive || isDone)
                      ? `ci-pop 0.45s ${idx * 0.08}s both`
                      : undefined,
                  }}
                >
                  {/* Ping ripple on active node */}
                  {isActive && (
                    <span
                      style={{
                        position: 'absolute',
                        inset: '-2px',
                        borderRadius: '9999px',
                        background: 'rgba(176,135,90,0.4)',
                        animation: 'ci-ping 1.8s cubic-bezier(0,0,0.2,1) infinite',
                      }}
                    />
                  )}

                  <i
                    className={`fa-solid relative z-10 ${isDone ? s.doneIcon : s.icon} ${
                      isPending ? 'text-[#c0b5ad]' : 'text-white'
                    }`}
                    style={{ fontSize: '14px' }}
                  />
                </div>

                {/* Label block */}
                <div className="flex flex-col items-center text-center" style={{ minWidth: '72px' }}>
                  <span
                    className={`text-[11px] font-bold uppercase tracking-[0.1em] leading-tight ${
                      isActive ? 'text-[#b0875a]' : isDone ? 'text-[#1c1713]' : 'text-[#b5aaa4]'
                    }`}
                  >
                    {s.label}
                  </span>
                  <span
                    className={`mt-0.5 text-[9.5px] leading-tight hidden sm:block ${
                      isPending ? 'text-[#c8bfb9]' : 'text-[#8a807a]'
                    }`}
                  >
                    {isClickable ? '← tap to go back' : isActive ? s.sublabel : isDone ? 'Complete' : s.sublabel}
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </>
  )
}
