"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Eye, EyeOff, Lock, Mail, Shield, AlertCircle } from "lucide-react"

export default function AdminLogin() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const router = useRouter()
  const searchParams = useSearchParams()
  const redirectTo = searchParams.get("redirect") || "/admin/dashboard"

  // Check if already authenticated
  useEffect(() => {
    const checkAuth = () => {
      if (typeof window !== "undefined") {
        const adminAuth = localStorage.getItem("adminAuth") || document.cookie.includes("adminAuth=true")
        if (adminAuth === "true" || adminAuth) {
          router.push(redirectTo)
        }
      }
    }
    checkAuth()
  }, [router, redirectTo])

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    try {
      // Simulate login process
      await new Promise((resolve) => setTimeout(resolve, 1000))

      if (email === "admin@mono.com" && password === "admin123") {
        // Set authentication in both localStorage and cookies
        if (typeof window !== "undefined") {
          localStorage.setItem("adminAuth", "true")
          if (rememberMe) {
            localStorage.setItem("adminRemember", "true")
          }
        }

        // Set cookie for server-side middleware
        document.cookie = `adminAuth=true; path=/; ${rememberMe ? "max-age=2592000" : "session"}`

        // Force a small delay to ensure cookie is set
        setTimeout(() => {
          router.push(redirectTo)
          // Force page refresh to ensure middleware picks up the cookie
          window.location.href = redirectTo
        }, 100)
      } else {
        setError("Invalid email or password. Please try again.")
      }
    } catch (err) {
      setError("Login failed. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-mono-50 dark:bg-mono-950 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex items-center justify-center gap-2 mb-4"
          >
            <div className="relative h-12 w-12 rounded-full bg-black dark:bg-white">
              <div className="absolute inset-2 rounded-full bg-white dark:bg-black"></div>
            </div>
            <span className="text-2xl font-bold font-heading">MONO</span>
          </motion.div>
          <h1 className="text-2xl font-bold mb-2">Admin Login</h1>
          <p className="text-mono-500 dark:text-mono-400">Access your admin dashboard</p>
        </div>

        <Card className="border-mono-200 dark:border-mono-800 rounded-none">
          <CardHeader className="text-center">
            <CardTitle className="flex items-center justify-center gap-2">
              <Shield className="h-5 w-5" />
              Secure Access
            </CardTitle>
          </CardHeader>
          <CardContent>
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-4 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 text-sm flex items-center gap-2"
              >
                <AlertCircle className="h-4 w-4" />
                {error}
              </motion.div>
            )}

            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-mono-500 dark:text-mono-400" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="admin@mono.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10 rounded-none"
                    required
                    disabled={isLoading}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-mono-500 dark:text-mono-400" />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10 pr-10 rounded-none"
                    required
                    disabled={isLoading}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="absolute right-0 top-0 h-full px-3 rounded-none"
                    onClick={() => setShowPassword(!showPassword)}
                    disabled={isLoading}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="remember"
                    checked={rememberMe}
                    onCheckedChange={(checked) => setRememberMe(checked as boolean)}
                    disabled={isLoading}
                  />
                  <Label htmlFor="remember" className="text-sm">
                    Remember me
                  </Label>
                </div>
                <Button variant="link" className="text-sm p-0 h-auto" disabled={isLoading}>
                  Forgot password?
                </Button>
              </div>

              <Button type="submit" className="w-full rounded-none" disabled={isLoading}>
                {isLoading ? (
                  <div className="flex items-center gap-2">
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                    Signing in...
                  </div>
                ) : (
                  "Sign In"
                )}
              </Button>
            </form>

            <div className="mt-6 p-4 bg-mono-100 dark:bg-mono-900 border border-mono-200 dark:border-mono-800">
              <p className="text-xs text-mono-500 dark:text-mono-400 mb-2">Demo Credentials:</p>
              <p className="text-xs font-mono">Email: admin@mono.com</p>
              <p className="text-xs font-mono">Password: admin123</p>
            </div>
          </CardContent>
        </Card>

        <div className="text-center mt-6">
          <p className="text-xs text-mono-500 dark:text-mono-400">Protected by MONO Security • Version 2.0</p>
        </div>
      </motion.div>
    </div>
  )
}
