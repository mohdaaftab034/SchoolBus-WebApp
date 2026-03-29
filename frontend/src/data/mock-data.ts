// Mock data for SafeRoute school bus tracking system

export interface School {
  id: string
  name: string
  city: string
  state: string
  phone: string
  email: string
  principalName: string
  totalBuses: number
  createdAt: string
}

export interface Bus {
  id: string
  busNumber: string
  plateNumber: string
  capacity: number
  driverId: string
  routeId: string
  status: 'active' | 'idle' | 'delayed' | 'completed'
  currentLocation: {
    lat: number
    lng: number
  }
  studentCount: number
}

export interface Driver {
  id: string
  name: string
  phone: string
  email: string
  licenseNumber: string
  busId: string | null
  status: 'active' | 'inactive'
  avatar?: string
}

export interface Student {
  id: string
  name: string
  className: string
  rollNumber: string
  busId: string
  stopId: string
  parentName: string
  parentPhone: string
  parentEmail: string
  status: 'pending' | 'picked-up' | 'dropped-off' | 'absent'
  photo?: string
  trackingToken: string
}

export interface Route {
  id: string
  name: string
  busId: string
  stops: Stop[]
  estimatedDuration: number // in minutes
}

export interface Stop {
  id: string
  name: string
  order: number
  lat: number
  lng: number
  estimatedTime: string
}

export interface TripLog {
  id: string
  studentId: string
  busId: string
  type: 'pickup' | 'dropoff'
  timestamp: string
  stopId: string
}

export interface Alert {
  id: string
  type: 'delay' | 'sos' | 'geofence' | 'speed' | 'info'
  message: string
  busId: string
  timestamp: string
  resolved: boolean
}

// School
export const school: School = {
  id: 'school-1',
  name: 'Delhi Public School',
  city: 'Bangalore',
  state: 'Karnataka',
  phone: '+91 80 2345 6789',
  email: 'admin@dps-bangalore.edu.in',
  principalName: 'Mrs. Priya Sharma',
  totalBuses: 4,
  createdAt: '2024-01-15'
}

// Buses
export const buses: Bus[] = [
  {
    id: 'bus-1',
    busNumber: 'BUS-001',
    plateNumber: 'KA-01-AB-1234',
    capacity: 40,
    driverId: 'driver-1',
    routeId: 'route-1',
    status: 'active',
    currentLocation: { lat: 12.9716, lng: 77.5946 },
    studentCount: 8
  },
  {
    id: 'bus-2',
    busNumber: 'BUS-002',
    plateNumber: 'KA-01-CD-5678',
    capacity: 35,
    driverId: 'driver-2',
    routeId: 'route-2',
    status: 'active',
    currentLocation: { lat: 12.9352, lng: 77.6245 },
    studentCount: 7
  },
  {
    id: 'bus-3',
    busNumber: 'BUS-003',
    plateNumber: 'KA-01-EF-9012',
    capacity: 40,
    driverId: 'driver-3',
    routeId: 'route-3',
    status: 'delayed',
    currentLocation: { lat: 12.9081, lng: 77.6476 },
    studentCount: 6
  },
  {
    id: 'bus-4',
    busNumber: 'BUS-004',
    plateNumber: 'KA-01-GH-3456',
    capacity: 30,
    driverId: 'driver-4',
    routeId: 'route-4',
    status: 'idle',
    currentLocation: { lat: 12.9716, lng: 77.5946 },
    studentCount: 7
  }
]

// Drivers
export const drivers: Driver[] = [
  {
    id: 'driver-1',
    name: 'Rajesh Kumar',
    phone: '+91 98765 43210',
    email: 'rajesh.kumar@saferoute.in',
    licenseNumber: 'KA0120190012345',
    busId: 'bus-1',
    status: 'active'
  },
  {
    id: 'driver-2',
    name: 'Suresh Reddy',
    phone: '+91 98765 43211',
    email: 'suresh.reddy@saferoute.in',
    licenseNumber: 'KA0120180023456',
    busId: 'bus-2',
    status: 'active'
  },
  {
    id: 'driver-3',
    name: 'Venkat Rao',
    phone: '+91 98765 43212',
    email: 'venkat.rao@saferoute.in',
    licenseNumber: 'KA0120170034567',
    busId: 'bus-3',
    status: 'active'
  },
  {
    id: 'driver-4',
    name: 'Mohammed Ali',
    phone: '+91 98765 43213',
    email: 'mohammed.ali@saferoute.in',
    licenseNumber: 'KA0120200045678',
    busId: 'bus-4',
    status: 'inactive'
  }
]

