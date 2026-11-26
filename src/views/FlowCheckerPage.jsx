'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { USER_FLOW_JOURNEYS } from '@/data/userFlowJourneys'
import PageShell from '@/components/ui/PageShell'
import PageHeaderNav from '@/components/ui/PageHeaderNav'
import { useToast } from '@/contexts/ToastContext'

const STORAGE_KEY = 'urbanfit_flow_checker_v1'

export default function FlowCheckerPage() {
  const { addToast } = useToast()
  const [completedSteps, setCompletedSteps] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved ? JSON.parse(saved) : {}
    } catch {
      return {}
    }
  })

  const [activeCategory, setActiveCategory] = useState('all')

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(completedSteps))
    } catch {}
  }, [completedSteps])

  const totalSteps = USER_FLOW_JOURNEYS.reduce((acc, j) => acc + j.steps.length, 0)
  const completedCount = Object.values(completedSteps).filter(Boolean).length
  const progressPct = Math.round((completedCount / totalSteps) * 100)

  const toggleStep = (stepId) => {
    setCompletedSteps((prev) => {
      const next = { ...prev, [stepId]: !prev[stepId] }
      return next
    })
  }

  const markJourneyComplete = (journey) => {
    setCompletedSteps((prev) => {
      const next = { ...prev }
      journey.steps.forEach((s) => {
        next[s.id] = true
      })
      return next
    })
    addToast({ message: `Marked "${journey.title}" as complete!`, type: 'success' })
  }

  const resetAll = () => {
    if (window.confirm('Reset all checked flow steps?')) {
      setCompletedSteps({})
      addToast({ message: 'Reset all flow verification progress.', type: 'info' })
    }
  }

  const exportReport = () => {
    let report = `# UrbanFit User Flow Verification Report\n`
    report += `Status: ${completedCount}/${totalSteps} Steps Completed (${progressPct}%)\n`
    report += `Generated: ${new Date().toLocaleString()}\n\n`

    USER_FLOW_JOURNEYS.forEach((j) => {
      const jCompleted = j.steps.filter((s) => completedSteps[s.id]).length
      report += `### ${j.title} (${jCompleted}/${j.steps.length})\n`
      j.steps.forEach((s) => {
        const isDone = !!completedSteps[s.id]
        report += `- [${isDone ? 'x' : ' '}] **${s.title}** (${isDone ? 'PASSED âœ…' : 'PENDING â³'})\n`
        report += `  - **Where to see**: ${s.page} (${s.viewport})\n`
        report += `  - **Action**: ${s.action}\n`
        report += `  - **Exact Behaviour**: ${s.expectedBehaviour}\n`
        report += `  - **Criteria**: ${s.criteria}\n`
      })
      report += `\n`
    })

    navigator.clipboard?.writeText(report).then(() => {
      addToast({ message: 'Copied QA Verification Report to clipboard!', type: 'success' })
    }).catch(() => {
      addToast({ message: 'Failed to copy to clipboard', type: 'error' })
    })
  }

  const filteredJourneys = activeCategory === 'all'
    ? USER_FLOW_JOURNEYS
    : USER_FLOW_JOURNEYS.filter((j) => j.id === activeCategory)

  return (
    <PageShell maxWidth="max-w-5xl" py="py-6 sm:py-8 lg:py-10">
      <PageHeaderNav
        backTo="/"
        backLabel="Back to Shop"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'User Flow Journey Checker' }
        ]}
      />

      <div className="mt-4 sm:mt-6 mb-6 sm:mb-8 rounded-[24px] border border-[#efe4dc] bg-gradient-to-br from-[#fffaf7] via-white to-[#fbf5f0] p-6 sm:p-8 md:p-10 shadow-xs text-left">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-[#1c1713] text-white px-3 py-0.5 text-xs font-bold uppercase tracking-widest">
                QA & UX Audit Tool
              </span>
              <span className="text-sm font-semibold text-[#8a807a]">
                UrbanFit E-Commerce
              </span>
            </div>
            <h1 className="mt-2 text-2xl sm:text-3xl md:text-4xl font-extrabold uppercase tracking-[0.05em] text-[#1c1713]">
              User Flow Journey Checker
            </h1>
            <p className="mt-2 text-sm sm:text-base text-[#4d4541] max-w-2xl leading-relaxed">
              Step-by-step verification tracker for all end-to-end shopping journeys across mobile, tablet, desktop, and Firebase backend.
            </p>
          </div>

          <div className="flex items-center gap-3 sm:self-start shrink-0">
            <button
              type="button"
              onClick={exportReport}
              className="rounded-full border border-[#d9cdc4] bg-white px-4 py-2.5 text-sm font-bold text-[#1c1713] hover:border-[#1c1713] hover:bg-[#fffdfb] transition shadow-2xs cursor-pointer flex items-center gap-2"
              title="Copy markdown report"
            >
              <i className="fa-solid fa-clipboard text-[#b0875a] text-sm" />
              <span>Copy Report</span>
            </button>
            <button
              type="button"
              onClick={resetAll}
              className="rounded-full border border-[#d9cdc4] bg-white px-4 py-2.5 text-sm font-bold text-[#b56c51] hover:border-[#b56c51] hover:bg-[#fdf2f0] transition shadow-2xs cursor-pointer"
            >
              Reset
            </button>
          </div>
        </div>

        <div className="mt-6 pt-5 border-t border-[#efe4dc]">
          <div className="flex items-center justify-between text-sm sm:text-base font-bold mb-2.5">
            <span className="text-[#1c1713] flex items-center gap-2">
              <i className="fa-solid fa-circle-check text-[#5a8a6a] text-base" />
              Overall Journey Completion
            </span>
            <span className="text-[#b0875a] font-extrabold text-base sm:text-lg">
              {completedCount} of {totalSteps} Checkpoints ({progressPct}%)
            </span>
          </div>
          <div className="h-4 w-full rounded-full bg-[#efe4dc] overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#b0875a] to-[#1c1713] transition-all duration-500"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-3 mb-6">
        <button
          type="button"
          onClick={() => setActiveCategory('all')}
          className={`px-4 py-2 rounded-full text-sm font-bold uppercase tracking-wider transition whitespace-nowrap cursor-pointer ${
            activeCategory === 'all'
              ? 'bg-[#1c1713] text-white shadow-xs'
              : 'border border-[#d9cdc4] bg-white text-[#4d4541] hover:border-[#1c1713]'
          }`}
        >
          All Journeys ({totalSteps})
        </button>
        {USER_FLOW_JOURNEYS.map((j) => {
          const done = j.steps.filter((s) => completedSteps[s.id]).length
          const isAll = done === j.steps.length
          return (
            <button
              key={j.id}
              type="button"
              onClick={() => setActiveCategory(j.id)}
              className={`px-4 py-2 rounded-full text-sm font-bold uppercase tracking-wider transition whitespace-nowrap cursor-pointer flex items-center gap-2 ${
                activeCategory === j.id
                  ? 'bg-[#1c1713] text-white shadow-xs'
                  : 'border border-[#d9cdc4] bg-white text-[#4d4541] hover:border-[#1c1713]'
              }`}
            >
              <i className={`fa-solid ${j.icon} text-xs`} />
              <span>{j.title.split('. ')[1] || j.title}</span>
              <span className={`rounded-full px-2 py-0.5 text-xs font-bold ${isAll ? 'bg-[#5a8a6a] text-white' : 'bg-[#efe4dc] text-[#1c1713]'}`}>
                {done}/{j.steps.length}
              </span>
            </button>
          )
        })}
      </div>

      <div className="space-y-6 text-left">
        {filteredJourneys.map((journey) => {
          const journeyDone = journey.steps.filter((s) => completedSteps[s.id]).length
          const isComplete = journeyDone === journey.steps.length

          return (
            <div
              key={journey.id}
              className="rounded-[24px] border border-[#efe4dc] bg-[#fffaf7] overflow-hidden shadow-2xs"
            >

              <div className="p-5 sm:p-6 border-b border-[#efe4dc] bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  <div className={`h-12 w-12 rounded-full flex items-center justify-center shrink-0 ${
                    isComplete ? 'bg-[#f2f8f4] text-[#5a8a6a]' : 'bg-[#f5eee8] text-[#b0875a]'
                  }`}>
                    <i className={`fa-solid ${journey.icon} text-lg`} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2.5">
                      <h2 className="text-lg sm:text-xl font-extrabold text-[#1c1713]">
                        {journey.title}
                      </h2>
                      {isComplete && (
                        <span className="rounded-full bg-[#f2f8f4] text-[#5a8a6a] px-2.5 py-0.5 text-xs font-bold">
                          âœ“ Completed
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-[#8a807a] mt-0.5">
                      {journey.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 self-end sm:self-center shrink-0">
                  <span className="text-sm font-bold text-[#8a807a]">
                    {journeyDone} / {journey.steps.length} Passed
                  </span>
                  {!isComplete && (
                    <button
                      type="button"
                      onClick={() => markJourneyComplete(journey)}
                      className="rounded-full border border-[#d9cdc4] bg-white px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#1c1713] hover:border-[#1c1713] transition cursor-pointer"
                    >
                      Mark All
                    </button>
                  )}
                </div>
              </div>

              <div className="divide-y divide-[#efe4dc]">
                {journey.steps.map((step) => {
                  const isChecked = !!completedSteps[step.id]

                  return (
                    <div
                      key={step.id}
                      className={`p-5 sm:p-6 flex items-start gap-4 transition ${
                        isChecked ? 'bg-[#fcfaf8]' : 'bg-[#fffaf7] hover:bg-white'
                      }`}
                    >

                      <button
                        type="button"
                        onClick={() => toggleStep(step.id)}
                        className={`mt-1 h-6 w-6 rounded-lg border-2 flex items-center justify-center transition cursor-pointer shrink-0 ${
                          isChecked
                            ? 'border-[#5a8a6a] bg-[#5a8a6a] text-white shadow-xs'
                            : 'border-[#d9cdc4] bg-white hover:border-[#1c1713]'
                        }`}
                        aria-label={`Mark ${step.title} as ${isChecked ? 'pending' : 'complete'}`}
                      >
                        {isChecked && <i className="fa-solid fa-check text-xs font-black" />}
                      </button>

                      <div className="flex-1 min-w-0">

                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4">
                          <label
                            onClick={() => toggleStep(step.id)}
                            className={`text-base sm:text-lg font-bold cursor-pointer transition select-none ${
                              isChecked ? 'text-[#8a807a] line-through' : 'text-[#1c1713]'
                            }`}
                          >
                            {step.title}
                          </label>

                          <Link
                            href={step.link}
                            className="text-xs sm:text-sm font-bold bg-[#1c1713] text-white hover:bg-[#b0875a] px-3 py-1.5 rounded-full transition flex items-center gap-1.5 shrink-0 self-start sm:self-center shadow-xs"
                          >
                            <span>Open Screen</span>
                            <i className="fa-solid fa-arrow-up-right-from-square text-[10px]" />
                          </Link>
                        </div>

                        <div className="mt-2 flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center gap-1.5 rounded-md bg-[#f2ede8] px-2.5 py-1 text-xs font-bold text-[#1c1713] border border-[#e4dacd]">
                            <i className="fa-solid fa-location-dot text-[#b0875a] text-[11px]" />
                            <span>Where:</span>
                            <span className="font-semibold text-[#544b46]">{step.page}</span>
                          </span>
                          <span className="inline-flex items-center gap-1.5 rounded-md bg-[#eef3f7] px-2.5 py-1 text-xs font-bold text-[#2d526e] border border-[#d3e0eb]">
                            <i className="fa-solid fa-display text-[11px]" />
                            <span>Viewport:</span>
                            <span className="font-semibold">{step.viewport}</span>
                          </span>
                        </div>

                        <p className="text-sm text-[#4d4541] mt-2.5 leading-relaxed">
                          {step.description}
                        </p>

                        <div className="mt-3.5 space-y-2 rounded-2xl bg-white border border-[#efe4dc] p-4 text-xs sm:text-sm shadow-2xs">

                          {step.action && (
                            <div className="flex items-start gap-2.5 text-[#3d3734] leading-relaxed">
                              <span className="font-bold text-[#1c1713] shrink-0 flex items-center gap-1.5">
                                <i className="fa-solid fa-hand-pointer text-[#b0875a] text-xs" />
                                Action:
                              </span>
                              <span>{step.action}</span>
                            </div>
                          )}

                          {step.expectedBehaviour && (
                            <div className="flex items-start gap-2.5 text-[#3d3734] leading-relaxed pt-2 border-t border-[#f4eee8]">
                              <span className="font-bold text-[#1c1713] shrink-0 flex items-center gap-1.5">
                                <i className="fa-solid fa-eye text-[#3b6d91] text-xs" />
                                What to See:
                              </span>
                              <span className="font-medium text-[#2d2825]">{step.expectedBehaviour}</span>
                            </div>
                          )}

                          <div className="flex items-start gap-2.5 text-[#2b4c34] leading-relaxed pt-2 border-t border-[#f4eee8]">
                            <span className="font-bold text-[#20452a] shrink-0 flex items-center gap-1.5">
                              <i className="fa-solid fa-circle-check text-[#5a8a6a] text-xs" />
                              Pass Criteria:
                            </span>
                            <span>{step.criteria}</span>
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
    </PageShell>
  )
}
