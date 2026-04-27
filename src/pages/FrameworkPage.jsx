import { useState } from 'react'
import DomainAccordion from '../components/DomainAccordion'
import DonutStatusChart from '../components/charts/DonutStatusChart'
import DomainBarChart from '../components/charts/DomainBarChart'
import GaugeChart from '../components/charts/GaugeChart'
import { calcScore, STATUS } from '../data/index'

export default function FrameworkPage({ framework, onStatusChange }) {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')
  const { score, implemented, inProgress, total } = calcScore(framework)

  const filteredDomains = framework.domains.map(domain => ({
    ...domain,
    controls: domain.controls.filter(c => {
      const matchSearch = search === '' || c.name.toLowerCase().includes(search.toLowerCase()) || c.id.toLowerCase().includes(search.toLowerCase())
      const matchFilter = filter === 'all' || c.status === filter
      return matchSearch && matchFilter
    }),
  })).filter(d => d.controls.length > 0)

  const notStarted = total - implemented - inProgress - framework.domains.flatMap(d => d.controls).filter(c => c.status === 'not_applicable').length

  return (
    <div className="space-y-6">
      <div className="flex items-start gap-4 flex-wrap">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: framework.color }} />
            <h1 className="text-2xl font-bold text-white">{framework.name}</h1>
          </div>
          <p className="text-slate-400 text-sm">{framework.description}</p>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: 'Total Controls', value: total, color: '#94a3b8' },
          { label: 'Implemented', value: implemented, color: '#10b981' },
          { label: 'In Progress', value: inProgress, color: '#f59e0b' },
          { label: 'Not Started', value: notStarted, color: '#ef4444' },
        ].map(s => (
          <div key={s.label} className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-4">
            <div className="text-xs text-slate-500">{s.label}</div>
            <div className="text-2xl font-bold mt-1" style={{ color: s.color }}>{s.value}</div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-5 flex flex-col items-center justify-center">
          <h3 className="text-sm font-semibold text-slate-300 mb-2 self-start">Overall Score</h3>
          <GaugeChart score={score} color={framework.color} size={180} />
        </div>
        <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-5">
          <h3 className="text-sm font-semibold text-slate-300 mb-2">Status Distribution</h3>
          <DonutStatusChart framework={framework} />
        </div>
        <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-5 lg:col-span-1">
          <h3 className="text-sm font-semibold text-slate-300 mb-2">Score by Domain</h3>
          <DomainBarChart framework={framework} />
        </div>
      </div>

      {/* Controls */}
      <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-5">
        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <input
            type="text"
            placeholder="Search controls…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="flex-1 bg-slate-900 border border-slate-600 rounded-lg px-3 py-2 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500"
          />
          <select
            value={filter}
            onChange={e => setFilter(e.target.value)}
            className="bg-slate-900 border border-slate-600 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-blue-500"
          >
            <option value="all">All statuses</option>
            {Object.entries(STATUS).map(([k, v]) => (
              <option key={k} value={k}>{v.label}</option>
            ))}
          </select>
        </div>

        <p className="text-xs text-slate-500 mb-4">Click the circle on any control to cycle its status: Not Started → In Progress → Implemented → N/A</p>

        {filteredDomains.length === 0 ? (
          <div className="text-center text-slate-500 py-8">No controls match your search</div>
        ) : (
          filteredDomains.map((domain, i) => (
            <DomainAccordion
              key={domain.id}
              domain={domain}
              frameworkColor={framework.color}
              onStatusChange={onStatusChange}
              defaultOpen={i === 0}
            />
          ))
        )}
      </div>
    </div>
  )
}