// Routes
export const routes: Route[] = [
  {
    id: 'route-1',
    name: 'Koramangala Route',
    busId: 'bus-1',
    estimatedDuration: 45,
    stops: [
      { id: 'stop-1-1', name: 'Koramangala 1st Block', order: 1, lat: 12.9352, lng: 77.6245, estimatedTime: '7:00 AM' },
      { id: 'stop-1-2', name: 'Koramangala 4th Block', order: 2, lat: 12.9357, lng: 77.6190, estimatedTime: '7:08 AM' },
      { id: 'stop-1-3', name: 'Forum Mall Junction', order: 3, lat: 12.9341, lng: 77.6109, estimatedTime: '7:15 AM' },
      { id: 'stop-1-4', name: 'Sony World Signal', order: 4, lat: 12.9369, lng: 77.6101, estimatedTime: '7:22 AM' },
      { id: 'stop-1-5', name: 'Jyoti Nivas College', order: 5, lat: 12.9407, lng: 77.6175, estimatedTime: '7:30 AM' },
      { id: 'stop-1-6', name: 'School Gate', order: 6, lat: 12.9716, lng: 77.5946, estimatedTime: '7:45 AM' }
    ]
  },
  {
    id: 'route-2',
    name: 'Indiranagar Route',
    busId: 'bus-2',
    estimatedDuration: 40,
    stops: [
      { id: 'stop-2-1', name: 'Indiranagar 100ft Road', order: 1, lat: 12.9784, lng: 77.6408, estimatedTime: '7:05 AM' },
      { id: 'stop-2-2', name: 'Indiranagar Metro', order: 2, lat: 12.9783, lng: 77.6408, estimatedTime: '7:12 AM' },
      { id: 'stop-2-3', name: 'CMH Road Junction', order: 3, lat: 12.9697, lng: 77.6387, estimatedTime: '7:20 AM' },
      { id: 'stop-2-4', name: 'Domlur Flyover', order: 4, lat: 12.9608, lng: 77.6392, estimatedTime: '7:28 AM' },
      { id: 'stop-2-5', name: 'School Gate', order: 5, lat: 12.9716, lng: 77.5946, estimatedTime: '7:45 AM' }
    ]
  },
  {
    id: 'route-3',
    name: 'HSR Layout Route',
    busId: 'bus-3',
    estimatedDuration: 50,
    stops: [
      { id: 'stop-3-1', name: 'HSR Sector 1', order: 1, lat: 12.9116, lng: 77.6389, estimatedTime: '6:55 AM' },
      { id: 'stop-3-2', name: 'HSR BDA Complex', order: 2, lat: 12.9121, lng: 77.6441, estimatedTime: '7:02 AM' },
      { id: 'stop-3-3', name: 'Agara Lake', order: 3, lat: 12.9206, lng: 77.6411, estimatedTime: '7:10 AM' },
      { id: 'stop-3-4', name: 'Outer Ring Road', order: 4, lat: 12.9303, lng: 77.6299, estimatedTime: '7:18 AM' },
      { id: 'stop-3-5', name: 'BTM Layout', order: 5, lat: 12.9165, lng: 77.6101, estimatedTime: '7:28 AM' },
      { id: 'stop-3-6', name: 'Silk Board', order: 6, lat: 12.9172, lng: 77.6227, estimatedTime: '7:35 AM' },
      { id: 'stop-3-7', name: 'School Gate', order: 7, lat: 12.9716, lng: 77.5946, estimatedTime: '7:50 AM' }
    ]
  },
  {
    id: 'route-4',
    name: 'Jayanagar Route',
    busId: 'bus-4',
    estimatedDuration: 35,
    stops: [
      { id: 'stop-4-1', name: 'Jayanagar 4th Block', order: 1, lat: 12.9308, lng: 77.5838, estimatedTime: '7:10 AM' },
      { id: 'stop-4-2', name: 'Jayanagar 9th Block', order: 2, lat: 12.9247, lng: 77.5807, estimatedTime: '7:18 AM' },
      { id: 'stop-4-3', name: 'JP Nagar Metro', order: 3, lat: 12.9073, lng: 77.5858, estimatedTime: '7:25 AM' },
      { id: 'stop-4-4', name: 'Banashankari', order: 4, lat: 12.9255, lng: 77.5468, estimatedTime: '7:33 AM' },
      { id: 'stop-4-5', name: 'School Gate', order: 5, lat: 12.9716, lng: 77.5946, estimatedTime: '7:45 AM' }
    ]
  }
]

