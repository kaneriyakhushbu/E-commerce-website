"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useAuth } from "@/lib/auth-context"
import { useToast } from "@/hooks/use-toast"
import { Eye, EyeOff, User, Mail, Lock, Sparkles } from "lucide-react"

interface AuthModalProps {
  isOpen: boolean
  onClose: () => void
  onSuccess?: () => void
}

export function AuthModal({ isOpen, onClose, onSuccess }: AuthModalProps) {
  const [isLogin, setIsLogin] = useState(true)
  const [showPassword, setShowPassword] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  })
  const [isLoading, setIsLoading] = useState(false)
  
  const { login, signup } = useAuth()
  const { toast } = useToast()

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      let success = false
      
      if (isLogin) {
        success = await login(formData.email, formData.password)
        if (success) {
          toast({
            title: "Login successful!",
            description: "Welcome back!"
          })
        } else {
          toast({
            title: "Login failed",
            description: "Invalid email or password",
            variant: "destructive"
          })
        }
      } else {
        if (!formData.name) {
          toast({
            title: "Name required",
            description: "Please enter your name",
            variant: "destructive"
          })
          setIsLoading(false)
          return
        }
        
        success = await signup(formData.email, formData.password, formData.name)
        if (success) {
          toast({
            title: "Account created!",
            description: "Welcome to our store!"
          })
        } else {
          toast({
            title: "Signup failed",
            description: "Email already exists or invalid data",
            variant: "destructive"
          })
        }
      }

      if (success) {
        setFormData({ name: "", email: "", password: "" })
        onClose()
        onSuccess?.()
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Something went wrong. Please try again.",
        variant: "destructive"
      })
    } finally {
      setIsLoading(false)
    }
  }

  const toggleMode = () => {
    setIsLogin(!isLogin)
    setFormData({ name: "", email: "", password: "" })
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent 
        className="" 
        style={{ 
          backgroundColor: '#ff6b6b !important',
          borderRadius: '20px !important',
          padding: '24px !important',
          maxWidth: '400px !important',
          border: '3px solid #ffffff !important',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25) !important'
        }}
      >
        <DialogHeader className="text-center pb-4">
          <div className="flex items-center justify-center mb-2">
            <div 
              className="p-2 rounded-full" 
              style={{ background: 'linear-gradient(45deg, #ff9a9e, #fecfef)' }}
            >
              <Sparkles className="w-4 h-4" style={{ color: '#ffffff' }} />
            </div>
          </div>
          <DialogTitle 
            style={{ 
              color: '#ffffff !important',
              textShadow: '2px 2px 4px rgba(0,0,0,0.5) !important',
              fontSize: '20px !important',
              fontWeight: 'bold !important',
              margin: '0 !important'
            }}
          >
            {isLogin ? "Login to Your Account" : "Create New Account"}
          </DialogTitle>
          <DialogDescription className="text-xs mt-1" style={{ color: '#ffffff', opacity: '0.9' }}>
            {isLogin ? "Welcome back!" : "Join us today"}
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {!isLogin && (
            <div className="space-y-1">
              <Label 
                htmlFor="name" 
                className="text-xs font-bold" 
                style={{ color: '#ffffff' }}
              >
                Full Name
              </Label>
              <div className="relative">
                <User className="absolute left-2 top-2.5 h-4 w-4" style={{ color: '#ff6b6b' }} />
                <Input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Enter your full name"
                  className="pl-8 h-10 rounded-lg"
                  style={{
                    background: '#ffffff',
                    border: '2px solid #ff6b6b',
                    color: '#333333'
                  }}
                  required={!isLogin}
                />
              </div>
            </div>
          )}
          
          <div className="space-y-1">
            <Label 
              htmlFor="email" 
              className="text-xs font-bold" 
              style={{ color: '#ffffff' }}
            >
              Email Address
            </Label>
            <div className="relative">
              <Mail className="absolute left-2 top-2.5 h-4 w-4" style={{ color: '#4ecdc4' }} />
              <Input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Enter your email"
                className="pl-8 h-10 rounded-lg"
                style={{
                  background: '#ffffff',
                  border: '2px solid #4ecdc4',
                  color: '#333333'
                }}
                required
              />
            </div>
          </div>
          
          <div className="space-y-1">
            <Label 
              htmlFor="password" 
              className="text-xs font-bold" 
              style={{ color: '#ffffff' }}
            >
              Password
            </Label>
            <div className="relative">
              <Lock className="absolute left-2 top-2.5 h-4 w-4" style={{ color: '#45b7d1' }} />
              <Input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                value={formData.password}
                onChange={handleInputChange}
                placeholder="Enter your password"
                className="pl-8 pr-10 h-10 rounded-lg"
                style={{
                  background: '#ffffff',
                  border: '2px solid #45b7d1',
                  color: '#333333'
                }}
                required
              />
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="absolute right-0.5 top-0.5 h-9 w-9 rounded-lg"
                style={{ background: '#45b7d1', color: '#ffffff' }}
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <EyeOff className="h-3 w-3" />
                ) : (
                  <Eye className="h-3 w-3" />
                )}
              </Button>
            </div>
          </div>
          
          <Button 
            type="submit" 
            style={{ 
              backgroundColor: '#4ecdc4 !important',
              border: '2px solid #ffffff !important',
              width: '100% !important',
              height: '40px !important',
              borderRadius: '8px !important',
              fontWeight: 'bold !important',
              color: '#ffffff !important',
              boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1) !important',
              marginTop: '16px !important'
            }}
            disabled={isLoading}
          >
            {isLoading ? "Please wait..." : (isLogin ? "Sign In" : "Create Account")}
          </Button>
        </form>
        
        <div className="text-center pt-3" style={{ borderTop: '2px solid #ffffff' }}>
          <Button
            type="button"
            variant="ghost"
            onClick={toggleMode}
            className="text-xs font-bold rounded-lg px-3 py-1"
            style={{ 
              color: '#ffffff',
              background: 'rgba(255,255,255,0.2)',
              border: '1px solid #ffffff'
            }}
          >
            {isLogin ? "Create New Account" : "Sign In Instead"}
          </Button>
        </div>
        
        {isLogin && (
          <div 
            className="text-center p-3 rounded-lg mt-2" 
            style={{ 
              background: 'linear-gradient(45deg, #00b894, #00cec9)',
              border: '3px solid #ffffff',
              boxShadow: '0 4px 8px rgba(0,0,0,0.2)'
            }}
          >
            <p className="text-sm font-bold mb-1" style={{ color: '#ffffff' }}>
              🔑 Demo Login Credentials
            </p>
            <p className="text-xs font-bold" style={{ color: '#ffffff' }}>
              Email: Any email (e.g., test@gmail.com)
            </p>
            <p className="text-xs font-bold" style={{ color: '#ffffff' }}>
              Password: password
            </p>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
} 