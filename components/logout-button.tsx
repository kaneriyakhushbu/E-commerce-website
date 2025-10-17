"use client"

import { Button } from "@/components/ui/button"
import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import { LogOut } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export function LogoutButton() {
  const { logout, user } = useAuth()
  const router = useRouter()
  const { toast } = useToast()

  const handleLogout = () => {
    logout()
    toast({
      title: "Logged out successfully",
      description: "See you soon!"
    })
    router.push("/")
  }

  if (!user) return null

  return (
    <Button 
      variant="outline" 
      size="sm" 
      onClick={handleLogout}
      className="flex items-center gap-2 hover:bg-red-50 hover:border-red-200 hover:text-red-600"
    >
      <LogOut className="w-4 h-4" />
      Logout
    </Button>
  )
}