"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useAuth } from "@/lib/auth-context"
import { useToast } from "@/hooks/use-toast"
import { LogIn, LogOut, User } from "lucide-react"

export function QuickAuth() {
  const { user, login, logout, isAuthenticated } = useAuth()
  const { toast } = useToast()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    const success = await login(email, password)
    if (success) {
      toast({ title: "Login successful!" })
      setEmail("")
      setPassword("")
    } else {
      toast({ title: "Login failed", variant: "destructive" })
    }
    setLoading(false)
  }

  const handleLogout = () => {
    logout()
    toast({ title: "Logged out successfully" })
  }

  if (isAuthenticated) {
    return (
      <div className="flex items-center gap-2 p-3 bg-green-50 rounded-lg">
        <User className="w-4 h-4 text-green-600" />
        <span className="text-sm font-medium text-green-800">{user?.name}</span>
        <Button size="sm" variant="outline" onClick={handleLogout}>
          <LogOut className="w-3 h-3 mr-1" />
          Logout
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={handleLogin} className="space-y-2 p-3 bg-blue-50 rounded-lg">
      <Input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        className="h-8 text-sm"
      />
      <Input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
        className="h-8 text-sm"
      />
      <Button type="submit" size="sm" disabled={loading} className="w-full">
        <LogIn className="w-3 h-3 mr-1" />
        {loading ? "..." : "Login"}
      </Button>
      <p className="text-xs text-blue-600">Demo: any email + "password"</p>
    </form>
  )
}