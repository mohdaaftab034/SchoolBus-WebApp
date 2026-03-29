'use client'

import { useState } from 'react'
import { Plus, Pencil, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Modal } from '@/components/modal'
import { StatusBadge } from '@/components/status-badge'
import { buses as initialBuses, drivers, routes, getDriverById, getRouteById, type Bus } from '@/data/mock-data'
import { toast } from 'sonner'

export default function BusesPage() {
  const [buses, setBuses] = useState(initialBuses)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingBus, setEditingBus] = useState<Bus | null>(null)
  const [formData, setFormData] = useState({
    busNumber: '',
    plateNumber: '',
    capacity: '',
    driverId: '',
    routeId: ''
  })

  const resetForm = () => {
    setFormData({
      busNumber: '',
      plateNumber: '',
      capacity: '',
      driverId: '',
      routeId: ''
    })
    setEditingBus(null)
  }

  const openAddModal = () => {
    resetForm()
    setIsModalOpen(true)
  }

  const openEditModal = (bus: Bus) => {
    setEditingBus(bus)
    setFormData({
      busNumber: bus.busNumber,
      plateNumber: bus.plateNumber,
      capacity: String(bus.capacity),
      driverId: bus.driverId,
      routeId: bus.routeId
    })
    setIsModalOpen(true)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (editingBus) {
      setBuses(prev => prev.map(b => 
        b.id === editingBus.id 
          ? { 
              ...b, 
              busNumber: formData.busNumber,
              plateNumber: formData.plateNumber,
              capacity: parseInt(formData.capacity),
              driverId: formData.driverId,
              routeId: formData.routeId
            }
          : b
      ))
      toast.success('Bus updated successfully')
    } else {
      const newBus: Bus = {
        id: `bus-${Date.now()}`,
        busNumber: formData.busNumber,
        plateNumber: formData.plateNumber,
        capacity: parseInt(formData.capacity),
        driverId: formData.driverId,
        routeId: formData.routeId,
        status: 'idle',
        currentLocation: { lat: 12.9716, lng: 77.5946 },
        studentCount: 0
      }
      setBuses(prev => [...prev, newBus])
      toast.success('Bus added successfully')
    }
    
    setIsModalOpen(false)
    resetForm()
  }

  const handleDelete = (busId: string) => {
    if (confirm('Are you sure you want to delete this bus?')) {
      setBuses(prev => prev.filter(b => b.id !== busId))
      toast.success('Bus deleted successfully')
    }
  }

  // Get available drivers (not assigned to other buses)
  const availableDrivers = drivers.filter(d => 
    !buses.some(b => b.driverId === d.id && b.id !== editingBus?.id)
  )

  // Get available routes (not assigned to other buses)
  const availableRoutes = routes.filter(r =>
    !buses.some(b => b.routeId === r.id && b.id !== editingBus?.id)
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl sm:text-2xl font-semibold text-foreground">Buses</h1>
          <p className="text-sm sm:text-base text-muted-foreground">Manage your school bus fleet</p>
        </div>
        <Button onClick={openAddModal} className="gap-2 w-full sm:w-auto">
          <Plus className="h-4 w-4" />
          Add Bus
        </Button>
      </div>

      {/* Table */}
      <div className="bg-card rounded-lg border border-border overflow-hidden">
        <div className="overflow-x-auto">
        <table className="w-full min-w-190">
          <thead className="bg-muted/50">
            <tr>
              <th className="text-left px-4 py-3 text-sm font-medium text-muted-foreground">Bus No.</th>
              <th className="text-left px-4 py-3 text-sm font-medium text-muted-foreground">Plate No.</th>
              <th className="text-left px-4 py-3 text-sm font-medium text-muted-foreground">Driver</th>
              <th className="text-left px-4 py-3 text-sm font-medium text-muted-foreground">Route</th>
              <th className="text-left px-4 py-3 text-sm font-medium text-muted-foreground">Capacity</th>
              <th className="text-left px-4 py-3 text-sm font-medium text-muted-foreground">Status</th>
              <th className="text-left px-4 py-3 text-sm font-medium text-muted-foreground">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {buses.map(bus => {
              const driver = getDriverById(bus.driverId)
              const route = getRouteById(bus.routeId)
              return (
                <tr key={bus.id} className="hover:bg-accent/50 transition-colors">
                  <td className="px-4 py-3 font-medium text-foreground">{bus.busNumber}</td>
                  <td className="px-4 py-3 text-muted-foreground">{bus.plateNumber}</td>
                  <td className="px-4 py-3 text-foreground">{driver?.name || 'Unassigned'}</td>
                  <td className="px-4 py-3 text-foreground">{route?.name || 'Unassigned'}</td>
                  <td className="px-4 py-3 text-foreground">{bus.capacity}</td>
                  <td className="px-4 py-3">
                    <StatusBadge status={bus.status} type="bus" />
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => openEditModal(bus)}
                        className="p-1.5 rounded hover:bg-accent text-muted-foreground hover:text-foreground"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(bus.id)}
                        className="p-1.5 rounded hover:bg-destructive/10 text-muted-foreground hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
        </div>
      </div>

      {/* Add/Edit Modal */}
      <Modal
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
        title={editingBus ? 'Edit Bus' : 'Add New Bus'}
        description={editingBus ? 'Update bus details' : 'Add a new bus to your fleet'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="busNumber">Bus Number</Label>
            <Input
              id="busNumber"
              placeholder="BUS-001"
              value={formData.busNumber}
              onChange={(e) => setFormData(prev => ({ ...prev, busNumber: e.target.value }))}
              required
              className="h-10"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="plateNumber">Plate Number</Label>
            <Input
              id="plateNumber"
              placeholder="KA-01-AB-1234"
              value={formData.plateNumber}
              onChange={(e) => setFormData(prev => ({ ...prev, plateNumber: e.target.value }))}
              required
              className="h-10"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="capacity">Capacity</Label>
            <Input
              id="capacity"
              type="number"
              min="1"
              placeholder="40"
              value={formData.capacity}
              onChange={(e) => setFormData(prev => ({ ...prev, capacity: e.target.value }))}
              required
              className="h-10"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="driver">Assign Driver</Label>
            <Select
              value={formData.driverId}
              onValueChange={(v) => setFormData(prev => ({ ...prev, driverId: v }))}
            >
              <SelectTrigger className="h-10">
                <SelectValue placeholder="Select driver" />
              </SelectTrigger>
              <SelectContent>
                {availableDrivers.map(driver => (
                  <SelectItem key={driver.id} value={driver.id}>{driver.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="route">Assign Route</Label>
            <Select
              value={formData.routeId}
              onValueChange={(v) => setFormData(prev => ({ ...prev, routeId: v }))}
            >
              <SelectTrigger className="h-10">
                <SelectValue placeholder="Select route" />
              </SelectTrigger>
              <SelectContent>
                {availableRoutes.map(route => (
                  <SelectItem key={route.id} value={route.id}>{route.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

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
              {editingBus ? 'Update Bus' : 'Add Bus'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
