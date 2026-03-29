import { Navigate, Route, Routes } from 'react-router-dom'
import LoginPage from '@/pages/LoginPage'
import RegisterPage from '@/pages/RegisterPage'
import DriverPage from '@/pages/DriverPage'
import ParentPage from '@/pages/ParentPage'
import PublicTrackingPage from '@/pages/track/TrackingPage'
import DashboardLayout from '@/layouts/DashboardLayout'
import DashboardPage from '@/pages/dashboard/DashboardPage'
import DashboardTrackingPage from '@/pages/dashboard/TrackingPage'
import BusesPage from '@/pages/dashboard/BusesPage'
import DriversPage from '@/pages/dashboard/DriversPage'
import StudentsPage from '@/pages/dashboard/StudentsPage'
import RoutesPage from '@/pages/dashboard/RoutesPage'
import ReportsPage from '@/pages/dashboard/ReportsPage'
import SettingsPage from '@/pages/dashboard/SettingsPage'
import AdminLayout from '@/pages/admin/AdminLayout'
import AdminDashboard from '@/pages/admin/AdminDashboard'
import Schools from '@/pages/admin/Schools'
import SchoolDetail from '@/pages/admin/SchoolDetail'
import Subscriptions from '@/pages/admin/Subscriptions'
import Revenue from '@/pages/admin/Revenue'
import AdminNotifications from '@/pages/admin/Notifications'
import AdminSettings from '@/pages/admin/Settings'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/admin/dashboard" replace />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/driver" element={<DriverPage />} />
      <Route path="/parent" element={<ParentPage />} />
      <Route path="/track/:token" element={<PublicTrackingPage />} />

      <Route path="/dashboard" element={<DashboardLayout />}>
        <Route index element={<DashboardPage />} />
        <Route path="tracking" element={<DashboardTrackingPage />} />
        <Route path="buses" element={<BusesPage />} />
        <Route path="drivers" element={<DriversPage />} />
        <Route path="students" element={<StudentsPage />} />
        <Route path="routes" element={<RoutesPage />} />
        <Route path="reports" element={<ReportsPage />} />
        <Route path="settings" element={<SettingsPage />} />
      </Route>

      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="schools" element={<Schools />} />
        <Route path="schools/:schoolId" element={<SchoolDetail />} />
        <Route path="subscriptions" element={<Subscriptions />} />
        <Route path="revenue" element={<Revenue />} />
        <Route path="notifications" element={<AdminNotifications />} />
        <Route path="settings" element={<AdminSettings />} />
      </Route>

      <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
    </Routes>
  )
}
