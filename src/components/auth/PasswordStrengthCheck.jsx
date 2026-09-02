import { useMemo } from 'react'

/**
 * PasswordStrengthCheck — Real-time entropy strength bar and 4-criteria checklist
 */
export default function PasswordStrengthCheck({ password }) {
  const criteria = useMemo(() => {
    const p = password || ''
    return [
      { id: 'length', label: '8+ characters', met: p.length >= 8 },
      { id: 'uppercase', label: 'Uppercase letter (A–Z)', met: /[A-Z]/.test(p) },
      { id: 'number', label: 'Number (0–9)', met: /[0-9]/.test(p) },
      { id: 'symbol', label: 'Special symbol (!@#$...)', met: /[^A-Za-z0-9]/.test(p) },
    ]
  }, [password])

  const strength = useMemo(() => {
    if (!password) return { score: 0, label: '', color: 'bg-transparent' }
    const passedCount = criteria.filter((c) => c.met).length
    if (passedCount <= 1) return { score: 1, label: 'Weak', color: 'bg-[#b56c51]' }
    if (passedCount === 2 || passedCount === 3) return { score: 2, label: 'Medium', color: 'bg-[#b0875a]' }
    return { score: 3, label: 'Strong', color: 'bg-[#5a8a6a]' }
  }, [password, criteria])

  if (!password) return null

  const passedCount = criteria.filter((c) => c.met).length

  return (
    <div className="mt-2 space-y-2 rounded-[14px] border border-[#efe4dc] bg-[#fffaf7] p-3 text-left">
      {/* Strength Bar */}
      <div className="space-y-1">
        <div className="flex h-1.5 w-full overflow-hidden rounded-full bg-[#e8ddd5]">
          <div
            className={`h-full transition-all duration-300 ${strength.color}`}
            style={{
              width:
                strength.score === 1
                  ? '33%'
                  : strength.score === 2
                    ? '66%'
                    : '100%',
            }}
          />
        </div>
        <div className="flex justify-between text-[10px] font-bold">
          <span className="text-[#8a807a]">
            Strength:{' '}
            <span
              className={
                strength.score === 1
                  ? 'text-[#b56c51]'
                  : strength.score === 2
                    ? 'text-[#b0875a]'
                    : 'text-[#5a8a6a]'
              }
            >
              {strength.label}
            </span>
          </span>
          <span className="text-[9.5px] font-semibold text-[#8a807a]">
            {passedCount}/4 requirements
          </span>
        </div>
      </div>

      {/* Criteria Checklist */}
      <div className="grid grid-cols-2 gap-1.5 pt-1 border-t border-[#efe4dc]">
        {criteria.map((c) => (
          <div
            key={c.id}
            className={`flex items-center gap-1.5 text-[9.5px] font-semibold transition-colors ${
              c.met ? 'text-[#5a8a6a]' : 'text-[#8a807a]'
            }`}
          >
            <i
              className={`fa-solid ${
                c.met
                  ? 'fa-circle-check text-[#5a8a6a]'
                  : 'fa-circle-dot text-[#d4c3b3]'
              } text-[9px]`}
            />
            <span className={c.met ? 'font-bold' : ''}>{c.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
