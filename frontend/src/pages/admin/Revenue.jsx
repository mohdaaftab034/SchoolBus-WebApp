import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { schools, mrrHistory } from '@/data/adminMockData'

const rupee = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0
})

function formatLakhs(value) {
  return `₹${(value / 100000).toFixed(1)}L`
}

export default function Revenue() {
  const mrr = schools.reduce((sum, school) => sum + school.mrr, 0)
  const arr = mrr * 12
  const totalSchools = schools.length
  const average = Math.round(mrr / totalSchools)

  const topSchools = [...schools]
    .sort((a, b) => b.mrr - a.mrr)
    .slice(0, 6)

  const revenueByState = Object.values(
    schools.reduce((acc, school) => {
      if (!acc[school.state]) {
        acc[school.state] = { state: school.state, schools: 0, mrr: 0 }
      }
      acc[school.state].schools += 1
      acc[school.state].mrr += school.mrr
      return acc
    }, {})
  ).sort((a, b) => b.mrr - a.mrr)

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-xl bg-[#f1efe8] p-4"><p className="text-sm text-[#69645a]">MRR</p><p className="mt-2 text-2xl font-semibold">{rupee.format(mrr)}</p></div>
        <div className="rounded-xl bg-[#f1efe8] p-4"><p className="text-sm text-[#69645a]">ARR</p><p className="mt-2 text-2xl font-semibold">{rupee.format(arr)}</p></div>
        <div className="rounded-xl bg-[#f1efe8] p-4"><p className="text-sm text-[#69645a]">Total schools</p><p className="mt-2 text-2xl font-semibold">{totalSchools}</p></div>
        <div className="rounded-xl bg-[#f1efe8] p-4"><p className="text-sm text-[#69645a]">Avg revenue/school</p><p className="mt-2 text-2xl font-semibold">{rupee.format(average)}</p></div>
      </div>

      <div className="rounded-xl border-[0.5px] border-[#e0ddd6] bg-white p-4">
        <h3 className="mb-4 font-medium text-[#1f1f1d]">MRR over last 12 months</h3>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={mrrHistory} margin={{ top: 12, right: 12, left: -18, bottom: 0 }}>
              <CartesianGrid stroke="#efebe3" strokeDasharray="3 3" />
              <XAxis dataKey="month" tickLine={false} axisLine={{ stroke: '#dedad2' }} />
              <YAxis tickLine={false} axisLine={false} tickFormatter={formatLakhs} />
              <Tooltip formatter={(value) => [rupee.format(value), 'MRR']} />
              <Area
                type="monotone"
                dataKey="mrr"
                stroke="#185fa5"
                fill="#e6f1fb"
                strokeWidth={2.5}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <div className="overflow-hidden rounded-xl border-[0.5px] border-[#e0ddd6] bg-white">
          <div className="border-b border-[#e0ddd6] px-4 py-3"><h3 className="font-medium text-[#1f1f1d]">Top schools by revenue</h3></div>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#e0ddd6] bg-[#faf9f7] text-left text-xs uppercase tracking-wide text-[#7b766d]">
                <th className="px-4 py-3">#</th>
                <th className="px-4 py-3">School</th>
                <th className="px-4 py-3">Plan</th>
                <th className="px-4 py-3">Monthly revenue</th>
              </tr>
            </thead>
            <tbody>
              {topSchools.map((school, index) => (
                <tr key={school.id} className="border-b border-[#efebe3] hover:bg-[#f8f7f4]">
                  <td className="px-4 py-3">{index + 1}</td>
                  <td className="px-4 py-3 font-medium">{school.name}</td>
                  <td className="px-4 py-3">{school.plan}</td>
                  <td className="px-4 py-3 font-medium">{rupee.format(school.mrr)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="overflow-hidden rounded-xl border-[0.5px] border-[#e0ddd6] bg-white">
          <div className="border-b border-[#e0ddd6] px-4 py-3"><h3 className="font-medium text-[#1f1f1d]">Revenue by state</h3></div>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#e0ddd6] bg-[#faf9f7] text-left text-xs uppercase tracking-wide text-[#7b766d]">
                <th className="px-4 py-3">State</th>
                <th className="px-4 py-3">Schools</th>
                <th className="px-4 py-3">Total MRR</th>
                <th className="px-4 py-3">% of total</th>
              </tr>
            </thead>
            <tbody>
              {revenueByState.map((item) => (
                <tr key={item.state} className="border-b border-[#efebe3] hover:bg-[#f8f7f4]">
                  <td className="px-4 py-3 font-medium">{item.state}</td>
                  <td className="px-4 py-3">{item.schools}</td>
                  <td className="px-4 py-3">{rupee.format(item.mrr)}</td>
                  <td className="px-4 py-3">{((item.mrr / mrr) * 100).toFixed(1)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
