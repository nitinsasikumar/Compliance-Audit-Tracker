import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

// Simulated historical trend data — would come from a backend in production
function generateTrend(currentScore, months = 6) {
  const data = []
  const monthNames = ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']
  const now = new Date()
  for (let i = months; i >= 0; i--) {
    const d = new Date(now)
    d.setMonth(d.getMonth() - i)
    const label = monthNames[d.getMonth()]
    const decay = i * (currentScore / (months + 4))
    data.push({ month: label, score: Math.max(0, Math.round(currentScore - decay + Math.random() * 3)) })
  }
  data[data.length - 1].score = currentScore
  return data
}

export default function TrendLineChart({ frameworks }) {
  const baseData = generateTrend(50, 6)
  const months = baseData.map(d => d.month)

  const data = months.map((month, i) => {
    const row = { month }
    for (const fw of frameworks) {
      const fwBase = generateTrend(20, 6)
      row[fw.shortName] = fwBase[i]?.score ?? 0
    }
    return row
  })

  return (
    <ResponsiveContainer width="100%" height={200}>
      <LineChart data={data} margin={{ top: 4, right: 20, left: 0, bottom: 4 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
        <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 11 }} />
        <YAxis domain={[0, 100]} tick={{ fill: '#64748b', fontSize: 11 }} tickFormatter={v => `${v}%`} />
        <Tooltip
          contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: 8, color: '#e2e8f0' }}
          formatter={(v) => [`${v}%`]}
        />
        <Legend wrapperStyle={{ color: '#94a3b8', fontSize: 12 }} />
        {frameworks.map(fw => (
          <Line
            key={fw.id}
            type="monotone"
            dataKey={fw.shortName}
            stroke={fw.color}
            strokeWidth={2}
            dot={{ fill: fw.color, r: 3 }}
            activeDot={{ r: 5 }}
          />
        ))}
      </LineChart>
    </ResponsiveContainer>
  )
}
