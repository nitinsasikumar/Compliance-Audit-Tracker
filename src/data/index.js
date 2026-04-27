export { iso27001 } from './iso27001'
export { pcidss } from './pcidss'
export { nis2 } from './nis2'

export const STATUS = {
  not_started: { label: 'Not Started', color: '#ef4444', bg: 'bg-red-500/20', text: 'text-red-400', border: 'border-red-500/30' },
  in_progress: { label: 'In Progress', color: '#f59e0b', bg: 'bg-amber-500/20', text: 'text-amber-400', border: 'border-amber-500/30' },
  implemented: { label: 'Implemented', color: '#10b981', bg: 'bg-emerald-500/20', text: 'text-emerald-400', border: 'border-emerald-500/30' },
  not_applicable: { label: 'N/A', color: '#64748b', bg: 'bg-slate-500/20', text: 'text-slate-400', border: 'border-slate-500/30' },
}

export function calcScore(framework) {
  let implemented = 0, inProgress = 0, total = 0
  for (const domain of framework.domains) {
    for (const control of domain.controls) {
      total++
      if (control.status === 'implemented') implemented++
      else if (control.status === 'in_progress') inProgress++
    }
  }
  const score = total === 0 ? 0 : Math.round(((implemented + inProgress * 0.5) / total) * 100)
  return { implemented, inProgress, total, score }
}

export function calcDomainScore(domain) {
  let implemented = 0, inProgress = 0, notApplicable = 0, total = domain.controls.length
  for (const control of domain.controls) {
    if (control.status === 'implemented') implemented++
    else if (control.status === 'in_progress') inProgress++
    else if (control.status === 'not_applicable') notApplicable++
  }
  const effective = total - notApplicable
  const score = effective === 0 ? 100 : Math.round(((implemented + inProgress * 0.5) / effective) * 100)
  return { implemented, inProgress, notApplicable, notStarted: total - implemented - inProgress - notApplicable, total, score }
}
