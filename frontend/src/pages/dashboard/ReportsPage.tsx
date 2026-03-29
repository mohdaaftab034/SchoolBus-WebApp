'use client'

import { useState } from 'react'
import { Calendar, FileText, Clock, Bell, Users } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { weeklyPickupData } from '@/data/mock-data'
import { Bar, BarChart, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts'
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart'

const reportTypes = [
  {
    id: 'daily-attendance',
    title: 'Daily Attendance',
    description: 'View daily student pickup and dropoff records',
    icon: Users
  },
  {
    id: 'trip-history',
    title: 'Trip History',
    description: 'Complete history of all bus trips',
    icon: Clock
  },
  {
    id: 'notification-logs',
    title: 'Notification Logs',
    description: 'All notifications sent to parents',
    icon: Bell
  },
  {
    id: 'driver-performance',
    title: 'Driver Performance',
    description: 'Driver punctuality and performance metrics',
    icon: FileText
  }
]

const chartConfig = {
  pickups: {
    label: "Pickups",
    color: "#185FA5",
  },
}

export default function ReportsPage() {
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')

  const handleGenerateReport = (reportId: string) => {
    // In a real app, this would generate/download the report
    alert(`Generating ${reportId} report from ${startDate || 'start'} to ${endDate || 'end'}`)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-xl sm:text-2xl font-semibold text-foreground">Reports</h1>
        <p className="text-sm sm:text-base text-muted-foreground">Generate and view analytics reports</p>
      </div>

      {/* Date Range Picker */}
      <div className="bg-card rounded-lg border border-border p-4">
        <div className="flex flex-col sm:flex-row sm:flex-wrap lg:flex-nowrap items-stretch sm:items-end gap-4">
          <div className="space-y-2">
            <Label htmlFor="startDate">Start Date</Label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                id="startDate"
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="pl-9 h-10 w-full sm:w-45"
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="endDate">End Date</Label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                id="endDate"
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="pl-9 h-10 w-full sm:w-45"
              />
            </div>
          </div>
          <Button variant="outline" className="w-full sm:w-auto">
            Apply Filter
          </Button>
        </div>
      </div>

      {/* Report Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {reportTypes.map(report => (
          <div
            key={report.id}
            className="bg-card rounded-lg border border-border p-4 hover:border-primary/50 transition-colors"
          >
            <div className="flex items-start gap-4">
              <div className="p-2 rounded-lg bg-primary/10">
                <report.icon className="h-5 w-5 text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="font-medium text-foreground">{report.title}</h3>
                <p className="text-sm text-muted-foreground mt-1">{report.description}</p>
                <Button 
                  variant="link" 
                  className="px-0 mt-2 h-auto text-primary"
                  onClick={() => handleGenerateReport(report.id)}
                >
                  Generate Report
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Weekly Pickups Chart */}
      <div className="bg-card rounded-lg border border-border p-4">
        <h3 className="font-medium text-foreground mb-4">Pickups This Week</h3>
        <ChartContainer config={chartConfig} className="h-64 sm:h-75 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={weeklyPickupData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E0DDD6" />
              <XAxis 
                dataKey="day" 
                tickLine={false} 
                axisLine={false}
                tick={{ fill: '#888780', fontSize: 12 }}
              />
              <YAxis 
                tickLine={false} 
                axisLine={false}
                tick={{ fill: '#888780', fontSize: 12 }}
              />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar 
                dataKey="pickups" 
                fill="var(--color-pickups)" 
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </div>
    </div>
  )
}