// Students
export const students: Student[] = [
  // Bus 1 - Koramangala Route (8 students)
  { id: 'student-1', name: 'Aarav Sharma', className: 'Class 5-A', rollNumber: '501', busId: 'bus-1', stopId: 'stop-1-1', parentName: 'Vikram Sharma', parentPhone: '+91 98765 00001', parentEmail: 'vikram.sharma@email.com', status: 'picked-up', trackingToken: 'track-001' },
  { id: 'student-2', name: 'Ananya Singh', className: 'Class 5-B', rollNumber: '512', busId: 'bus-1', stopId: 'stop-1-1', parentName: 'Rohit Singh', parentPhone: '+91 98765 00002', parentEmail: 'rohit.singh@email.com', status: 'picked-up', trackingToken: 'track-002' },
  { id: 'student-3', name: 'Vivaan Patel', className: 'Class 4-A', rollNumber: '405', busId: 'bus-1', stopId: 'stop-1-2', parentName: 'Amit Patel', parentPhone: '+91 98765 00003', parentEmail: 'amit.patel@email.com', status: 'picked-up', trackingToken: 'track-003' },
  { id: 'student-4', name: 'Diya Reddy', className: 'Class 6-A', rollNumber: '602', busId: 'bus-1', stopId: 'stop-1-3', parentName: 'Suresh Reddy', parentPhone: '+91 98765 00004', parentEmail: 'suresh.reddy@email.com', status: 'pending', trackingToken: 'track-004' },
  { id: 'student-5', name: 'Arjun Nair', className: 'Class 3-B', rollNumber: '318', busId: 'bus-1', stopId: 'stop-1-3', parentName: 'Rajesh Nair', parentPhone: '+91 98765 00005', parentEmail: 'rajesh.nair@email.com', status: 'pending', trackingToken: 'track-005' },
  { id: 'student-6', name: 'Saanvi Kumar', className: 'Class 7-A', rollNumber: '703', busId: 'bus-1', stopId: 'stop-1-4', parentName: 'Arun Kumar', parentPhone: '+91 98765 00006', parentEmail: 'arun.kumar@email.com', status: 'pending', trackingToken: 'track-006' },
  { id: 'student-7', name: 'Reyansh Gupta', className: 'Class 2-A', rollNumber: '205', busId: 'bus-1', stopId: 'stop-1-5', parentName: 'Manish Gupta', parentPhone: '+91 98765 00007', parentEmail: 'manish.gupta@email.com', status: 'absent', trackingToken: 'track-007' },
  { id: 'student-8', name: 'Kiara Joshi', className: 'Class 4-B', rollNumber: '422', busId: 'bus-1', stopId: 'stop-1-5', parentName: 'Deepak Joshi', parentPhone: '+91 98765 00008', parentEmail: 'deepak.joshi@email.com', status: 'pending', trackingToken: 'track-008' },

  // Bus 2 - Indiranagar Route (7 students)
  { id: 'student-9', name: 'Aditya Rao', className: 'Class 6-B', rollNumber: '615', busId: 'bus-2', stopId: 'stop-2-1', parentName: 'Krishna Rao', parentPhone: '+91 98765 00009', parentEmail: 'krishna.rao@email.com', status: 'picked-up', trackingToken: 'track-009' },
  { id: 'student-10', name: 'Ishaan Verma', className: 'Class 5-A', rollNumber: '508', busId: 'bus-2', stopId: 'stop-2-1', parentName: 'Prakash Verma', parentPhone: '+91 98765 00010', parentEmail: 'prakash.verma@email.com', status: 'picked-up', trackingToken: 'track-010' },
  { id: 'student-11', name: 'Myra Kapoor', className: 'Class 3-A', rollNumber: '302', busId: 'bus-2', stopId: 'stop-2-2', parentName: 'Sanjay Kapoor', parentPhone: '+91 98765 00011', parentEmail: 'sanjay.kapoor@email.com', status: 'picked-up', trackingToken: 'track-011' },
  { id: 'student-12', name: 'Kabir Malhotra', className: 'Class 7-B', rollNumber: '720', busId: 'bus-2', stopId: 'stop-2-2', parentName: 'Rahul Malhotra', parentPhone: '+91 98765 00012', parentEmail: 'rahul.malhotra@email.com', status: 'pending', trackingToken: 'track-012' },
  { id: 'student-13', name: 'Anika Mehta', className: 'Class 4-A', rollNumber: '410', busId: 'bus-2', stopId: 'stop-2-3', parentName: 'Vivek Mehta', parentPhone: '+91 98765 00013', parentEmail: 'vivek.mehta@email.com', status: 'pending', trackingToken: 'track-013' },
  { id: 'student-14', name: 'Vihaan Iyer', className: 'Class 2-B', rollNumber: '218', busId: 'bus-2', stopId: 'stop-2-3', parentName: 'Subramaniam Iyer', parentPhone: '+91 98765 00014', parentEmail: 'subramaniam.iyer@email.com', status: 'absent', trackingToken: 'track-014' },
  { id: 'student-15', name: 'Prisha Desai', className: 'Class 5-B', rollNumber: '525', busId: 'bus-2', stopId: 'stop-2-4', parentName: 'Mahesh Desai', parentPhone: '+91 98765 00015', parentEmail: 'mahesh.desai@email.com', status: 'pending', trackingToken: 'track-015' },

  // Bus 3 - HSR Layout Route (6 students)
  { id: 'student-16', name: 'Advait Bhat', className: 'Class 6-A', rollNumber: '605', busId: 'bus-3', stopId: 'stop-3-1', parentName: 'Ganesh Bhat', parentPhone: '+91 98765 00016', parentEmail: 'ganesh.bhat@email.com', status: 'picked-up', trackingToken: 'track-016' },
  { id: 'student-17', name: 'Navya Shetty', className: 'Class 4-B', rollNumber: '430', busId: 'bus-3', stopId: 'stop-3-2', parentName: 'Prasad Shetty', parentPhone: '+91 98765 00017', parentEmail: 'prasad.shetty@email.com', status: 'picked-up', trackingToken: 'track-017' },
  { id: 'student-18', name: 'Rudra Hegde', className: 'Class 3-A', rollNumber: '308', busId: 'bus-3', stopId: 'stop-3-3', parentName: 'Venkatesh Hegde', parentPhone: '+91 98765 00018', parentEmail: 'venkatesh.hegde@email.com', status: 'pending', trackingToken: 'track-018' },
  { id: 'student-19', name: 'Tara Naik', className: 'Class 7-A', rollNumber: '712', busId: 'bus-3', stopId: 'stop-3-4', parentName: 'Ramesh Naik', parentPhone: '+91 98765 00019', parentEmail: 'ramesh.naik@email.com', status: 'pending', trackingToken: 'track-019' },
  { id: 'student-20', name: 'Krish Kulkarni', className: 'Class 5-A', rollNumber: '515', busId: 'bus-3', stopId: 'stop-3-5', parentName: 'Shivraj Kulkarni', parentPhone: '+91 98765 00020', parentEmail: 'shivraj.kulkarni@email.com', status: 'absent', trackingToken: 'track-020' },
  { id: 'student-21', name: 'Aditi Gowda', className: 'Class 2-A', rollNumber: '202', busId: 'bus-3', stopId: 'stop-3-6', parentName: 'Naveen Gowda', parentPhone: '+91 98765 00021', parentEmail: 'naveen.gowda@email.com', status: 'pending', trackingToken: 'track-021' },

  // Bus 4 - Jayanagar Route (7 students)
  { id: 'student-22', name: 'Arnav Menon', className: 'Class 6-B', rollNumber: '622', busId: 'bus-4', stopId: 'stop-4-1', parentName: 'Ravi Menon', parentPhone: '+91 98765 00022', parentEmail: 'ravi.menon@email.com', status: 'pending', trackingToken: 'track-022' },
  { id: 'student-23', name: 'Siya Pillai', className: 'Class 4-A', rollNumber: '415', busId: 'bus-4', stopId: 'stop-4-1', parentName: 'Mohan Pillai', parentPhone: '+91 98765 00023', parentEmail: 'mohan.pillai@email.com', status: 'pending', trackingToken: 'track-023' },
  { id: 'student-24', name: 'Dev Choudhury', className: 'Class 3-B', rollNumber: '325', busId: 'bus-4', stopId: 'stop-4-2', parentName: 'Ashok Choudhury', parentPhone: '+91 98765 00024', parentEmail: 'ashok.choudhury@email.com', status: 'pending', trackingToken: 'track-024' },
  { id: 'student-25', name: 'Ira Srinivasan', className: 'Class 7-A', rollNumber: '708', busId: 'bus-4', stopId: 'stop-4-2', parentName: 'Venkat Srinivasan', parentPhone: '+91 98765 00025', parentEmail: 'venkat.srinivasan@email.com', status: 'pending', trackingToken: 'track-025' },
  { id: 'student-26', name: 'Yash Pandey', className: 'Class 5-B', rollNumber: '530', busId: 'bus-4', stopId: 'stop-4-3', parentName: 'Rajiv Pandey', parentPhone: '+91 98765 00026', parentEmail: 'rajiv.pandey@email.com', status: 'absent', trackingToken: 'track-026' },
  { id: 'student-27', name: 'Riya Agarwal', className: 'Class 2-B', rollNumber: '212', busId: 'bus-4', stopId: 'stop-4-3', parentName: 'Sunil Agarwal', parentPhone: '+91 98765 00027', parentEmail: 'sunil.agarwal@email.com', status: 'pending', trackingToken: 'track-027' },
  { id: 'student-28', name: 'Atharv Bansal', className: 'Class 6-A', rollNumber: '610', busId: 'bus-4', stopId: 'stop-4-4', parentName: 'Pankaj Bansal', parentPhone: '+91 98765 00028', parentEmail: 'pankaj.bansal@email.com', status: 'pending', trackingToken: 'track-028' }
]

