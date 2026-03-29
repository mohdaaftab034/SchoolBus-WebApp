'use client'

import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Check } from 'lucide-react'
import type { Student, Stop } from '@/data/mock-data'

interface StudentCardProps {
  student: Student
  stop?: Stop
  tripType: 'pickup' | 'dropoff'
  onAction: (studentId: string, action: 'pickup' | 'dropoff' | 'absent') => void
  actionTimestamp?: string
}

export function StudentCard({ 
  student, 
  stop, 
  tripType, 
  onAction,
  actionTimestamp 
}: StudentCardProps) {
  const isCompleted = student.status === 'picked-up' || student.status === 'dropped-off'
  const isAbsent = student.status === 'absent'

  const initials = student.name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()

  return (
    <div 
      className={cn(
        'flex items-center gap-3 rounded-lg border p-3 transition-colors',
        isCompleted && 'border-success bg-success/5',
        isAbsent && 'border-destructive bg-destructive/5 opacity-60',
        !isCompleted && !isAbsent && 'border-border bg-card'
      )}
    >
      <div 
        className={cn(
          'flex h-10 w-10 items-center justify-center rounded-full text-sm font-medium',
          isCompleted ? 'bg-success text-success-foreground' : 'bg-primary/10 text-primary'
        )}
      >
        {isCompleted ? <Check className="h-5 w-5" /> : initials}
      </div>

      <div className="flex-1 min-w-0">
        <p className="font-medium text-foreground truncate">{student.name}</p>
        <p className="text-sm text-muted-foreground truncate">
          {stop?.name || 'Unknown stop'}
        </p>
      </div>

      {isCompleted ? (
        <div className="text-right">
          <p className="text-xs font-medium text-success">
            {tripType === 'pickup' ? 'Picked Up' : 'Dropped Off'}
          </p>
          {actionTimestamp && (
            <p className="text-xs text-muted-foreground">{actionTimestamp}</p>
          )}
        </div>
      ) : isAbsent ? (
        <div className="text-right">
          <p className="text-xs font-medium text-destructive">Absent</p>
        </div>
      ) : (
        <div className="flex items-center gap-2">
          <button
            onClick={() => onAction(student.id, 'absent')}
            className="text-xs text-muted-foreground hover:text-foreground"
          >
            Absent
          </button>
          <Button
            size="sm"
            onClick={() => onAction(student.id, tripType)}
            className={cn(
              tripType === 'pickup' 
                ? 'bg-primary hover:bg-primary/90' 
                : 'bg-success hover:bg-success/90'
            )}
          >
            {tripType === 'pickup' ? 'Pick Up' : 'Drop Off'}
          </Button>
        </div>
      )}
    </div>
  )
}
