export type BusStatus = 'active' | 'idle' | 'delayed' | 'completed'
export type StudentStatus = 'pending' | 'picked-up' | 'dropped-off' | 'absent'
export type AlertType = 'delay' | 'sos' | 'geofence' | 'speed' | 'info'

export function getBusStatusColor(status: BusStatus): string {
  switch (status) {
    case 'active':
      return 'bg-success text-success-foreground'
    case 'idle':
      return 'bg-muted text-muted-foreground'
    case 'delayed':
      return 'bg-warning text-warning-foreground'
    case 'completed':
      return 'bg-primary text-primary-foreground'
    default:
      return 'bg-muted text-muted-foreground'
  }
}

export function getBusStatusDot(status: BusStatus): string {
  switch (status) {
    case 'active':
      return 'bg-success'
    case 'idle':
      return 'bg-muted-foreground'
    case 'delayed':
      return 'bg-warning'
    case 'completed':
      return 'bg-primary'
    default:
      return 'bg-muted-foreground'
  }
}

export function getStudentStatusColor(status: StudentStatus): string {
  switch (status) {
    case 'pending':
      return 'bg-muted text-muted-foreground'
    case 'picked-up':
      return 'bg-success text-success-foreground'
    case 'dropped-off':
      return 'bg-primary text-primary-foreground'
    case 'absent':
      return 'bg-destructive text-destructive-foreground'
    default:
      return 'bg-muted text-muted-foreground'
  }
}

export function getAlertTypeColor(type: AlertType): string {
  switch (type) {
    case 'sos':
      return 'border-destructive bg-destructive/10 text-destructive'
    case 'delay':
      return 'border-warning bg-warning/10 text-warning'
    case 'geofence':
      return 'border-primary bg-primary/10 text-primary'
    case 'speed':
      return 'border-warning bg-warning/10 text-warning'
    case 'info':
      return 'border-success bg-success/10 text-success'
    default:
      return 'border-muted bg-muted text-muted-foreground'
  }
}

export function getAlertIcon(type: AlertType): string {
  switch (type) {
    case 'sos':
      return 'AlertTriangle'
    case 'delay':
      return 'Clock'
    case 'geofence':
      return 'MapPin'
    case 'speed':
      return 'Gauge'
    case 'info':
      return 'Info'
    default:
      return 'Bell'
  }
}
