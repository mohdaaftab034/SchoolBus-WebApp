import { Check, ChevronDown } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Button } from '@/components/ui/button'
import { schools, subscriptionEvents } from '@/data/adminMockData'

const plans = [
  {
    name: 'Basic',
    price: 18,
    features: ['Live bus tracking', 'Parent notifications', 'Basic reports']
  },
  {
    name: 'Pro',
    price: 30,
    features: ['Everything in Basic', 'Route optimization', 'SMS escalations']
  },
  {
    name: 'Enterprise',
    price: 45,
    features: ['Everything in Pro', 'Priority support', 'Custom integrations']
  }
]

const rupee = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0
})

export default function Subscriptions() {
  const [eventFilter, setEventFilter] = useState('All')

  const activeByPlan = useMemo(() => {
    return plans.reduce((acc, plan) => {
      acc[plan.name] = schools.filter((school) => school.plan === plan.name).length
      return acc
    }, {})
  }, [])

  const events = subscriptionEvents.filter((event) => eventFilter === 'All' || event.event === eventFilter)

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        {plans.map((plan) => (
          <div key={plan.name} className="rounded-xl border-[0.5px] border-[#e0ddd6] bg-white p-4">
            <p className="text-sm text-[#7a756c]">{plan.name}</p>
            <h3 className="mt-2 text-3xl font-semibold text-[#1f1f1d]">₹{plan.price}<span className="text-sm font-normal text-[#7a756c]">/student/month</span></h3>
            <ul className="mt-4 space-y-2 text-sm text-[#5f5a51]">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-[#3b6d11]" />
                  {feature}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-[#6e685e]">Active schools: <span className="font-semibold text-[#1f1f1d]">{activeByPlan[plan.name]}</span></p>
            <Button variant="outline" className="mt-3 w-full border-[#e0ddd6]">Edit pricing</Button>
          </div>
        ))}
      </div>

      <div className="rounded-xl border-[0.5px] border-[#e0ddd6] bg-white">
        <div className="flex items-center justify-between border-b border-[#e0ddd6] px-4 py-3">
          <h3 className="font-medium text-[#1f1f1d]">Subscription events</h3>
          <div className="relative">
            <select
              value={eventFilter}
              onChange={(event) => setEventFilter(event.target.value)}
              className="h-9 rounded-md border border-[#e0ddd6] bg-white pl-3 pr-8 text-sm"
            >
              <option>All</option>
              <option>Upgraded</option>
              <option>Downgraded</option>
              <option>Trial started</option>
              <option>Cancelled</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-2 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8c877c]" />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-[900px] w-full text-sm">
            <thead>
              <tr className="border-b border-[#e0ddd6] bg-[#faf9f7] text-left text-xs uppercase tracking-wide text-[#7b766d]">
                <th className="px-4 py-3">School</th>
                <th className="px-4 py-3">Event</th>
                <th className="px-4 py-3">From plan</th>
                <th className="px-4 py-3">To plan</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">MRR impact</th>
              </tr>
            </thead>
            <tbody>
              {events.map((event) => (
                <tr key={event.id} className="border-b border-[#efebe3] hover:bg-[#f8f7f4]">
                  <td className="px-4 py-3 font-medium">{event.schoolName}</td>
                  <td className="px-4 py-3">{event.event}</td>
                  <td className="px-4 py-3">{event.fromPlan}</td>
                  <td className="px-4 py-3">{event.toPlan}</td>
                  <td className="px-4 py-3">{new Date(event.date).toLocaleDateString('en-IN')}</td>
                  <td className={`px-4 py-3 font-medium ${event.mrrImpact >= 0 ? 'text-[#3b6d11]' : 'text-[#d85a30]'}`}>
                    {event.mrrImpact >= 0 ? '+' : '-'}{rupee.format(Math.abs(event.mrrImpact))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
