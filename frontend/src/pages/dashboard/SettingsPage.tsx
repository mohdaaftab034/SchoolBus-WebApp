'use client'

import { useState } from 'react'
import { Building, Bell, Shield, Globe } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { school } from '@/data/mock-data'
import { toast } from 'sonner'

export default function SettingsPage() {
  const [schoolData, setSchoolData] = useState({
    name: school.name,
    city: school.city,
    state: school.state,
    phone: school.phone,
    email: school.email
  })

  const [notifications, setNotifications] = useState({
    pickupAlerts: true,
    dropoffAlerts: true,
    delayAlerts: true,
    sosAlerts: true,
    dailyReport: false
  })

  const handleSaveSchool = () => {
    toast.success('School information updated')
  }

  const handleSaveNotifications = () => {
    toast.success('Notification preferences saved')
  }

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header */}
      <div>
        <h1 className="text-xl sm:text-2xl font-semibold text-foreground">Settings</h1>
        <p className="text-sm sm:text-base text-muted-foreground">Manage your school and account settings</p>
      </div>

      {/* School Information */}
      <div className="bg-card rounded-lg border border-border">
        <div className="flex items-center gap-3 px-4 py-3 border-b border-border">
          <Building className="h-5 w-5 text-primary" />
          <h2 className="font-semibold text-foreground">School Information</h2>
        </div>
        <div className="p-4 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="schoolName">School Name</Label>
              <Input
                id="schoolName"
                value={schoolData.name}
                onChange={(e) => setSchoolData(prev => ({ ...prev, name: e.target.value }))}
                className="h-10"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={schoolData.email}
                onChange={(e) => setSchoolData(prev => ({ ...prev, email: e.target.value }))}
                className="h-10"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="city">City</Label>
              <Input
                id="city"
                value={schoolData.city}
                onChange={(e) => setSchoolData(prev => ({ ...prev, city: e.target.value }))}
                className="h-10"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="state">State</Label>
              <Input
                id="state"
                value={schoolData.state}
                onChange={(e) => setSchoolData(prev => ({ ...prev, state: e.target.value }))}
                className="h-10"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone</Label>
              <Input
                id="phone"
                value={schoolData.phone}
                onChange={(e) => setSchoolData(prev => ({ ...prev, phone: e.target.value }))}
                className="h-10"
              />
            </div>
          </div>
          <div className="pt-2">
            <Button onClick={handleSaveSchool}>Save Changes</Button>
          </div>
        </div>
      </div>

      {/* Notification Preferences */}
      <div className="bg-card rounded-lg border border-border">
        <div className="flex items-center gap-3 px-4 py-3 border-b border-border">
          <Bell className="h-5 w-5 text-primary" />
          <h2 className="font-semibold text-foreground">Notification Preferences</h2>
        </div>
        <div className="p-4 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-foreground">Pickup Alerts</p>
              <p className="text-sm text-muted-foreground">Notify when students are picked up</p>
            </div>
            <Switch
              checked={notifications.pickupAlerts}
              onCheckedChange={(checked) => 
                setNotifications(prev => ({ ...prev, pickupAlerts: checked }))
              }
            />
          </div>
          <div className="flex items-start sm:items-center justify-between gap-4">
            <div>
              <p className="font-medium text-foreground">Drop-off Alerts</p>
              <p className="text-sm text-muted-foreground">Notify when students are dropped off</p>
            </div>
            <Switch
              checked={notifications.dropoffAlerts}
              onCheckedChange={(checked) => 
                setNotifications(prev => ({ ...prev, dropoffAlerts: checked }))
              }
            />
          </div>
          <div className="flex items-start sm:items-center justify-between gap-4">
            <div>
              <p className="font-medium text-foreground">Delay Alerts</p>
              <p className="text-sm text-muted-foreground">Notify when buses are running late</p>
            </div>
            <Switch
              checked={notifications.delayAlerts}
              onCheckedChange={(checked) => 
                setNotifications(prev => ({ ...prev, delayAlerts: checked }))
              }
            />
          </div>
          <div className="flex items-start sm:items-center justify-between gap-4">
            <div>
              <p className="font-medium text-foreground">SOS Alerts</p>
              <p className="text-sm text-muted-foreground">Immediate notification for emergencies</p>
            </div>
            <Switch
              checked={notifications.sosAlerts}
              onCheckedChange={(checked) => 
                setNotifications(prev => ({ ...prev, sosAlerts: checked }))
              }
            />
          </div>
          <div className="flex items-start sm:items-center justify-between gap-4">
            <div>
              <p className="font-medium text-foreground">Daily Report</p>
              <p className="text-sm text-muted-foreground">Receive daily summary via email</p>
            </div>
            <Switch
              checked={notifications.dailyReport}
              onCheckedChange={(checked) => 
                setNotifications(prev => ({ ...prev, dailyReport: checked }))
              }
            />
          </div>
          <div className="pt-2">
            <Button onClick={handleSaveNotifications}>Save Preferences</Button>
          </div>
        </div>
      </div>

      {/* Security */}
      <div className="bg-card rounded-lg border border-border">
        <div className="flex items-center gap-3 px-4 py-3 border-b border-border">
          <Shield className="h-5 w-5 text-primary" />
          <h2 className="font-semibold text-foreground">Security</h2>
        </div>
        <div className="p-4 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <p className="font-medium text-foreground">Change Password</p>
              <p className="text-sm text-muted-foreground">Update your account password</p>
            </div>
            <Button variant="outline" size="sm" className="w-full sm:w-auto">Change</Button>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <p className="font-medium text-foreground">Two-Factor Authentication</p>
              <p className="text-sm text-muted-foreground">Add an extra layer of security</p>
            </div>
            <Button variant="outline" size="sm" className="w-full sm:w-auto">Enable</Button>
          </div>
        </div>
      </div>

      {/* API Access */}
      <div className="bg-card rounded-lg border border-border">
        <div className="flex items-center gap-3 px-4 py-3 border-b border-border">
          <Globe className="h-5 w-5 text-primary" />
          <h2 className="font-semibold text-foreground">API Access</h2>
        </div>
        <div className="p-4">
          <p className="text-sm text-muted-foreground mb-4">
            Generate API keys to integrate SafeRoute with your existing systems.
          </p>
          <Button variant="outline" className="w-full sm:w-auto">Generate API Key</Button>
        </div>
      </div>
    </div>
  )
}
