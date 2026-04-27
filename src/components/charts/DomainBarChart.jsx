import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import { calcDomainScore } from '../../data/index'

function scoreColor(score) {
  if (score >= 75) return '#10b981'
  if (score >= 40) return '#f59e0b'
  return '#ef4444'
}

export default function DomainBarChart({ framework }) {
  const data = framework.domains.map(domain => {
    const { score } = calcDomainScore(domain)
    return {
      name: domain.name.length > 20 ? domain.name.slice(0, 20) + '…' : domain.name,
      score,
      code: domain.code,
    }
  })

  return (
    <ResponsiveContainer width="100%" height={Math.max(260, data.length * 36)}>
      <BarChart data={data} layout="vertical" margin={{ top: 4, right: 40, left: 4, bottom: 4 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" horizontal={false} />
        <XAxis type="number" domain={[0, 100]} tick={{ fill: '#64748b', fontSize: 11 }} tickFormatter={v => `${v}%`} />
        <YAxis
          type="category"
          dataKey="name"
          width={160}
          tick={{ fill: '#94a3b8', fontSize: 11 }}
        />
        <Tooltip
          contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: 8, color: '#e2e8f0' }}
          formatter={(v) => [`${v}%`, 'Compliance Score']}
        />
        <Bar dataKey="score" radius={[0, 4, 4, 0]} maxBarSize={24}>
          {data.map((entry, i) => (
            <Cell key={i} fill={scoreColor(entry.score)} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}
