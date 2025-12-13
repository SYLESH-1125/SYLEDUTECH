"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Mail, Lock, Eye, EyeOff, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import Image from "next/image"

export default function SignUpPage() {
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    experience: "",
  })

  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault()
    router.push("/dashboard")
  }

  return (
    <main className="min-h-screen bg-[#FFFFFF] flex">
      <div className="hidden lg:flex lg:w-1/2 bg-[#FF6B7A] relative overflow-hidden items-center justify-center p-12">
        {/* Decorative shapes */}
        <div className="absolute top-16 right-16 w-24 h-24 bg-[#FFC224] border-4 border-black rounded-full shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]" />
        <div className="absolute bottom-24 right-24 w-16 h-16 bg-[#6366F1] border-4 border-black rounded-2xl -rotate-12 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]" />
        <div className="absolute top-1/3 left-8 w-14 h-14 bg-[#2F81F7] border-4 border-black rounded-xl rotate-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]" />
        <div className="absolute bottom-16 left-16 w-20 h-20 bg-[#34A853] border-4 border-black rounded-3xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]" />

        <div className="relative z-10 text-center">
          <div className="w-64 h-64 mx-auto mb-8 bg-white border-4 border-black rounded-full overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
            <Image
              src="/images/about-me.svg"
              alt="Join us illustration"
              width={256}
              height={256}
              className="w-full h-full object-cover"
            />
          </div>
          <h2 className="text-4xl font-bold text-white mb-4">Start Teaching Today!</h2>
          <p className="text-white/90 text-lg max-w-sm mx-auto">
            Join our community of educators and make a difference in students' lives.
          </p>

          {/* Stats */}
          <div className="flex justify-center gap-8 mt-8">
            <div className="bg-white border-3 border-black rounded-2xl px-6 py-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <p className="text-2xl font-bold text-[#0B0B0B]">500+</p>
              <p className="text-sm text-[#393939]">Teachers</p>
            </div>
            <div className="bg-white border-3 border-black rounded-2xl px-6 py-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <p className="text-2xl font-bold text-[#0B0B0B]">10K+</p>
              <p className="text-sm text-[#393939]">Students</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center px-4 py-8 overflow-y-auto">
        <div className="w-full max-w-md my-8">
          {/* Logo */}
          <div className="flex justify-center mb-8">
            <div className="w-14 h-14 bg-black rounded-full flex items-center justify-center border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <div className="w-8 h-8 bg-white rounded-full"></div>
            </div>
          </div>

          {/* Sign Up Card */}
          <div className="bg-white border-4 border-black rounded-3xl p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
            <h1 className="text-3xl font-bold text-center mb-2">Create Account</h1>
            <p className="text-[#393939] text-center mb-8">Join us and start teaching today</p>

            <form onSubmit={handleSignUp} className="space-y-4">
              {/* Full Name Input */}
              <div className="space-y-2">
                <Label htmlFor="fullName" className="text-base font-semibold">
                  Full Name
                </Label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#393939]" />
                  <Input
                    id="fullName"
                    type="text"
                    placeholder="Enter your full name"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="pl-12 h-14 border-3 border-black rounded-xl text-base focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-[#FF6B7A]"
                    required
                  />
                </div>
              </div>

              {/* Email Input */}
              <div className="space-y-2">
                <Label htmlFor="email" className="text-base font-semibold">
                  Email
                </Label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#393939]" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="pl-12 h-14 border-3 border-black rounded-xl text-base focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-[#FF6B7A]"
                    required
                  />
                </div>
              </div>

              {/* Password Input */}
              <div className="space-y-2">
                <Label htmlFor="password" className="text-base font-semibold">
                  Password
                </Label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#393939]" />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Create a password"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="pl-12 pr-12 h-14 border-3 border-black rounded-xl text-base focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-[#FF6B7A]"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#393939] hover:text-black"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {/* Confirm Password Input */}
              <div className="space-y-2">
                <Label htmlFor="confirmPassword" className="text-base font-semibold">
                  Confirm Password
                </Label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#393939]" />
                  <Input
                    id="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Confirm your password"
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                    className="pl-12 pr-12 h-14 border-3 border-black rounded-xl text-base focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-[#FF6B7A]"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#393939] hover:text-black"
                  >
                    {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {/* Teaching Experience Dropdown */}
              <div className="space-y-2">
                <Label htmlFor="experience" className="text-base font-semibold">
                  Teaching Experience (Years)
                </Label>
                <Select
                  value={formData.experience}
                  onValueChange={(value) => setFormData({ ...formData, experience: value })}
                >
                  <SelectTrigger className="h-14 border-3 border-black rounded-xl text-base focus:ring-0 focus:ring-offset-0 focus:border-[#FF6B7A]">
                    <SelectValue placeholder="Select your experience" />
                  </SelectTrigger>
                  <SelectContent className="border-3 border-black rounded-xl">
                    <SelectItem value="0-1">0-1 Years</SelectItem>
                    <SelectItem value="1-3">1-3 Years</SelectItem>
                    <SelectItem value="3-5">3-5 Years</SelectItem>
                    <SelectItem value="5-10">5-10 Years</SelectItem>
                    <SelectItem value="10+">10+ Years</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Create Account Button */}
              <Button
                type="submit"
                className="w-full h-14 bg-[#FF6B7A] text-white hover:bg-[#FF5A6A] rounded-xl text-lg font-semibold border-3 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] transition-all mt-6"
              >
                Create Account
              </Button>
            </form>

            {/* Login Link */}
            <p className="text-center mt-6 text-[#393939]">
              Already have an account?{" "}
              <Link href="/login" className="text-[#FF6B7A] font-semibold hover:underline">
                Login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}
