export default function GaugeChart({ score, color, size = 120 }) {
  const radius = 45
  const stroke = 8
  const circumference = Math.PI * radius
  const offset = circumference - (score / 100) * circumference
  const cx = size / 2
  const cy = size * 0.6

  const getColor = () => {
    if (score >= 75) return '#10b981'
    if (score >= 40) return '#f59e0b'
    return '#ef4444'
  }

  const arcColor = color || getColor()

  return (
    <svg width={size} height={size * 0.65} viewBox={`0 0 ${size} ${size * 0.65}`}>
      <path
        d={`M ${cx - radius} ${cy} A ${radius} ${radius} 0 0 1 ${cx + radius} ${cy}`}
        fill="none"
        stroke="#1e293b"
        strokeWidth={stroke}
        strokeLinecap="round"
      />
      <path
        d={`M ${cx - radius} ${cy} A ${radius} ${radius} 0 0 1 ${cx + radius} ${cy}`}
        fill="none"
        stroke={arcColor}
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        style={{ transition: 'stroke-dashoffset 0.8s ease' }}
      />
      <text x={cx} y={cy - 4} textAnchor="middle" fill="white" fontSize={size * 0.18} fontWeight="700">
        {score}%
      </text>
      <text x={cx} y={cy + 14} textAnchor="middle" fill="#64748b" fontSize={size * 0.1}>
        compliance
      </text>
    </svg>
  )
}
