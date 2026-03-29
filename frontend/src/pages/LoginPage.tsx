'use client'

import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Bus, Eye, EyeOff } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { toast } from 'sonner'

type UserRole = 'school' | 'driver' | 'parent'

export default function LoginPage() {
  const navigate = useNavigate()
  const [role, setRole] = useState<UserRole>('school')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      await new Promise((resolve) => setTimeout(resolve, 250))
      toast.success('Redirecting...')

      if (role === 'driver') {
        navigate('/driver')
      } else if (role === 'parent') {
        navigate('/parent')
      } else {
        navigate('/dashboard')
      }
    } catch {
      toast.error('Redirect failed')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <div className="flex items-center gap-2 text-primary">
            <Bus className="h-10 w-10" />
            <span className="text-3xl font-bold">SafeRoute</span>
          </div>
          <p className="mt-2 text-muted-foreground">School Bus Tracking Platform</p>
        </div>

        {/* Login Card */}
        <div className="bg-card rounded-lg border border-border p-6">
          <h1 className="text-xl font-semibold text-center mb-6 text-foreground">Sign in to your account</h1>

          {/* Role Tabs */}
          <Tabs value={role} onValueChange={(v) => setRole(v as UserRole)} className="mb-6">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="school">School</TabsTrigger>
              <TabsTrigger value="driver">Driver</TabsTrigger>
              <TabsTrigger value="parent">Parent</TabsTrigger>
            </TabsList>
          </Tabs>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="admin@school.edu.in"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="h-10"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="h-10 pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              className="w-full h-10 bg-primary hover:bg-primary/90 text-primary-foreground"
              disabled={isLoading}
            >
              {isLoading ? 'Signing in...' : 'Login'}
            </Button>
          </form>

          <div className="mt-4 text-center">
            <Link 
              to="/register" 
              className="text-sm text-primary hover:underline"
            >
              New school? Register free
            </Link>
          </div>
        </div>

        {/* Demo credentials hint */}
        <p className="mt-4 text-center text-xs text-muted-foreground">
          Demo: Use any email and password (6+ characters) to login
        </p>
      </div>
    </div>
  )
}
