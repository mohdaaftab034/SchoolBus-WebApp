import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { MoreHorizontal, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'
import { schools as schoolData } from '@/data/adminMockData'

const perPage = 10

const statusStyles = {
  Active: 'bg-[#eaf3de] text-[#3b6d11]',
  Trial: 'bg-[#faeeda] text-[#ba7517]',
  Overdue: 'bg-[#faece7] text-[#d85a30]',
  Suspended: 'bg-[#ebe9e3] text-[#6f6a61]'
}

const planStyles = {
  Basic: 'bg-[#ebe9e3] text-[#5f5a51]',
  Pro: 'bg-[#e6f1fb] text-[#185fa5]',
  Enterprise: 'bg-[#eeedfe] text-[#5c4dc5]'
}

const rupee = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0
})

export default function Schools() {
  const [search, setSearch] = useState('')
  const [plan, setPlan] = useState('All')
  const [status, setStatus] = useState('All')
  const [stateFilter, setStateFilter] = useState('All')
  const [page, setPage] = useState(1)

  const states = useMemo(() => {
    const values = Array.from(new Set(schoolData.map((school) => school.state)))
    return ['All', ...values]
  }, [])

  const filtered = useMemo(() => {
    return schoolData.filter((school) => {
      const matchesSearch =
        school.name.toLowerCase().includes(search.toLowerCase()) ||
        school.city.toLowerCase().includes(search.toLowerCase())

      const matchesPlan = plan === 'All' || school.plan === plan
      const matchesStatus = status === 'All' || school.status === status
      const matchesState = stateFilter === 'All' || school.state === stateFilter

      return matchesSearch && matchesPlan && matchesStatus && matchesState
    })
  }, [search, plan, status, stateFilter])

  const pageCount = Math.max(1, Math.ceil(filtered.length / perPage))
  const paginated = filtered.slice((page - 1) * perPage, page * perPage)

  const changePage = (next) => {
    setPage(Math.max(1, Math.min(pageCount, next)))
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-end gap-2">
        <Button variant="outline" className="border-[#e0ddd6]">Export CSV</Button>
        <Button className="bg-[#185fa5] hover:bg-[#11497f]">+ Onboard school</Button>
      </div>

      <div className="rounded-xl border-[0.5px] border-[#e0ddd6] bg-white p-4">
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-4">
          <div className="relative lg:col-span-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8d877d]" />
            <input
              value={search}
              onChange={(event) => {
                setSearch(event.target.value)
                setPage(1)
              }}
              placeholder="Search schools"
              className="h-9 w-full rounded-md border border-[#e0ddd6] bg-white pl-9 pr-3 text-sm outline-none focus:border-[#185fa5]"
            />
          </div>

          <select
            value={plan}
            onChange={(event) => {
              setPlan(event.target.value)
              setPage(1)
            }}
            className="h-9 rounded-md border border-[#e0ddd6] bg-white px-3 text-sm"
          >
            <option>All</option>
            <option>Basic</option>
            <option>Pro</option>
            <option>Enterprise</option>
          </select>

          <select
            value={status}
            onChange={(event) => {
              setStatus(event.target.value)
              setPage(1)
            }}
            className="h-9 rounded-md border border-[#e0ddd6] bg-white px-3 text-sm"
          >
            <option>All</option>
            <option>Active</option>
            <option>Trial</option>
            <option>Overdue</option>
            <option>Suspended</option>
          </select>

          <select
            value={stateFilter}
            onChange={(event) => {
              setStateFilter(event.target.value)
              setPage(1)
            }}
            className="h-9 rounded-md border border-[#e0ddd6] bg-white px-3 text-sm"
          >
            {states.map((stateName) => (
              <option key={stateName}>{stateName}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border-[0.5px] border-[#e0ddd6] bg-white">
        <div className="overflow-x-auto">
          <table className="min-w-[1120px] w-full text-sm">
            <thead>
              <tr className="border-b border-[#e0ddd6] bg-[#faf9f7] text-left text-xs uppercase tracking-wide text-[#7b766d]">
                <th className="px-4 py-3 font-medium">School</th>
                <th className="px-4 py-3 font-medium">Students</th>
                <th className="px-4 py-3 font-medium">Buses</th>
                <th className="px-4 py-3 font-medium">Plan</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">MRR</th>
                <th className="px-4 py-3 font-medium">Joined date</th>
                <th className="px-4 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginated.map((school) => (
                <tr key={school.id} className="border-b border-[#efebe3] hover:bg-[#f8f7f4]">
                  <td className="px-4 py-3">
                    <Link to={`/admin/schools/${school.id}`} className="font-medium text-[#1f1f1d] hover:text-[#185fa5]">
                      {school.name}
                    </Link>
                    <p className="text-xs text-[#7f7a71]">{school.city}, {school.state}</p>
                  </td>
                  <td className="px-4 py-3 text-[#5f5a51]">{school.studentCount.toLocaleString('en-IN')}</td>
                  <td className="px-4 py-3 text-[#5f5a51]">{school.busCount}</td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${planStyles[school.plan]}`}>
                      {school.plan}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[school.status]}`}>
                      {school.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-medium text-[#1f1f1d]">{rupee.format(school.mrr)}</td>
                  <td className="px-4 py-3 text-[#5f5a51]">
                    {new Date(school.joinedDate).toLocaleDateString('en-IN', {
                      day: '2-digit',
                      month: 'short',
                      year: 'numeric'
                    })}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon-sm" className="text-[#6f6a61]">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-44">
                        <DropdownMenuItem>View details</DropdownMenuItem>
                        <DropdownMenuItem>Change plan</DropdownMenuItem>
                        <DropdownMenuItem>Send message</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>Suspend school</DropdownMenuItem>
                        <DropdownMenuItem variant="destructive">Delete school</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between border-t border-[#e0ddd6] px-4 py-3">
          <p className="text-xs text-[#77736a]">
            Showing {(page - 1) * perPage + 1}-{Math.min(page * perPage, filtered.length)} of {filtered.length}
          </p>
          <div className="flex items-center gap-2">
            <Button variant="outline" className="h-8 border-[#e0ddd6]" onClick={() => changePage(page - 1)} disabled={page === 1}>
              Previous
            </Button>
            <span className="text-sm text-[#5f5a51]">Page {page} of {pageCount}</span>
            <Button variant="outline" className="h-8 border-[#e0ddd6]" onClick={() => changePage(page + 1)} disabled={page === pageCount}>
              Next
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
