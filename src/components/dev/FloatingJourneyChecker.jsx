'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { USER_FLOW_JOURNEYS } from '@/data/userFlowJourneys'

const STORAGE_KEY = 'urbanfit_flow_checker_v1'

export default function FloatingJourneyChecker() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)
  const [completedSteps, setCompletedSteps] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved ? JSON.parse(saved) : {}
    } catch {
      return {}
    }
  })

  useEffect(() => {
    function handleStorage() {
      try {
        const saved = localStorage.getItem(STORAGE_KEY)
        if (saved) setCompletedSteps(JSON.parse(saved))
      } catch {}
    }
    window.addEventListener('storage', handleStorage)
    return () => window.removeEventListener('storage', handleStorage)
  }, [])

  const totalSteps = USER_FLOW_JOURNEYS.reduce((acc, j) => acc + j.steps.length, 0)
  const completedCount = Object.values(completedSteps).filter(Boolean).length
  const progressPct = Math.round((completedCount / totalSteps) * 100)

  const toggleStep = (stepId) => {
    setCompletedSteps((prev) => {
      const next = { ...prev, [stepId]: !prev[stepId] }
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      } catch {}
      return next
    })
  }

  const [expandedSteps, setExpandedSteps] = useState({})

  const toggleExpand = (stepId) => {
    setExpandedSteps((prev) => ({ ...prev, [stepId]: !prev[stepId] }))
  }

  if (pathname === '/flow-checker') return null

  return (
    <>

      <div className="fixed bottom-20 sm:bottom-6 right-4 z-[995] select-none">
        {!isOpen && (
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="flex items-center gap-2.5 rounded-full bg-[#1c1713] text-white px-4 py-2.5 text-sm font-bold shadow-xl hover:bg-[#b0875a] active:scale-95 transition-all cursor-pointer border border-white/20"
            title="Open User Flow Journey Checker"
          >
            <i className="fa-solid fa-list-check text-[#b0875a] text-sm" />
            <span className="hidden xs:inline">Journey QA</span>
            <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-xs font-extrabold text-white">
              {completedCount}/{totalSteps}
            </span>
          </button>
        )}
      </div>

      {isOpen && (
        <div className="fixed inset-y-0 right-0 z-[1002] w-full max-w-md sm:max-w-xl bg-[#fffaf7] shadow-2xl border-l border-[#efe4dc] flex flex-col animate-in slide-in-from-right duration-200">

          <div className="p-4 sm:p-5 bg-white border-b border-[#efe4dc] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-[#1c1713] text-[#b0875a] flex items-center justify-center text-sm shrink-0">
                <i className="fa-solid fa-list-check" />
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-extrabold uppercase tracking-wider text-[#1c1713]">
                  Flow Journey Checker
                </h3>
                <p className="text-xs font-semibold text-[#8a807a]">
                  {completedCount} of {totalSteps} steps completed ({progressPct}%)
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Link
                href="/flow-checker"
                onClick={() => setIsOpen(false)}
                className="h-8 px-3 rounded-full border border-[#d9cdc4] text-xs font-bold text-[#1c1713] hover:border-[#1c1713] hover:bg-[#fbf7f4] transition flex items-center gap-1.5"
                title="Open full dashboard"
              >
                <span>Full View</span>
                <i className="fa-solid fa-arrow-up-right-from-square text-[9px]" />
              </Link>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="h-8 w-8 rounded-full text-[#8a807a] hover:text-[#1c1713] hover:bg-[#f0e8e0] transition flex items-center justify-center cursor-pointer"
                aria-label="Close drawer"
              >
                <i className="fa-solid fa-xmark text-base" />
              </button>
            </div>
          </div>

          <div className="h-2 w-full bg-[#efe4dc]">
            <div
              className="h-full bg-gradient-to-r from-[#b0875a] to-[#1c1713] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 text-left">
            {USER_FLOW_JOURNEYS.map((journey) => {
              const jDone = journey.steps.filter((s) => completedSteps[s.id]).length
              const isAll = jDone === journey.steps.length

              return (
                <div key={journey.id} className="rounded-2xl border border-[#efe4dc] bg-white p-4 space-y-3 shadow-2xs">
                  <div className="flex items-center justify-between">
                    <span className="text-sm sm:text-base font-bold text-[#1c1713] flex items-center gap-2">
                      <i className={`fa-solid ${journey.icon} text-xs text-[#b0875a]`} />
                      {journey.title}
                    </span>
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                      isAll ? 'bg-[#f2f8f4] text-[#5a8a6a]' : 'bg-[#efe4dc] text-[#1c1713]'
                    }`}>
                      {jDone}/{journey.steps.length}
                    </span>
                  </div>

                  <div className="space-y-3 pt-2 border-t border-[#efe4dc]/70">
                    {journey.steps.map((step) => {
                      const isChecked = !!completedSteps[step.id]
                      const isExpanded = !!expandedSteps[step.id]

                      return (
                        <div
                          key={step.id}
                          className="rounded-xl border border-[#f0e7df] bg-[#fffdfb] p-3 space-y-2 text-left"
                        >
                          <div className="flex items-start gap-2.5">
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() => toggleStep(step.id)}
                              className="mt-1 h-5 w-5 rounded border-[#d9cdc4] accent-[#5a8a6a] cursor-pointer shrink-0"
                              id={`drawer-${step.id}`}
                            />
                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between gap-2">
                                <label
                                  htmlFor={`drawer-${step.id}`}
                                  className={`text-xs sm:text-sm font-bold cursor-pointer leading-snug select-none ${
                                    isChecked ? 'text-[#8a807a] line-through' : 'text-[#1c1713]'
                                  }`}
                                >
                                  {step.title}
                                </label>
                                <Link
                                  href={step.link}
                                  onClick={() => setIsOpen(false)}
                                  className="text-xs font-bold text-white bg-[#1c1713] hover:bg-[#b0875a] px-2.5 py-1 rounded-full transition shrink-0"
                                >
                                  Go →
                                </Link>
                              </div>

                              <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-[11px]">
                                <span className="inline-flex items-center gap-1 rounded bg-[#f4eee8] px-2 py-0.5 font-semibold text-[#483f3a]">
                                  <i className="fa-solid fa-location-dot text-[#b0875a] text-[10px]" />
                                  <span>{step.page}</span>
                                </span>
                                <span className="inline-flex items-center gap-1 rounded bg-[#eef3f7] px-2 py-0.5 font-semibold text-[#2d526e]">
                                  <i className="fa-solid fa-display text-[10px]" />
                                  <span>{step.viewport}</span>
                                </span>
                              </div>

                              <p className="text-xs text-[#5d534f] mt-1.5 leading-normal">
                                {step.description}
                              </p>

                              <div className="mt-2">
                                <button
                                  type="button"
                                  onClick={() => toggleExpand(step.id)}
                                  className="text-[11px] font-bold text-[#b0875a] hover:text-[#1c1713] flex items-center gap-1 cursor-pointer"
                                >
                                  <span>{isExpanded ? 'Hide Behaviour Details' : 'View Action & Behaviour to See'}</span>
                                  <i className={`fa-solid fa-chevron-${isExpanded ? 'up' : 'down'} text-[9px]`} />
                                </button>

                                {isExpanded && (
                                  <div className="mt-2 rounded-lg bg-white border border-[#efe4dc] p-2.5 text-[11px] space-y-2 text-[#3d3734]">
                                    {step.action && (
                                      <div>
                                        <strong className="text-[#1c1713] block mb-0.5">
                                          <i className="fa-solid fa-hand-pointer text-[#b0875a] mr-1" />
                                          Action:
                                        </strong>
                                        <span>{step.action}</span>
                                      </div>
                                    )}
                                    {step.expectedBehaviour && (
                                      <div className="pt-1.5 border-t border-[#f6f0ea]">
                                        <strong className="text-[#1c1713] block mb-0.5">
                                          <i className="fa-solid fa-eye text-[#3b6d91] mr-1" />
                                          What to See:
                                        </strong>
                                        <span className="text-[#2d2825]">{step.expectedBehaviour}</span>
                                      </div>
                                    )}
                                    <div className="pt-1.5 border-t border-[#f6f0ea] text-[#2b4c34]">
                                      <strong className="text-[#20452a] block mb-0.5">
                                        <i className="fa-solid fa-circle-check text-[#5a8a6a] mr-1" />
                                        Pass Criteria:
                                      </strong>
                                      <span>{step.criteria}</span>
                                    </div>
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )
            })}
          </div>

          <div className="p-3.5 bg-white border-t border-[#efe4dc] text-center">
            <p className="text-xs font-medium text-[#8a807a]">
              Progress is automatically saved to your browser.
            </p>
          </div>
        </div>
      )}
    </>
  )
}
