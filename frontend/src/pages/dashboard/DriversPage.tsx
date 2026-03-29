'use client'

import { useState } from 'react'
import { Plus, Pencil } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Modal } from '@/components/modal'
import { StatusBadge } from '@/components/status-badge'
import { drivers as initialDrivers, buses, type Driver } from '@/data/mock-data'
import { toast } from 'sonner'

export default function DriversPage() {
  const [drivers, setDrivers] = useState(initialDrivers)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingDriver, setEditingDriver] = useState<Driver | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    licenseNumber: '',
    password: ''
  })

  const resetForm = () => {
    setFormData({
      name: '',
      phone: '',
      email: '',
      licenseNumber: '',
      password: ''
    })
    setEditingDriver(null)
  }

  const openAddModal = () => {
    resetForm()
    setIsModalOpen(true)
  }

  const openEditModal = (driver: Driver) => {
    setEditingDriver(driver)
    setFormData({
      name: driver.name,
      phone: driver.phone,
      email: driver.email,
      licenseNumber: driver.licenseNumber,
      password: ''
    })
    setIsModalOpen(true)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (editingDriver) {
      setDrivers(prev => prev.map(d => 
        d.id === editingDriver.id 
          ? { 
              ...d, 
              name: formData.name,
              phone: formData.phone,
              email: formData.email,
              licenseNumber: formData.licenseNumber
            }
          : d
      ))
      toast.success('Driver updated successfully')
    } else {
      const newDriver: Driver = {
        id: `driver-${Date.now()}`,
        name: formData.name,
        phone: formData.phone,
        email: formData.email,
        licenseNumber: formData.licenseNumber,
        busId: null,
        status: 'inactive'
      }
      setDrivers(prev => [...prev, newDriver])
      toast.success('Driver added successfully')
    }
    
    setIsModalOpen(false)
    resetForm()
  }

  const getDriverBus = (driverId: string) => {
    return buses.find(b => b.driverId === driverId)
  }

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase()
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl sm:text-2xl font-semibold text-foreground">Drivers</h1>
          <p className="text-sm sm:text-base text-muted-foreground">Manage your bus drivers</p>
        </div>
        <Button onClick={openAddModal} className="gap-2 w-full sm:w-auto">
          <Plus className="h-4 w-4" />
          Add Driver
        </Button>
      </div>

      {/* Driver Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {drivers.map(driver => {
          const bus = getDriverBus(driver.id)
          return (
            <div 
              key={driver.id}
              className="bg-card rounded-lg border border-border p-4"
            >
              <div className="flex items-start gap-4">
                {/* Avatar */}
                <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center text-lg font-semibold">
                  {getInitials(driver.name)}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-foreground truncate">{driver.name}</h3>
                  <p className="text-sm text-muted-foreground">{driver.phone}</p>
                </div>

                {/* Edit Button */}
                <button
                  onClick={() => openEditModal(driver)}
                  className="p-1.5 rounded hover:bg-accent text-muted-foreground hover:text-foreground"
                >
                  <Pencil className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-4 flex items-center justify-between">
                {bus ? (
                  <span className="text-sm px-2.5 py-1 bg-primary/10 text-primary rounded-full">
                    {bus.busNumber}
                  </span>
                ) : (
                  <span className="text-sm text-muted-foreground">No bus assigned</span>
                )}
                <StatusBadge 
                  status={driver.status === 'active' ? 'active' : 'idle'} 
                  type="bus" 
                />
              </div>

              <div className="mt-3 pt-3 border-t border-border text-sm text-muted-foreground">
                <p>License: {driver.licenseNumber}</p>
              </div>
            </div>
          )
        })}
      </div>

      {/* Add/Edit Modal */}
      <Modal
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
        title={editingDriver ? 'Edit Driver' : 'Add New Driver'}
        description={editingDriver ? 'Update driver details' : 'Add a new driver to your team'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name</Label>
            <Input
              id="name"
              placeholder="Rajesh Kumar"
              value={formData.name}
              onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              required
              className="h-10"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone">Phone Number</Label>
            <Input
              id="phone"
              type="tel"
              placeholder="+91 98765 43210"
              value={formData.phone}
              onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
              required
              className="h-10"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="driver@saferoute.in"
              value={formData.email}
              onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
              required
              className="h-10"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="licenseNumber">License Number</Label>
            <Input
              id="licenseNumber"
              placeholder="KA0120190012345"
              value={formData.licenseNumber}
              onChange={(e) => setFormData(prev => ({ ...prev, licenseNumber: e.target.value }))}
              required
              className="h-10"
            />
          </div>

          {!editingDriver && (
            <div className="space-y-2">
              <Label htmlFor="password">Password (for driver login)</Label>
              <Input
                id="password"
                type="password"
                placeholder="Min 6 characters"
                value={formData.password}
                onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))}
                required
                className="h-10"
              />
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsModalOpen(false)}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button type="submit" className="flex-1">
              {editingDriver ? 'Update Driver' : 'Add Driver'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
