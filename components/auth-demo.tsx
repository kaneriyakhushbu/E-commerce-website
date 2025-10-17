"use client"

import { QuickAuth } from "./quick-auth"
import { LogoutButton } from "./logout-button"
import { useAuth } from "@/lib/auth-context"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export function AuthDemo() {
  const { isAuthenticated, user } = useAuth()

  return (
    <div className="max-w-md mx-auto space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Authentication Status</CardTitle>
        </CardHeader>
        <CardContent>
          {isAuthenticated ? (
            <div className="space-y-3">
              <p className="text-green-600 font-medium">✅ Logged in as: {user?.name}</p>
              <p className="text-sm text-gray-600">Email: {user?.email}</p>
              <LogoutButton />
              <Button asChild className="w-full">
                <Link href="/dashboard">Go to Dashboard</Link>
              </Button>
            </div>
          ) : (
            <div className="space-y-3">
              <p className="text-red-600 font-medium">❌ Not logged in</p>
              <QuickAuth />
              <Button asChild variant="outline" className="w-full">
                <Link href="/auth">Full Auth Page</Link>
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}