import { BarChart, Bar, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { ArrowUpRight, Building2, IndianRupee, TriangleAlert, Users } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { schools, newSchoolsByMonth } from '@/data/adminMockData'

const rupee = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0
})

function MetricCard({ title, value, note, icon: Icon, danger }) {
  return (
    <div className="rounded-xl bg-[#f1efe8] p-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-[#69645a]">{title}</p>
        <Icon className="h-4 w-4 text-[#6c665b]" />
      </div>
      <p className={`mt-2 text-3xl font-semibold ${danger ? 'text-[#d85a30]' : 'text-[#1f1f1d]'}`}>{value}</p>
      <p className={`mt-1 text-xs ${danger ? 'text-[#d85a30]' : 'text-[#3b6d11]'}`}>{note}</p>
    </div>
  )
}

function PlanBar({ label, value, total, color }) {
  const width = Math.max(8, Math.round((value / total) * 100))
  return (
    <div>
      <div className="mb-1 flex items-center justify-between text-xs text-[#706b61]">
        <span>{label}</span>
        <span>{value}</span>
      </div>
      <div className="h-2 rounded-full bg-[#ece9e2]">
        <div className="h-2 rounded-full" style={{ width: `${width}%`, backgroundColor: color }} />
      </div>
    </div>
  )
}

export default function AdminDashboard() {
  const totalSchools = schools.length
  const activeStudents = schools.reduce((acc, school) => acc + school.studentCount, 0)
  const mrr = schools.reduce((acc, school) => acc + school.mrr, 0)
  const overdueCount = schools.filter((school) => school.status === 'Overdue').length

  const enterprise = schools.filter((school) => school.plan === 'Enterprise').length
  const pro = schools.filter((school) => school.plan === 'Pro').length
  const basic = schools.filter((school) => school.plan === 'Basic').length

  return (
    <div className="space-y-6">
      <section className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          title="Total schools"
          value={totalSchools}
          note="+3 this month"
          icon={Building2}
        />
        <MetricCard
          title="Active students"
          value={activeStudents.toLocaleString('en-IN')}
          note="+340 this month"
          icon={Users}
        />
        <MetricCard
          title="MRR"
          value={rupee.format(mrr)}
          note="+8.4% vs last month"
          icon={IndianRupee}
        />
        <MetricCard
          title="Overdue schools"
          value={overdueCount}
          note="schools need follow-up"
          icon={TriangleAlert}
          danger
        />
      </section>

      <section className="flex flex-col gap-4 lg:flex-row">
        <div className="flex-1 rounded-xl border-[0.5px] border-[#e0ddd6] bg-white">
          <div className="flex items-center justify-between border-b border-[#e0ddd6] px-4 py-3">
            <h3 className="font-medium text-[#1f1f1d]">Schools snapshot</h3>
            <Button variant="ghost" className="h-8 text-[#185fa5] hover:bg-[#f4f6fb]">
              View all
              <ArrowUpRight className="h-4 w-4" />
            </Button>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="border-b border-[#e0ddd6] bg-[#faf9f7] text-left text-xs uppercase tracking-wide text-[#7b766d]">
                  <th className="px-4 py-3 font-medium">School</th>
                  <th className="px-4 py-3 font-medium">Plan</th>
                  <th className="px-4 py-3 font-medium">Students</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 font-medium text-right">MRR</th>
                </tr>
              </thead>
              <tbody>
                {schools.slice(0, 5).map((school) => (
                  <tr key={school.id} className="border-b border-[#efebe3] hover:bg-[#f8f7f4]">
                    <td className="px-4 py-3">
                      <p className="font-medium text-[#262522]">{school.name}</p>
                      <p className="text-xs text-[#7f7a71]">{school.city}, {school.state}</p>
                    </td>
                    <td className="px-4 py-3 text-[#5f5a51]">{school.plan}</td>
                    <td className="px-4 py-3 text-[#5f5a51]">{school.studentCount.toLocaleString('en-IN')}</td>
                    <td className="px-4 py-3 text-[#5f5a51]">{school.status}</td>
                    <td className="px-4 py-3 text-right font-medium text-[#262522]">{rupee.format(school.mrr)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="w-full space-y-4 lg:w-[220px]">
          <div className="rounded-xl border-[0.5px] border-[#e0ddd6] bg-white p-4">
            <h3 className="text-sm font-medium text-[#1f1f1d]">Plan distribution</h3>
            <div className="mt-4 space-y-3">
              <PlanBar label="Enterprise" value={enterprise} total={totalSchools} color="#185fa5" />
              <PlanBar label="Pro" value={pro} total={totalSchools} color="#3b6d11" />
              <PlanBar label="Basic" value={basic} total={totalSchools} color="#ba7517" />
            </div>
          </div>

          <div className="rounded-xl border-[0.5px] border-[#e0ddd6] bg-white p-4">
            <h3 className="text-sm font-medium text-[#1f1f1d]">Quick actions</h3>
            <div className="mt-3 space-y-2">
              <Button className="w-full bg-[#185fa5] hover:bg-[#11497f]">Send announcement</Button>
              <Button variant="outline" className="w-full border-[#e0ddd6]">Change school plan</Button>
              <Button variant="outline" className="w-full border-[#d85a30] text-[#d85a30] hover:bg-[#faece7]">Suspend school</Button>
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-xl border-[0.5px] border-[#e0ddd6] bg-white p-4">
        <h3 className="mb-4 font-medium text-[#1f1f1d]">New schools per month</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={newSchoolsByMonth} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
              <CartesianGrid stroke="#efebe3" strokeDasharray="3 3" />
              <XAxis dataKey="month" tickLine={false} axisLine={{ stroke: '#dedad2' }} />
              <YAxis allowDecimals={false} tickLine={false} axisLine={false} />
              <Tooltip
                cursor={{ fill: '#f7f4ef' }}
                formatter={(value) => [`${value} schools`, 'New schools']}
              />
              <Bar dataKey="schools" fill="#185fa5" radius={[6, 6, 0, 0]} maxBarSize={48} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>
    </div>
  )
}