// Trip Logs for today
export const tripLogs: TripLog[] = [
  { id: 'log-1', studentId: 'student-1', busId: 'bus-1', type: 'pickup', timestamp: '2024-03-27T07:02:00', stopId: 'stop-1-1' },
  { id: 'log-2', studentId: 'student-2', busId: 'bus-1', type: 'pickup', timestamp: '2024-03-27T07:03:00', stopId: 'stop-1-1' },
  { id: 'log-3', studentId: 'student-3', busId: 'bus-1', type: 'pickup', timestamp: '2024-03-27T07:09:00', stopId: 'stop-1-2' },
  { id: 'log-4', studentId: 'student-9', busId: 'bus-2', type: 'pickup', timestamp: '2024-03-27T07:06:00', stopId: 'stop-2-1' },
  { id: 'log-5', studentId: 'student-10', busId: 'bus-2', type: 'pickup', timestamp: '2024-03-27T07:07:00', stopId: 'stop-2-1' },
  { id: 'log-6', studentId: 'student-11', busId: 'bus-2', type: 'pickup', timestamp: '2024-03-27T07:14:00', stopId: 'stop-2-2' },
  { id: 'log-7', studentId: 'student-16', busId: 'bus-3', type: 'pickup', timestamp: '2024-03-27T06:57:00', stopId: 'stop-3-1' },
  { id: 'log-8', studentId: 'student-17', busId: 'bus-3', type: 'pickup', timestamp: '2024-03-27T07:04:00', stopId: 'stop-3-2' }
]

