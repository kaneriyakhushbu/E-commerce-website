"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { User } from "@/lib/auth-context"
import { Mail, Phone, MapPin } from "lucide-react"

interface ProfileHeaderProps {
  user: User
}

export function ProfileHeader({ user }: ProfileHeaderProps) {
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2)
  }

  return (
    <Card className="mb-8 bg-gradient-to-r from-blue-50 to-indigo-50 border-0 shadow-lg">
      <CardContent className="p-8">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
          <Avatar className="w-24 h-24 border-4 border-white shadow-lg">
            <AvatarImage src="/placeholder-user.jpg" alt={user.name} />
            <AvatarFallback className="text-2xl font-bold bg-gradient-to-br from-blue-500 to-indigo-600 text-white">
              {getInitials(user.name)}
            </AvatarFallback>
          </Avatar>
          
          <div className="flex-1 text-center md:text-left">
            <div className="flex flex-col md:flex-row md:items-center gap-3 mb-4">
              <h1 className="text-3xl font-bold text-gray-900">{user.name}</h1>
              <Badge variant="secondary" className="w-fit">Premium Member</Badge>
            </div>
            
            <div className="space-y-2 text-gray-600">
              <div className="flex items-center justify-center md:justify-start gap-2">
                <Mail className="w-4 h-4" />
                <span>{user.email}</span>
              </div>
              {user.phone && (
                <div className="flex items-center justify-center md:justify-start gap-2">
                  <Phone className="w-4 h-4" />
                  <span>{user.phone}</span>
                </div>
              )}
              {user.address && (
                <div className="flex items-center justify-center md:justify-start gap-2">
                  <MapPin className="w-4 h-4" />
                  <span>{user.address.city}, {user.address.state}</span>
                </div>
              )}
            </div>
          </div>
          
          <div className="flex gap-6 text-center">
            <div>
              <div className="text-2xl font-bold text-blue-600">{user.orders.length}</div>
              <div className="text-sm text-gray-500">Orders</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-green-600">{user.wishlist.length}</div>
              <div className="text-sm text-gray-500">Wishlist</div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}