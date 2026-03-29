import { Fragment, useState } from 'react'
import { Button } from '@/components/ui/button'
import { ChevronDown, Eye, Trash2 } from 'lucide-react'
import { sentAnnouncements } from '@/data/adminMockData'

export default function Notifications() {
  const [targetType, setTargetType] = useState('All schools')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [preview, setPreview] = useState(false)
  const [expanded, setExpanded] = useState(null)

  return (
    <div className="grid grid-cols-1 gap-4 xl:grid-cols-5">
      <section className="space-y-4 rounded-xl border-[0.5px] border-[#e0ddd6] bg-white p-4 xl:col-span-2">
        <h3 className="text-lg font-semibold text-[#1f1f1d]">Send announcement to schools</h3>

        <div>
          <label className="mb-1 block text-sm text-[#6f6a61]">To:</label>
          <div className="relative">
            <select
              value={targetType}
              onChange={(event) => setTargetType(event.target.value)}
              className="h-9 w-full rounded-md border border-[#e0ddd6] bg-white pl-3 pr-8 text-sm"
            >
              <option>All schools</option>
              <option>By plan</option>
              <option>By state</option>
              <option>Specific schools</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-2 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8c877c]" />
          </div>
        </div>

        {targetType === 'Specific schools' && (
          <div>
            <label className="mb-1 block text-sm text-[#6f6a61]">Search schools</label>
            <input className="h-9 w-full rounded-md border border-[#e0ddd6] px-3 text-sm" placeholder="Type school name" />
          </div>
        )}

        <div>
          <label className="mb-1 block text-sm text-[#6f6a61]">Subject</label>
          <input
            value={subject}
            onChange={(event) => setSubject(event.target.value)}
            className="h-9 w-full rounded-md border border-[#e0ddd6] px-3 text-sm"
            placeholder="Enter announcement subject"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm text-[#6f6a61]">Message</label>
          <textarea
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            rows={6}
            className="w-full rounded-md border border-[#e0ddd6] p-3 text-sm"
            placeholder="Write your message to school admins"
          />
        </div>

        <div className="flex items-center justify-between">
          <Button variant="outline" className="border-[#e0ddd6]" onClick={() => setPreview((prev) => !prev)}>
            {preview ? 'Hide preview' : 'Preview'}
          </Button>
          <div className="flex items-center gap-2">
            <Button className="bg-[#185fa5] hover:bg-[#11497f]">Send now</Button>
            <Button variant="outline" className="border-[#e0ddd6]">Schedule</Button>
          </div>
        </div>

        {preview && (
          <div className="rounded-lg border border-[#e0ddd6] bg-[#faf9f7] p-3">
            <p className="text-xs uppercase tracking-wide text-[#8c877c]">Preview</p>
            <p className="mt-2 font-medium text-[#1f1f1d]">{subject || 'Announcement subject'}</p>
            <p className="mt-1 text-sm text-[#5f5a51]">{message || 'Announcement message body appears here.'}</p>
          </div>
        )}
      </section>

      <section className="rounded-xl border-[0.5px] border-[#e0ddd6] bg-white xl:col-span-3">
        <div className="border-b border-[#e0ddd6] px-4 py-3">
          <h3 className="font-medium text-[#1f1f1d]">Sent notifications history</h3>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-[780px] w-full text-sm">
            <thead>
              <tr className="border-b border-[#e0ddd6] bg-[#faf9f7] text-left text-xs uppercase tracking-wide text-[#7b766d]">
                <th className="px-4 py-3">Subject</th>
                <th className="px-4 py-3">Recipients</th>
                <th className="px-4 py-3">Sent at</th>
                <th className="px-4 py-3">Opened (%)</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {sentAnnouncements.map((item) => (
                <Fragment key={item.id}>
                  <tr
                    className="cursor-pointer border-b border-[#efebe3] hover:bg-[#f8f7f4]"
                    onClick={() => setExpanded((prev) => (prev === item.id ? null : item.id))}
                  >
                    <td className="px-4 py-3 font-medium text-[#1f1f1d]">{item.subject}</td>
                    <td className="px-4 py-3">{item.recipients}</td>
                    <td className="px-4 py-3">{item.sentAt}</td>
                    <td className="px-4 py-3">{item.openedPercent}%</td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="icon-sm"><Eye className="h-4 w-4" /></Button>
                        <Button variant="ghost" size="icon-sm" className="text-[#d85a30]"><Trash2 className="h-4 w-4" /></Button>
                      </div>
                    </td>
                  </tr>
                  {expanded === item.id && (
                    <tr>
                      <td colSpan={5} className="bg-[#fcfbf8] px-4 py-3 text-sm text-[#5f5a51] border-b border-[#efebe3]">
                        {item.message}
                      </td>
                    </tr>
                  )}
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