// Alerts
export const alerts: Alert[] = [
  { id: 'alert-1', type: 'delay', message: 'BUS-003 is running 10 minutes behind schedule due to traffic at Silk Board', busId: 'bus-3', timestamp: '2024-03-27T07:15:00', resolved: false },
  { id: 'alert-2', type: 'info', message: 'BUS-001 has completed morning pickup - 8 students on board', busId: 'bus-1', timestamp: '2024-03-27T07:32:00', resolved: true },
  { id: 'alert-3', type: 'geofence', message: 'BUS-002 entered school zone', busId: 'bus-2', timestamp: '2024-03-27T07:40:00', resolved: true }
]

// Helper functions
export function getBusById(id: string): Bus | undefined {
  return buses.find(bus => bus.id === id)
}

export function getDriverById(id: string): Driver | undefined {
  return drivers.find(driver => driver.id === id)
}

export function getDriverByBusId(busId: string): Driver | undefined {
  return drivers.find(driver => driver.busId === busId)
}

export function getStudentsByBusId(busId: string): Student[] {
  return students.filter(student => student.busId === busId)
}

export function getRouteById(id: string): Route | undefined {
  return routes.find(route => route.id === id)
}

export function getRouteByBusId(busId: string): Route | undefined {
  return routes.find(route => route.busId === busId)
}

export function getStopById(routeId: string, stopId: string): Stop | undefined {
  const route = getRouteById(routeId)
  return route?.stops.find(stop => stop.id === stopId)
}

export function getStudentByToken(token: string): Student | undefined {
  return students.find(student => student.trackingToken === token)
}

export function getTodayStats() {
  const totalStudents = students.length
  const pickedUp = students.filter(s => s.status === 'picked-up').length
  const onBus = students.filter(s => s.status === 'picked-up').length
  const absent = students.filter(s => s.status === 'absent').length
  const activeBuses = buses.filter(b => b.status === 'active' || b.status === 'delayed').length

  return { totalStudents, pickedUp, onBus, absent, activeBuses }
}

// Weekly pickup data for charts
export const weeklyPickupData = [
  { day: 'Mon', pickups: 26 },
  { day: 'Tue', pickups: 27 },
  { day: 'Wed', pickups: 25 },
  { day: 'Thu', pickups: 28 },
  { day: 'Fri', pickups: 24 },
  { day: 'Sat', pickups: 22 },
  { day: 'Sun', pickups: 0 }
]
