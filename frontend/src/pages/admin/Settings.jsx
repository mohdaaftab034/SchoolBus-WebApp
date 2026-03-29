import { useMemo, useState } from 'react'
import { AlertTriangle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from '@/components/ui/dialog'

const initialPrices = {
  Basic: 18,
  Pro: 30,
  Enterprise: 45
}

const initialAdmins = [
  { id: 'adm-1', email: 'superadmin@saferoute.in', role: 'Owner', lastLogin: '29 Mar 2026, 09:18 AM' },
  { id: 'adm-2', email: 'ops@saferoute.in', role: 'Operations Admin', lastLogin: '28 Mar 2026, 04:45 PM' },
  { id: 'adm-3', email: 'finance@saferoute.in', role: 'Billing Admin', lastLogin: '28 Mar 2026, 11:22 AM' }
]

export default function Settings() {
  const [prices, setPrices] = useState(initialPrices)
  const [credentials, setCredentials] = useState({ msg91: '', firebase: '', whatsapp: '' })
  const [admins, setAdmins] = useState(initialAdmins)
  const [newAdmin, setNewAdmin] = useState({ email: '', password: '' })
  const [open, setOpen] = useState(false)

  const pricingRows = useMemo(() => ['Basic', 'Pro', 'Enterprise'], [])

  const removeAdmin = (id) => {
    setAdmins((prev) => prev.filter((item) => item.id !== id))
  }

  const addAdmin = () => {
    if (!newAdmin.email || !newAdmin.password) {
      return
    }

    setAdmins((prev) => [
      {
        id: `adm-${prev.length + 1}`,
        email: newAdmin.email,
        role: 'Admin',
        lastLogin: 'Never'
      },
      ...prev
    ])
    setNewAdmin({ email: '', password: '' })
    setOpen(false)
  }

  return (
    <div className="space-y-4">
      <section className="rounded-xl border-[0.5px] border-[#e0ddd6] bg-white p-4">
        <h3 className="font-medium text-[#1f1f1d]">Pricing configuration</h3>
        <div className="mt-4 space-y-3">
          {pricingRows.map((plan) => (
            <div key={plan} className="grid grid-cols-1 gap-3 rounded-lg border border-[#ece8e0] p-3 md:grid-cols-[160px_1fr]">
              <p className="font-medium text-[#1f1f1d]">{plan}</p>
              <div className="flex items-center gap-2">
                <span className="text-sm text-[#6f6a61]">₹</span>
                <input
                  type="number"
                  value={prices[plan]}
                  onChange={(event) => setPrices((prev) => ({ ...prev, [plan]: Number(event.target.value) }))}
                  className="h-9 w-44 rounded-md border border-[#e0ddd6] px-3 text-sm"
                />
                <span className="text-sm text-[#6f6a61]">per student/month</span>
              </div>
            </div>
          ))}
        </div>
        <Button className="mt-4 bg-[#185fa5] hover:bg-[#11497f]">Save pricing</Button>
      </section>

      <section className="rounded-xl border-[0.5px] border-[#e0ddd6] bg-white p-4">
        <h3 className="font-medium text-[#1f1f1d]">SMS and notification config</h3>
        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm text-[#6f6a61]">MSG91 API key</label>
            <input
              type="password"
              value={credentials.msg91}
              onChange={(event) => setCredentials((prev) => ({ ...prev, msg91: event.target.value }))}
              className="h-9 w-full rounded-md border border-[#e0ddd6] px-3 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm text-[#6f6a61]">Firebase server key</label>
            <input
              type="password"
              value={credentials.firebase}
              onChange={(event) => setCredentials((prev) => ({ ...prev, firebase: event.target.value }))}
              className="h-9 w-full rounded-md border border-[#e0ddd6] px-3 text-sm"
            />
          </div>
          <div className="md:col-span-2">
            <label className="mb-1 block text-sm text-[#6f6a61]">WhatsApp Business token</label>
            <input
              type="password"
              value={credentials.whatsapp}
              onChange={(event) => setCredentials((prev) => ({ ...prev, whatsapp: event.target.value }))}
              className="h-9 w-full rounded-md border border-[#e0ddd6] px-3 text-sm"
            />
          </div>
        </div>
        <Button className="mt-4 bg-[#185fa5] hover:bg-[#11497f]">Save credentials</Button>
      </section>

      <section className="rounded-xl border-[0.5px] border-[#e0ddd6] bg-white p-4">
        <div className="flex items-center justify-between">
          <h3 className="font-medium text-[#1f1f1d]">Admin account management</h3>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button className="bg-[#185fa5] hover:bg-[#11497f]">Add admin user</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add admin user</DialogTitle>
                <DialogDescription>Create a new admin account with a temporary password.</DialogDescription>
              </DialogHeader>
              <div className="space-y-3">
                <div>
                  <label className="mb-1 block text-sm">Email</label>
                  <input
                    type="email"
                    value={newAdmin.email}
                    onChange={(event) => setNewAdmin((prev) => ({ ...prev, email: event.target.value }))}
                    className="h-9 w-full rounded-md border border-[#e0ddd6] px-3 text-sm"
                    placeholder="admin@saferoute.in"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-sm">Temporary password</label>
                  <input
                    type="password"
                    value={newAdmin.password}
                    onChange={(event) => setNewAdmin((prev) => ({ ...prev, password: event.target.value }))}
                    className="h-9 w-full rounded-md border border-[#e0ddd6] px-3 text-sm"
                    placeholder="Temporary password"
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
                <Button className="bg-[#185fa5] hover:bg-[#11497f]" onClick={addAdmin}>Add user</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#e0ddd6] bg-[#faf9f7] text-left text-xs uppercase tracking-wide text-[#7b766d]">
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3">Last login</th>
                <th className="px-4 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {admins.map((admin) => (
                <tr key={admin.id} className="border-b border-[#efebe3] hover:bg-[#f8f7f4]">
                  <td className="px-4 py-3 font-medium">{admin.email}</td>
                  <td className="px-4 py-3">{admin.role}</td>
                  <td className="px-4 py-3">{admin.lastLogin}</td>
                  <td className="px-4 py-3 text-right">
                    <Button variant="outline" className="h-8 border-[#e0ddd6]" onClick={() => removeAdmin(admin.id)}>
                      Remove
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="rounded-xl border border-[#d85a30] bg-[#fff8f6] p-4">
        <h3 className="font-medium text-[#8f2e12]">Danger zone</h3>
        <p className="mt-1 text-sm text-[#b14624]">These actions can impact platform data. Proceed carefully.</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Button variant="outline" className="border-[#d85a30] text-[#d85a30]">Export all data</Button>
          <Button variant="outline" className="border-[#d85a30] text-[#d85a30]">Wipe test data</Button>
        </div>
        <p className="mt-3 flex items-center gap-2 text-xs text-[#b14624]">
          <AlertTriangle className="h-3.5 w-3.5" />
          Wipe action cannot be undone once confirmed.
        </p>
      </section>
    </div>
  )
}
