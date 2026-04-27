import { useState } from 'react'
import ControlItem from './ControlItem'
import { calcDomainScore } from '../data/index'

function ScoreBadge({ score }) {
  const color = score >= 75 ? 'text-emerald-400' : score >= 40 ? 'text-amber-400' : 'text-red-400'
  return <span className={`text-sm font-bold ${color}`}>{score}%</span>
}

export default function DomainAccordion({ domain, frameworkColor, onStatusChange, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen)
  const stats = calcDomainScore(domain)
  const total = domain.controls.length

  return (
    <div className="border border-slate-700/50 rounded-xl overflow-hidden mb-3">
      <button
        className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-slate-800/60 transition-colors"
        onClick={() => setOpen(o => !o)}
      >
        <div className="w-1 h-8 rounded-full shrink-0" style={{ backgroundColor: frameworkColor }} />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-mono text-slate-500">{domain.code}</span>
            <span className="text-sm font-semibold text-slate-200">{domain.name}</span>
          </div>
          <div className="flex items-center gap-3 mt-1">
            <div className="flex-1 h-1.5 bg-slate-700 rounded-full overflow-hidden max-w-[180px]">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${stats.score}%`,
                  backgroundColor: stats.score >= 75 ? '#10b981' : stats.score >= 40 ? '#f59e0b' : '#ef4444',
                }}
              />
            </div>
            <ScoreBadge score={stats.score} />
            <span className="text-xs text-slate-500">{stats.implemented}/{total} done</span>
          </div>
        </div>
        <svg
          className={`w-4 h-4 text-slate-500 shrink-0 transition-transform ${open ? 'rotate-180' : ''}`}
          fill="none" viewBox="0 0 24 24" stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open && (
        <div className="border-t border-slate-700/50 divide-y divide-slate-800/60">
          {domain.controls.map(control => (
            <ControlItem
              key={control.id}
              control={control}
              onStatusChange={onStatusChange}
            />
          ))}
        </div>
      )}
    </div>
  )
}
