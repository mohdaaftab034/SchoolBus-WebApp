import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { schools } from '@/data/adminMockData'

const rupee = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0
})

function badgeStyle(type, value) {
  if (type === 'plan') {
    if (value === 'Enterprise') return 'bg-[#eeedfe] text-[#5c4dc5]'
    if (value === 'Pro') return 'bg-[#e6f1fb] text-[#185fa5]'
    return 'bg-[#ebe9e3] text-[#5f5a51]'
  }

  if (value === 'Active') return 'bg-[#eaf3de] text-[#3b6d11]'
  if (value === 'Trial') return 'bg-[#faeeda] text-[#ba7517]'
  if (value === 'Overdue') return 'bg-[#faece7] text-[#d85a30]'
  return 'bg-[#ebe9e3] text-[#6f6a61]'
}

export default function SchoolDetail() {
  const { schoolId } = useParams()
  const school = schools.find((item) => item.id === schoolId)
  const [studentSearch, setStudentSearch] = useState('')

  const buses = useMemo(() => {
    if (!school) return []

    return Array.from({ length: Math.min(8, school.busCount) }, (_, index) => ({
      id: `${school.id}-bus-${index + 1}`,
      busNumber: `SR-${String(index + 1).padStart(2, '0')}`,
      driver: `Driver ${index + 1}`,
      route: `Route ${index + 1}`,
      students: Math.round(school.studentCount / school.busCount),
      status: index % 4 === 0 ? 'Delayed' : 'On route'
    }))
  }, [school])

  const students = useMemo(() => {
    if (!school) return []

    return Array.from({ length: 18 }, (_, index) => ({
      id: `${school.id}-st-${index + 1}`,
      name: `Student ${index + 1}`,
      grade: `${Math.floor(index / 3) + 1}`,
      parent: `Parent ${index + 1}`,
      phone: `+91 98${String(1000000 + index).slice(0, 8)}`
    }))
  }, [school])

  const filteredStudents = students.filter((student) => {
    const query = studentSearch.toLowerCase()
    return student.name.toLowerCase().includes(query) || student.parent.toLowerCase().includes(query)
  })

  if (!school) {
    return (
      <div className="rounded-xl border border-[#e0ddd6] bg-white p-8 text-center">
        <p className="text-[#5f5a51]">School not found.</p>
        <Link to="/admin/schools" className="mt-2 inline-block text-[#185fa5]">Back to schools</Link>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <Link to="/admin/schools" className="inline-flex items-center gap-2 text-sm text-[#185fa5] hover:underline">
        <ArrowLeft className="h-4 w-4" />
        All schools
      </Link>

      <div className="rounded-xl border-[0.5px] border-[#e0ddd6] bg-white p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-[#1f1f1d]">{school.name}</h1>
            <p className="mt-1 text-sm text-[#6f6a61]">
              {school.city}, {school.state} | Joined {new Date(school.joinedDate).toLocaleDateString('en-IN')}
            </p>
            <div className="mt-3 flex items-center gap-2">
              <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${badgeStyle('plan', school.plan)}`}>
                {school.plan}
              </span>
              <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${badgeStyle('status', school.status)}`}>
                {school.status}
              </span>
            </div>
          </div>
          <Button className="bg-[#185fa5] hover:bg-[#11497f]">Edit school</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-xl bg-[#f1efe8] p-4">
          <p className="text-sm text-[#69645a]">Students</p>
          <p className="mt-2 text-2xl font-semibold">{school.studentCount.toLocaleString('en-IN')}</p>
        </div>
        <div className="rounded-xl bg-[#f1efe8] p-4">
          <p className="text-sm text-[#69645a]">Buses</p>
          <p className="mt-2 text-2xl font-semibold">{school.busCount}</p>
        </div>
        <div className="rounded-xl bg-[#f1efe8] p-4">
          <p className="text-sm text-[#69645a]">Drivers</p>
          <p className="mt-2 text-2xl font-semibold">{school.driverCount}</p>
        </div>
      </div>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="h-auto w-full justify-start overflow-x-auto rounded-lg border border-[#e0ddd6] bg-white p-1">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="buses">Buses</TabsTrigger>
          <TabsTrigger value="students">Students</TabsTrigger>
          <TabsTrigger value="billing">Billing</TabsTrigger>
          <TabsTrigger value="activity">Activity</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4 pt-4">
          <div className="rounded-xl border-[0.5px] border-[#e0ddd6] bg-white p-4">
            <h3 className="font-medium text-[#1f1f1d]">School contact info</h3>
            <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-3 text-sm">
              <p><span className="text-[#7a756c]">Principal:</span> {school.principal.name}</p>
              <p><span className="text-[#7a756c]">Email:</span> {school.principal.email}</p>
              <p><span className="text-[#7a756c]">Phone:</span> {school.principal.phone}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <div className="rounded-xl border-[0.5px] border-[#e0ddd6] bg-white p-4">
              <h3 className="font-medium">Recent trips</h3>
              <ul className="mt-3 space-y-2 text-sm text-[#5f5a51]">
                <li>Morning Route 2 completed in 49 min</li>
                <li>Route 4 delayed by 8 min due to traffic</li>
                <li>Evening Route 1 completed in 55 min</li>
                <li>Morning Route 5 started at 7:12 AM</li>
              </ul>
            </div>
            <div className="rounded-xl border-[0.5px] border-[#e0ddd6] bg-white p-4">
              <h3 className="font-medium">Notification stats</h3>
              <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
                <div className="rounded-lg bg-[#f8f7f4] p-3"><p className="text-[#7a756c]">Sent (30d)</p><p className="text-xl font-semibold">128</p></div>
                <div className="rounded-lg bg-[#f8f7f4] p-3"><p className="text-[#7a756c]">Opened</p><p className="text-xl font-semibold">91%</p></div>
                <div className="rounded-lg bg-[#f8f7f4] p-3"><p className="text-[#7a756c]">Delivery failures</p><p className="text-xl font-semibold text-[#d85a30]">4</p></div>
                <div className="rounded-lg bg-[#f8f7f4] p-3"><p className="text-[#7a756c]">Avg response</p><p className="text-xl font-semibold">2m 14s</p></div>
              </div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="buses" className="pt-4">
          <div className="overflow-hidden rounded-xl border-[0.5px] border-[#e0ddd6] bg-white">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#e0ddd6] bg-[#faf9f7] text-left text-xs uppercase tracking-wide text-[#7b766d]">
                  <th className="px-4 py-3">Bus</th>
                  <th className="px-4 py-3">Driver</th>
                  <th className="px-4 py-3">Route</th>
                  <th className="px-4 py-3">Students</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {buses.map((bus) => (
                  <tr key={bus.id} className="border-b border-[#efebe3] hover:bg-[#f8f7f4]">
                    <td className="px-4 py-3 font-medium">{bus.busNumber}</td>
                    <td className="px-4 py-3">{bus.driver}</td>
                    <td className="px-4 py-3">{bus.route}</td>
                    <td className="px-4 py-3">{bus.students}</td>
                    <td className="px-4 py-3">{bus.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </TabsContent>

        <TabsContent value="students" className="space-y-3 pt-4">
          <div className="relative max-w-sm">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8d877d]" />
            <input
              value={studentSearch}
              onChange={(event) => setStudentSearch(event.target.value)}
              placeholder="Search students or parent contact"
              className="h-9 w-full rounded-md border border-[#e0ddd6] pl-9 pr-3 text-sm"
            />
          </div>

          <div className="overflow-hidden rounded-xl border-[0.5px] border-[#e0ddd6] bg-white">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#e0ddd6] bg-[#faf9f7] text-left text-xs uppercase tracking-wide text-[#7b766d]">
                  <th className="px-4 py-3">Student</th>
                  <th className="px-4 py-3">Grade</th>
                  <th className="px-4 py-3">Parent</th>
                  <th className="px-4 py-3">Phone</th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.map((student) => (
                  <tr key={student.id} className="border-b border-[#efebe3] hover:bg-[#f8f7f4]">
                    <td className="px-4 py-3 font-medium">{student.name}</td>
                    <td className="px-4 py-3">{student.grade}</td>
                    <td className="px-4 py-3">{student.parent}</td>
                    <td className="px-4 py-3">{student.phone}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </TabsContent>

        <TabsContent value="billing" className="space-y-4 pt-4">
          <div className="rounded-xl border-[0.5px] border-[#e0ddd6] bg-white p-4">
            <h3 className="font-medium text-[#1f1f1d]">Current plan</h3>
            <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4 text-sm">
              <p><span className="text-[#7a756c]">Plan:</span> {school.plan}</p>
              <p><span className="text-[#7a756c]">Price per student:</span> {school.plan === 'Enterprise' ? '₹45' : school.plan === 'Pro' ? '₹30' : '₹18'}</p>
              <p><span className="text-[#7a756c]">Total monthly:</span> {rupee.format(school.mrr)}</p>
              <p><span className="text-[#7a756c]">Next renewal:</span> 01 Apr 2026</p>
            </div>
            <Button className="mt-3 bg-[#185fa5] hover:bg-[#11497f]">Change plan</Button>
          </div>

          <div className="overflow-hidden rounded-xl border-[0.5px] border-[#e0ddd6] bg-white">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#e0ddd6] bg-[#faf9f7] text-left text-xs uppercase tracking-wide text-[#7b766d]">
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3">Amount</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { date: '01 Mar 2026', amount: school.mrr, status: 'Paid' },
                  { date: '01 Feb 2026', amount: school.mrr, status: 'Paid' },
                  { date: '01 Jan 2026', amount: school.mrr, status: 'Pending' },
                  { date: '01 Dec 2025', amount: school.mrr, status: 'Failed' }
                ].map((item) => (
                  <tr key={item.date} className="border-b border-[#efebe3] hover:bg-[#f8f7f4]">
                    <td className="px-4 py-3">{item.date}</td>
                    <td className="px-4 py-3">{rupee.format(item.amount)}</td>
                    <td className="px-4 py-3">{item.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </TabsContent>

        <TabsContent value="activity" className="pt-4">
          <div className="rounded-xl border-[0.5px] border-[#e0ddd6] bg-white p-4">
            <h3 className="font-medium">Activity timeline</h3>
            <div className="mt-4 space-y-3 text-sm">
              {[
                ['School created', '12 Dec 2023, 10:12 AM'],
                ['Plan changed to Enterprise', '09 Aug 2024, 11:40 AM'],
                ['First trip completed', '11 Aug 2024, 08:09 PM'],
                ['Payment overdue reminder sent', '06 Mar 2026, 09:30 AM']
              ].map(([label, time]) => (
                <div key={label} className="flex items-start gap-3">
                  <span className="mt-1 h-2 w-2 rounded-full bg-[#185fa5]" />
                  <div>
                    <p className="font-medium text-[#1f1f1d]">{label}</p>
                    <p className="text-xs text-[#7f7a71]">{time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
