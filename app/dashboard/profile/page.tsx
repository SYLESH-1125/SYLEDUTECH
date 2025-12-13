"use client"

import type React from "react"

import { useState } from "react"
import { DashboardHeader } from "@/components/dashboard/header"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Camera, CheckCircle } from "lucide-react"

export default function ProfilePage() {
  const [formData, setFormData] = useState({
    fullName: "John Carter",
    email: "john.carter@email.com",
    phone: "+1 234 567 8900",
    bio: "Passionate educator with a focus on making complex topics simple and engaging for students.",
    experience: "5-10",
    subjects: "Physics, Mathematics",
  })
  const [saved, setSaved] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <>
      <DashboardHeader title="Profile" />

      <main className="p-6">
        <div className="max-w-2xl mx-auto">
          {/* Success Alert */}
          {saved && (
            <div className="bg-[#34A853] text-white border-4 border-black rounded-2xl p-4 mb-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex items-center gap-3">
              <CheckCircle className="w-6 h-6" />
              <p className="font-bold">Profile Updated Successfully!</p>
            </div>
          )}

          {/* Profile Card */}
          <div className="bg-white border-4 border-black rounded-2xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
            {/* Avatar Section */}
            <div className="p-6 border-b-4 border-black flex flex-col sm:flex-row items-center gap-6">
              <div className="relative">
                <Avatar className="w-24 h-24 border-4 border-black">
                  <AvatarImage src="/placeholder.svg?height=96&width=96" alt="Profile" />
                  <AvatarFallback className="bg-[#2F81F7] text-white text-2xl font-bold">JC</AvatarFallback>
                </Avatar>
                <button className="absolute bottom-0 right-0 w-10 h-10 bg-[#0B0B0B] text-white rounded-full flex items-center justify-center border-3 border-black">
                  <Camera className="w-5 h-5" />
                </button>
              </div>
              <div className="text-center sm:text-left">
                <h2 className="text-2xl font-bold">{formData.fullName}</h2>
                <p className="text-[#393939]">{formData.email}</p>
                <div className="mt-2 inline-flex items-center gap-2 bg-[#FFC224] px-3 py-1 rounded-lg border-2 border-black">
                  <span className="font-semibold text-sm">
                    {formData.experience === "5-10" ? "5-10" : formData.experience} Years Experience
                  </span>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              {/* Full Name */}
              <div className="space-y-2">
                <Label htmlFor="fullName" className="text-base font-semibold">
                  Full Name
                </Label>
                <Input
                  id="fullName"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="h-12 border-3 border-black rounded-xl text-base focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-[#2F81F7]"
                />
              </div>

              {/* Email */}
              <div className="space-y-2">
                <Label htmlFor="email" className="text-base font-semibold">
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="h-12 border-3 border-black rounded-xl text-base focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-[#2F81F7]"
                />
              </div>

              {/* Phone */}
              <div className="space-y-2">
                <Label htmlFor="phone" className="text-base font-semibold">
                  Phone Number
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="h-12 border-3 border-black rounded-xl text-base focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-[#2F81F7]"
                />
              </div>

              {/* Bio */}
              <div className="space-y-2">
                <Label htmlFor="bio" className="text-base font-semibold">
                  Bio
                </Label>
                <Textarea
                  id="bio"
                  value={formData.bio}
                  onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                  className="min-h-[100px] border-3 border-black rounded-xl text-base focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-[#2F81F7] resize-none"
                />
              </div>

              {/* Teaching Experience */}
              <div className="space-y-2">
                <Label className="text-base font-semibold">Teaching Experience</Label>
                <Select
                  value={formData.experience}
                  onValueChange={(value) => setFormData({ ...formData, experience: value })}
                >
                  <SelectTrigger className="h-12 border-3 border-black rounded-xl text-base focus:ring-0 focus:ring-offset-0">
                    <SelectValue />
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

              {/* Subjects */}
              <div className="space-y-2">
                <Label htmlFor="subjects" className="text-base font-semibold">
                  Subjects
                </Label>
                <Input
                  id="subjects"
                  value={formData.subjects}
                  onChange={(e) => setFormData({ ...formData, subjects: e.target.value })}
                  placeholder="e.g., Physics, Mathematics, Chemistry"
                  className="h-12 border-3 border-black rounded-xl text-base focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-[#2F81F7]"
                />
              </div>

              {/* Save Button */}
              <Button
                type="submit"
                className="w-full h-14 bg-[#0B0B0B] text-white hover:bg-black/90 rounded-xl text-lg font-semibold border-3 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] transition-all"
              >
                Save Changes
              </Button>
            </form>
          </div>
        </div>
      </main>
    </>
  )
}
