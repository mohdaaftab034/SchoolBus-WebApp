'use client'

import { useEffect, useState } from 'react'
import { Users, Bus as BusIcon, UserCheck, UserX, Clock, AlertTriangle, Info } from 'lucide-react'
import DashboardMap from '@/components/dashboard/dashboard-map'
import { MetricCard } from '@/components/metric-card'
import { StatusBadge } from '@/components/status-badge'
import { buses, alerts, getTodayStats, getDriverByBusId } from '@/data/mock-data'
import { getGreeting, getTodayDate, formatRelativeTime } from '@/lib/format'
import { getAlertTypeColor } from '@/lib/status'
import { cn } from '@/lib/utils'

export default function DashboardPage() {
  const [stats, setStats] = useState(getTodayStats())
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date())
      setStats(getTodayStats())
    }, 30000)
    return () => clearInterval(interval)
  }, [])

  const activeBuses = buses.filter(b => b.status === 'active' || b.status === 'delayed')

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl sm:text-2xl font-semibold text-foreground">
            {getGreeting()}, Admin
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground">{getTodayDate()}</p>
        </div>
        <div className="w-fit flex items-center gap-2 px-3 py-1.5 bg-success/10 text-success rounded-full text-sm font-medium">
          <span className="w-2 h-2 bg-success rounded-full animate-pulse"></span>
          {stats.activeBuses} buses live
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <MetricCard
          title="Total Students"
          value={stats.totalStudents}
          icon={Users}
          description="Enrolled in bus service"
        />
        <MetricCard
          title="On Bus Now"
          value={stats.onBus}
          icon={BusIcon}
          description="Currently in transit"
        />
        <MetricCard
          title="Picked Up Today"
          value={stats.pickedUp}
          icon={UserCheck}
          description={`${Math.round((stats.pickedUp / stats.totalStudents) * 100)}% completion`}
        />
        <MetricCard
          title="Absent Today"
          value={stats.absent}
          icon={UserX}
          description="Marked absent"
        />
      </div>

      {/* Map and Bus Status */}
      <div className="flex flex-col xl:flex-row gap-6">
        {/* Live Map */}
        <div className="flex-1">
          <div className="bg-card rounded-lg border border-border overflow-hidden">
            <div className="px-4 py-3 border-b border-border">
              <h2 className="font-semibold text-foreground">Live Bus Tracking</h2>
            </div>
            <div className="h-72 sm:h-80 lg:h-96">
              <DashboardMap buses={activeBuses} />
            </div>
          </div>
        </div>

        {/* Bus Status List */}
        <div className="w-full xl:w-70 shrink-0">
          <div className="bg-card rounded-lg border border-border h-full">
            <div className="px-4 py-3 border-b border-border">
              <h2 className="font-semibold text-foreground">Bus Status</h2>
            </div>
            <div className="p-2 space-y-2 max-h-72 xl:max-h-87.5 overflow-y-auto">
              {buses.map(bus => {
                const driver = getDriverByBusId(bus.id)
                return (
                  <div 
                    key={bus.id}
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-accent transition-colors"
                  >
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-foreground">{bus.busNumber}</p>
                      <p className="text-sm text-muted-foreground truncate">
                        {driver?.name || 'No driver'}
                      </p>
                    </div>
                    <div className="text-right">
                      <StatusBadge status={bus.status} type="bus" />
                      <p className="text-xs text-muted-foreground mt-1">
                        {bus.studentCount} students
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Recent Alerts */}
      <div className="bg-card rounded-lg border border-border">
        <div className="px-4 py-3 border-b border-border">
          <h2 className="font-semibold text-foreground">Recent Alerts</h2>
        </div>
        <div className="p-4 space-y-3">
          {alerts.length === 0 ? (
            <p className="text-muted-foreground text-center py-4">No alerts today</p>
          ) : (
            alerts.map(alert => (
              <div 
                key={alert.id}
                className={cn(
                  'flex items-start gap-3 p-3 rounded-lg border',
                  getAlertTypeColor(alert.type)
                )}
              >
                {alert.type === 'delay' && <Clock className="h-5 w-5 mt-0.5" />}
                {alert.type === 'sos' && <AlertTriangle className="h-5 w-5 mt-0.5" />}
                {alert.type === 'info' && <Info className="h-5 w-5 mt-0.5" />}
                {alert.type === 'geofence' && <Info className="h-5 w-5 mt-0.5" />}
                <div className="flex-1">
                  <p className="text-sm font-medium">{alert.message}</p>
                  <p className="text-xs opacity-70 mt-1">
                    {formatRelativeTime(alert.timestamp)}
                  </p>
                </div>
                {alert.resolved && (
                  <span className="text-xs bg-success/20 text-success px-2 py-0.5 rounded">
                    Resolved
                  </span>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
