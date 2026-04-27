import GaugeChart from '../components/charts/GaugeChart'
import RadarComplianceChart from '../components/charts/RadarComplianceChart'
import OverallBarChart from '../components/charts/OverallBarChart'
import HeatMap from '../components/charts/HeatMap'
import TrendLineChart from '../components/charts/TrendLineChart'
import { calcScore, STATUS } from '../data/index'

function StatCard({ label, value, sub, color }) {
  return (
    <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-4">
      <div className="text-xs text-slate-500 mb-1">{label}</div>
      <div className="text-2xl font-bold" style={{ color }}>{value}</div>
      {sub && <div className="text-xs text-slate-500 mt-1">{sub}</div>}
    </div>
  )
}

export default function Dashboard({ frameworks }) {
  const scores = frameworks.map(fw => ({ ...calcScore(fw), ...fw }))
  const totalControls = scores.reduce((a, s) => a + s.total, 0)
  const totalImplemented = scores.reduce((a, s) => a + s.implemented, 0)
  const totalInProgress = scores.reduce((a, s) => a + s.inProgress, 0)
  const avgScore = Math.round(scores.reduce((a, s) => a + s.score, 0) / scores.length)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white mb-1">Compliance Dashboard</h1>
        <p className="text-slate-400 text-sm">Overall compliance posture across ISO 27001, PCI-DSS, and NIS2</p>
      </div>

      {/* Top stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <StatCard label="Average Score" value={`${avgScore}%`} color={avgScore >= 75 ? '#10b981' : avgScore >= 40 ? '#f59e0b' : '#ef4444'} sub="across all frameworks" />
        <StatCard label="Total Controls" value={totalControls} color="#94a3b8" sub="across 3 frameworks" />
        <StatCard label="Implemented" value={totalImplemented} color="#10b981" sub={`${Math.round((totalImplemented / totalControls) * 100)}% complete`} />
        <StatCard label="In Progress" value={totalInProgress} color="#f59e0b" sub={`${Math.round((totalInProgress / totalControls) * 100)}% of total`} />
      </div>

      {/* Gauges */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {scores.map(fw => (
          <div key={fw.id} className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-5 flex flex-col items-center">
            <div className="text-sm font-semibold mb-1" style={{ color: fw.color }}>{fw.shortName}</div>
            <GaugeChart score={fw.score} color={fw.color} size={160} />
            <div className="mt-2 grid grid-cols-3 gap-2 w-full text-center">
              <div>
                <div className="text-lg font-bold text-emerald-400">{fw.implemented}</div>
                <div className="text-[10px] text-slate-500">Done</div>
              </div>
              <div>
                <div className="text-lg font-bold text-amber-400">{fw.inProgress}</div>
                <div className="text-[10px] text-slate-500">In Progress</div>
              </div>
              <div>
                <div className="text-lg font-bold text-slate-400">{fw.total}</div>
                <div className="text-[10px] text-slate-500">Total</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-5">
          <h3 className="text-sm font-semibold text-slate-300 mb-3">Compliance Score by Framework</h3>
          <OverallBarChart frameworks={frameworks} />
        </div>
        <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-5">
          <h3 className="text-sm font-semibold text-slate-300 mb-3">Domain Coverage Radar</h3>
          <RadarComplianceChart frameworks={frameworks} />
        </div>
      </div>

      {/* Heat map */}
      <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-5">
        <h3 className="text-sm font-semibold text-slate-300 mb-4">Control Domain Heat Map</h3>
        <HeatMap frameworks={frameworks} />
      </div>

      {/* Trend */}
      <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-5">
        <h3 className="text-sm font-semibold text-slate-300 mb-1">Compliance Trend (Simulated)</h3>
        <p className="text-xs text-slate-500 mb-3">Connect to a backend to track real historical progress</p>
        <TrendLineChart frameworks={frameworks} />
      </div>
    </div>
  )
}
