import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts'

const COLORS = {
  'Implemented': '#10b981',
  'In Progress': '#f59e0b',
  'Not Started': '#ef4444',
  'N/A': '#64748b',
}

export default function DonutStatusChart({ framework }) {
  let implemented = 0, inProgress = 0, notStarted = 0, na = 0
  for (const domain of framework.domains) {
    for (const c of domain.controls) {
      if (c.status === 'implemented') implemented++
      else if (c.status === 'in_progress') inProgress++
      else if (c.status === 'not_applicable') na++
      else notStarted++
    }
  }

  const data = [
    { name: 'Implemented', value: implemented },
    { name: 'In Progress', value: inProgress },
    { name: 'Not Started', value: notStarted },
    { name: 'N/A', value: na },
  ].filter(d => d.value > 0)

  const total = implemented + inProgress + notStarted + na

  return (
    <div className="relative">
      <ResponsiveContainer width="100%" height={220}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={90}
            paddingAngle={3}
            dataKey="value"
          >
            {data.map((entry) => (
              <Cell key={entry.name} fill={COLORS[entry.name]} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: 8, color: '#e2e8f0' }}
            formatter={(v, n) => [`${v} controls (${Math.round((v / total) * 100)}%)`, n]}
          />
          <Legend wrapperStyle={{ color: '#94a3b8', fontSize: 12 }} />
        </PieChart>
      </ResponsiveContainer>
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none" style={{ top: '-8px' }}>
        <span className="text-2xl font-bold text-white">{total}</span>
        <span className="text-xs text-slate-400">controls</span>
      </div>
    </div>
  )
}
