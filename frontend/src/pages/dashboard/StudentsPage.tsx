'use client'

import { useState } from 'react'
import { Plus, Upload, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Modal } from '@/components/modal'
import { StatusBadge } from '@/components/status-badge'
import { students as initialStudents, buses, getBusById, type Student } from '@/data/mock-data'
import { toast } from 'sonner'

export default function StudentsPage() {
  const [students, setStudents] = useState(initialStudents)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [filterBus, setFilterBus] = useState<string>('all')
  const [filterStatus, setFilterStatus] = useState<string>('all')
  const [formData, setFormData] = useState({
    name: '',
    className: '',
    rollNumber: '',
    busId: '',
    parentName: '',
    parentPhone: '',
    parentEmail: ''
  })

  const resetForm = () => {
    setFormData({
      name: '',
      className: '',
      rollNumber: '',
      busId: '',
      parentName: '',
      parentPhone: '',
      parentEmail: ''
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    const newStudent: Student = {
      id: `student-${Date.now()}`,
      name: formData.name,
      className: formData.className,
      rollNumber: formData.rollNumber,
      busId: formData.busId,
      stopId: 'stop-1-1', // Default stop
      parentName: formData.parentName,
      parentPhone: formData.parentPhone,
      parentEmail: formData.parentEmail,
      status: 'pending',
      trackingToken: `track-${Date.now()}`
    }
    
    setStudents(prev => [...prev, newStudent])
    toast.success('Student added successfully')
    setIsModalOpen(false)
    resetForm()
  }

  const handleImportCSV = () => {
    toast.info('CSV Import', {
      description: 'This feature would open a file picker to import students from CSV'
    })
  }

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase()
  }

  // Filter students
  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.rollNumber.includes(searchQuery)
    const matchesBus = filterBus === 'all' || student.busId === filterBus
    const matchesStatus = filterStatus === 'all' || student.status === filterStatus
    return matchesSearch && matchesBus && matchesStatus
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-xl sm:text-2xl font-semibold text-foreground">Students</h1>
          <p className="text-sm sm:text-base text-muted-foreground">Manage student records and bus assignments</p>
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 w-full lg:w-auto">
          <Button variant="outline" onClick={handleImportCSV} className="gap-2 w-full sm:w-auto">
            <Upload className="h-4 w-4" />
            Import CSV
          </Button>
          <Button onClick={() => setIsModalOpen(true)} className="gap-2 w-full sm:w-auto">
            <Plus className="h-4 w-4" />
            Add Student
          </Button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col lg:flex-row lg:items-center gap-3 lg:gap-4">
        <div className="relative w-full lg:flex-1 lg:max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search by name or roll number..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 h-10"
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full lg:w-auto">
          <Select value={filterBus} onValueChange={setFilterBus}>
            <SelectTrigger className="w-full sm:w-40 h-10">
              <SelectValue placeholder="Filter by bus" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Buses</SelectItem>
              {buses.map(bus => (
                <SelectItem key={bus.id} value={bus.id}>{bus.busNumber}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-full sm:w-40 h-10">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="picked-up">Picked Up</SelectItem>
              <SelectItem value="dropped-off">Dropped Off</SelectItem>
              <SelectItem value="absent">Absent</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-card rounded-lg border border-border overflow-hidden">
        <div className="overflow-x-auto">
        <table className="w-full min-w-220">
          <thead className="bg-muted/50">
            <tr>
              <th className="text-left px-4 py-3 text-sm font-medium text-muted-foreground">Student</th>
              <th className="text-left px-4 py-3 text-sm font-medium text-muted-foreground">Class</th>
              <th className="text-left px-4 py-3 text-sm font-medium text-muted-foreground">Roll No.</th>
              <th className="text-left px-4 py-3 text-sm font-medium text-muted-foreground">Bus</th>
              <th className="text-left px-4 py-3 text-sm font-medium text-muted-foreground">Parent Phone</th>
              <th className="text-left px-4 py-3 text-sm font-medium text-muted-foreground">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {filteredStudents.map(student => {
              const bus = getBusById(student.busId)
              return (
                <tr key={student.id} className="hover:bg-accent/50 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/10 text-primary text-sm flex items-center justify-center font-medium">
                        {getInitials(student.name)}
                      </div>
                      <span className="font-medium text-foreground">{student.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-foreground">{student.className}</td>
                  <td className="px-4 py-3 text-muted-foreground">{student.rollNumber}</td>
                  <td className="px-4 py-3">
                    <span className="text-sm px-2 py-0.5 bg-primary/10 text-primary rounded">
                      {bus?.busNumber || 'Unassigned'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{student.parentPhone}</td>
                  <td className="px-4 py-3">
                    <StatusBadge status={student.status} type="student" />
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
        </div>
        {filteredStudents.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            No students found matching your criteria
          </div>
        )}
      </div>

      {/* Add Modal */}
      <Modal
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
        title="Add New Student"
        description="Add a student to the bus service"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Student Name</Label>
            <Input
              id="name"
              placeholder="Aarav Sharma"
              value={formData.name}
              onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              required
              className="h-10"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="className">Class</Label>
              <Input
                id="className"
                placeholder="Class 5-A"
                value={formData.className}
                onChange={(e) => setFormData(prev => ({ ...prev, className: e.target.value }))}
                required
                className="h-10"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="rollNumber">Roll Number</Label>
              <Input
                id="rollNumber"
                placeholder="501"
                value={formData.rollNumber}
                onChange={(e) => setFormData(prev => ({ ...prev, rollNumber: e.target.value }))}
                required
                className="h-10"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="busId">Assign Bus</Label>
            <Select
              value={formData.busId}
              onValueChange={(v) => setFormData(prev => ({ ...prev, busId: v }))}
            >
              <SelectTrigger className="h-10">
                <SelectValue placeholder="Select bus" />
              </SelectTrigger>
              <SelectContent>
                {buses.map(bus => (
                  <SelectItem key={bus.id} value={bus.id}>{bus.busNumber}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="parentName">Parent Name</Label>
            <Input
              id="parentName"
              placeholder="Vikram Sharma"
              value={formData.parentName}
              onChange={(e) => setFormData(prev => ({ ...prev, parentName: e.target.value }))}
              required
              className="h-10"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="parentPhone">Parent Phone</Label>
              <Input
                id="parentPhone"
                type="tel"
                placeholder="+91 98765 00001"
                value={formData.parentPhone}
                onChange={(e) => setFormData(prev => ({ ...prev, parentPhone: e.target.value }))}
                required
                className="h-10"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="parentEmail">Parent Email</Label>
              <Input
                id="parentEmail"
                type="email"
                placeholder="parent@email.com"
                value={formData.parentEmail}
                onChange={(e) => setFormData(prev => ({ ...prev, parentEmail: e.target.value }))}
                required
                className="h-10"
              />
            </div>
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
              Add Student
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
