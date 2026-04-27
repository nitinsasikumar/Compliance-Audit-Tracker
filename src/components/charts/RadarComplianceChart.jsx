import { RadarChart, PolarGrid, PolarAngleAxis, Radar, Legend, ResponsiveContainer, Tooltip } from 'recharts'

export default function RadarComplianceChart({ frameworks }) {
  const data = frameworks[0].domains.slice(0, 8).map((_, i) => {
    const entry = { subject: '' }
    for (const fw of frameworks) {
      const domain = fw.domains[i % fw.domains.length]
      const total = domain.controls.length
      const implemented = domain.controls.filter(c => c.status === 'implemented').length
      const inProgress = domain.controls.filter(c => c.status === 'in_progress').length
      entry.subject = domain.name.split(' ').slice(0, 2).join(' ')
      entry[fw.shortName] = total === 0 ? 0 : Math.round(((implemented + inProgress * 0.5) / total) * 100)
    }
    return entry
  })

  const radarData = frameworks.map((fw, fwIdx) => {
    return fw.domains.map((domain, i) => {
      const total = domain.controls.length
      const implemented = domain.controls.filter(c => c.status === 'implemented').length
      const inProgress = domain.controls.filter(c => c.status === 'in_progress').length
      return {
        subject: domain.name.length > 18 ? domain.name.slice(0, 18) + '…' : domain.name,
        score: total === 0 ? 0 : Math.round(((implemented + inProgress * 0.5) / total) * 100),
        fw: fw.shortName,
        color: fw.color,
      }
    })
  })

  const combined = frameworks[0].domains.slice(0, 8).map((domain, i) => {
    const row = { subject: domain.name.length > 16 ? domain.name.slice(0, 16) + '…' : domain.name }
    for (const fw of frameworks) {
      const d = fw.domains[i % fw.domains.length]
      const total = d.controls.length
      const impl = d.controls.filter(c => c.status === 'implemented').length
      const prog = d.controls.filter(c => c.status === 'in_progress').length
      row[fw.shortName] = total === 0 ? 0 : Math.round(((impl + prog * 0.5) / total) * 100)
    }
    return row
  })

  return (
    <ResponsiveContainer width="100%" height={320}>
      <RadarChart data={combined} margin={{ top: 10, right: 30, bottom: 10, left: 30 }}>
        <PolarGrid stroke="#334155" />
        <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 11 }} />
        {frameworks.map(fw => (
          <Radar
            key={fw.id}
            name={fw.shortName}
            dataKey={fw.shortName}
            stroke={fw.color}
            fill={fw.color}
            fillOpacity={0.15}
            strokeWidth={2}
          />
        ))}
        <Legend wrapperStyle={{ color: '#94a3b8', fontSize: 12 }} />
        <Tooltip
          contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: 8, color: '#e2e8f0' }}
          formatter={(v) => [`${v}%`]}
        />
      </RadarChart>
    </ResponsiveContainer>
  )
}
