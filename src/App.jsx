import { useState, useCallback } from 'react'
import { iso27001, pcidss, nis2, calcScore } from './data/index'
import Dashboard from './pages/Dashboard'
import FrameworkPage from './pages/FrameworkPage'
import GaugeChart from './components/charts/GaugeChart'

const STORAGE_KEY = 'compliance-audit-v1'

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) return JSON.parse(saved)
  } catch {}
  return null
}

function applyState(frameworks, saved) {
  if (!saved) return frameworks
  return frameworks.map(fw => ({
    ...fw,
    domains: fw.domains.map(domain => ({
      ...domain,
      controls: domain.controls.map(control => ({
        ...control,
        status: saved?.[fw.id]?.[control.id] ?? control.status,
      })),
    })),
  }))
}

function extractState(frameworks) {
  const state = {}
  for (const fw of frameworks) {
    state[fw.id] = {}
    for (const domain of fw.domains)
      for (const control of domain.controls)
        state[fw.id][control.id] = control.status
  }
  return state
}

const INITIAL = applyState([iso27001, pcidss, nis2], loadState())

export default function App() {
  const [frameworks, setFrameworks] = useState(INITIAL)
  const [page, setPage] = useState('dashboard')

  const onStatusChange = useCallback((frameworkId, controlId, newStatus) => {
    setFrameworks(prev => {
      const next = prev.map(fw => {
        if (fw.id !== frameworkId) return fw
        return {
          ...fw,
          domains: fw.domains.map(domain => ({
            ...domain,
            controls: domain.controls.map(c => c.id === controlId ? { ...c, status: newStatus } : c),
          })),
        }
      })
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(extractState(next))) } catch {}
      return next
    })
  }, [])

  const currentFramework = frameworks.find(fw => fw.id === page)

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '▦' },
    ...frameworks.map(fw => ({ id: fw.id, label: fw.shortName, icon: '⬡', color: fw.color })),
  ]

  return (
    <div className="min-h-screen bg-slate-900 flex">
      {/* Sidebar */}
      <aside className="w-56 shrink-0 bg-slate-950 border-r border-slate-800 flex flex-col">
        <div className="px-4 py-5 border-b border-slate-800">
          <div className="text-xs font-bold text-blue-400 tracking-widest uppercase mb-0.5">AuditShield</div>
          <div className="text-[10px] text-slate-500">Compliance Audit Platform</div>
        </div>

        <nav className="flex-1 px-2 py-4 space-y-1">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => setPage(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                page === item.id
                  ? 'bg-blue-600/20 text-blue-400 font-semibold'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
              }`}
            >
              <span className="text-base" style={item.color ? { color: item.color } : {}}>{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>

        {/* Sidebar scores */}
        <div className="px-3 py-4 border-t border-slate-800 space-y-2">
          {frameworks.map(fw => {
            const { score } = calcScore(fw)
            const color = score >= 75 ? '#10b981' : score >= 40 ? '#f59e0b' : '#ef4444'
            return (
              <div key={fw.id} className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: fw.color }} />
                <div className="flex-1 text-xs text-slate-500">{fw.shortName}</div>
                <div className="text-xs font-bold" style={{ color }}>{score}%</div>
                <div className="w-16 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full rounded-full transition-all" style={{ width: `${score}%`, backgroundColor: color }} />
                </div>
              </div>
            )
          })}
        </div>

        <div className="px-4 py-3 border-t border-slate-800">
          <div className="text-[10px] text-slate-600">Data saved locally in browser</div>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 min-w-0 overflow-auto">
        <div className="max-w-6xl mx-auto px-6 py-8">
          {page === 'dashboard' ? (
            <Dashboard frameworks={frameworks} />
          ) : currentFramework ? (
            <FrameworkPage
              framework={currentFramework}
              onStatusChange={(controlId, newStatus) => onStatusChange(currentFramework.id, controlId, newStatus)}
            />
          ) : null}
        </div>
      </main>
    </div>
  )
}
