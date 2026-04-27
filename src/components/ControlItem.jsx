import { STATUS } from '../data/index'

const CYCLE = ['not_started', 'in_progress', 'implemented', 'not_applicable']

export default function ControlItem({ control, onStatusChange }) {
  const s = STATUS[control.status]

  const cycle = () => {
    const next = CYCLE[(CYCLE.indexOf(control.status) + 1) % CYCLE.length]
    onStatusChange(control.id, next)
  }

  return (
    <div className="flex items-start gap-3 py-2 px-3 rounded-lg hover:bg-slate-800/60 group transition-colors">
      <button
        onClick={cycle}
        title="Click to change status"
        className={`mt-0.5 shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${s.border} ${s.bg}`}
        style={{ borderColor: STATUS[control.status].color }}
      >
        {control.status === 'implemented' && (
          <svg className="w-3 h-3" viewBox="0 0 12 12" fill="none">
            <path d="M2 6l3 3 5-5" stroke="#10b981" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
        {control.status === 'in_progress' && (
          <div className="w-2 h-2 rounded-full bg-amber-400" />
        )}
        {control.status === 'not_applicable' && (
          <svg className="w-3 h-3" viewBox="0 0 12 12" fill="none">
            <path d="M3 6h6" stroke="#64748b" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        )}
      </button>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs font-mono text-slate-500">{control.id}</span>
          <span className={`text-[10px] px-1.5 py-0.5 rounded ${s.bg} ${s.text} ${s.border} border`}>
            {s.label}
          </span>
        </div>
        <p className="text-sm text-slate-300 mt-0.5 leading-snug">{control.name}</p>
      </div>
    </div>
  )
}
