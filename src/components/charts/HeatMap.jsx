import { calcDomainScore } from '../../data/index'

function cellColor(score) {
  if (score >= 80) return { bg: '#064e3b', border: '#10b981', text: '#6ee7b7' }
  if (score >= 60) return { bg: '#1a2e1a', border: '#22c55e', text: '#86efac' }
  if (score >= 40) return { bg: '#451a03', border: '#f59e0b', text: '#fcd34d' }
  if (score >= 20) return { bg: '#431407', border: '#f97316', text: '#fdba74' }
  return { bg: '#450a0a', border: '#ef4444', text: '#fca5a5' }
}

export default function HeatMap({ frameworks }) {
  return (
    <div className="space-y-3">
      {frameworks.map(fw => (
        <div key={fw.id}>
          <div className="text-xs font-semibold mb-2" style={{ color: fw.color }}>{fw.shortName}</div>
          <div className="flex flex-wrap gap-1.5">
            {fw.domains.map(domain => {
              const { score } = calcDomainScore(domain)
              const c = cellColor(score)
              return (
                <div
                  key={domain.id}
                  title={`${domain.name}: ${score}%`}
                  className="rounded px-2 py-1 text-xs font-medium cursor-default transition-transform hover:scale-105"
                  style={{
                    backgroundColor: c.bg,
                    border: `1px solid ${c.border}`,
                    color: c.text,
                    minWidth: 64,
                  }}
                >
                  <div className="truncate max-w-[80px] text-[10px]">{domain.code}</div>
                  <div className="font-bold">{score}%</div>
                </div>
              )
            })}
          </div>
        </div>
      ))}
      <div className="flex items-center gap-3 mt-3 flex-wrap">
        <span className="text-xs text-slate-500">Legend:</span>
        {[
          { label: '≥80%', bg: '#064e3b', border: '#10b981', text: '#6ee7b7' },
          { label: '60–79%', bg: '#1a2e1a', border: '#22c55e', text: '#86efac' },
          { label: '40–59%', bg: '#451a03', border: '#f59e0b', text: '#fcd34d' },
          { label: '20–39%', bg: '#431407', border: '#f97316', text: '#fdba74' },
          { label: '<20%', bg: '#450a0a', border: '#ef4444', text: '#fca5a5' },
        ].map(l => (
          <span key={l.label} className="text-[10px] px-2 py-0.5 rounded" style={{ backgroundColor: l.bg, border: `1px solid ${l.border}`, color: l.text }}>
            {l.label}
          </span>
        ))}
      </div>
    </div>
  )
}
