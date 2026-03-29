import { cn } from '@/lib/utils'
import { getBusStatusColor, getStudentStatusColor, type BusStatus, type StudentStatus } from '@/lib/status'

interface StatusBadgeProps {
  status: BusStatus | StudentStatus
  type?: 'bus' | 'student'
  className?: string
}

export function StatusBadge({ status, type = 'bus', className }: StatusBadgeProps) {
  const colorClass = type === 'bus' 
    ? getBusStatusColor(status as BusStatus) 
    : getStudentStatusColor(status as StudentStatus)
  
  const label = status.split('-').map(word => 
    word.charAt(0).toUpperCase() + word.slice(1)
  ).join(' ')

  return (
    <span 
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium capitalize',
        colorClass,
        className
      )}
    >
      {label}
    </span>
  )
}
