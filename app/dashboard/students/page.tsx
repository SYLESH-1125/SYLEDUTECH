"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { DashboardHeader } from "@/components/dashboard/header"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Search, Users, TrendingUp, Award, Clock, Phone, Mail, Eye, Calendar, BookOpen } from "lucide-react"
import { toast } from "sonner"
import type { Student } from "@/lib/types/teacher"

export default function StudentsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [performanceFilter, setPerformanceFilter] = useState("all")
  const [students, setStudents] = useState<Student[]>([])
  const [loading, setLoading] = useState(true)
  const [displayCount, setDisplayCount] = useState(20)

  useEffect(() => {
    fetchStudents()
  }, [])

  async function fetchStudents() {
    try {
      setLoading(true)
      const response = await fetch("/api/teacher/students")
      const data = await response.json()

      if (data.success) {
        setStudents(data.data.students)
      } else {
        toast.error(data.message || "Failed to fetch students")
      }
    } catch (error) {
      console.error("Error fetching students:", error)
      toast.error("Failed to load students")
    } finally {
      setLoading(false)
    }
  }

  const filteredStudents = students.filter((student) => {
    const matchesSearch =
      student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.class.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesPerformance = performanceFilter === "all" || student.overallPerformance === performanceFilter
    return matchesSearch && matchesPerformance
  })

  const displayedStudents = filteredStudents.slice(0, displayCount)
  const hasMore = displayCount < filteredStudents.length

  const loadMore = () => {
    setDisplayCount(prev => Math.min(prev + 20, filteredStudents.length))
  }

  const showAll = () => {
    setDisplayCount(filteredStudents.length)
  }

  const getPerformanceBadgeColor = (performance: Student["overallPerformance"]) => {
    switch (performance) {
      case "Good":
        return "bg-[#34A853] text-white"
      case "Average":
        return "bg-[#FFC224] text-black"
      case "Weak":
        return "bg-[#FF4A60] text-white"
      default:
        return "bg-gray-400 text-white"
    }
  }

  const handleCallParent = (student: Student) => {
    window.location.href = `tel:${student.parentPhone}`
    toast.success(`Calling ${student.parentName}...`)
  }

  const handleEmailParent = (student: Student) => {
    window.location.href = `mailto:${student.parentEmail}?subject=Regarding ${student.name}`
    toast.success("Opening email client...")
  }

  const topPerformers = students.filter((s) => s.overallPerformance === "Good").length
  const averagePerformers = students.filter((s) => s.overallPerformance === "Average").length
  const needSupport = students.filter((s) => s.overallPerformance === "Weak").length
  const activeToday = students.filter(
    (s) => new Date(s.lastUpdated).toDateString() === new Date().toDateString()
  ).length

  // Grade distribution
  const gradeDistribution = students.reduce((acc, s) => {
    const gradeLevel = s.class
    acc[gradeLevel] = (acc[gradeLevel] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  return (
    <>
      <DashboardHeader title="Students" />

      <main className="p-4 md:p-6">
        <div className="bg-[#2F81F7] border-3 border-black rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] p-5 md:p-6 mb-6 overflow-hidden relative">
          <div className="flex flex-col lg:flex-row items-center gap-6">
            <div className="flex-1 text-white z-10">
              <h2 className="text-2xl md:text-3xl font-bold mb-2">Your Assigned Students</h2>
              <p className="text-white/90 text-base md:text-lg mb-4">
                Monitor performance, track progress, and communicate with parents effectively.
              </p>
              <div className="flex flex-wrap gap-3 md:gap-4">
                <div className="bg-white/20 backdrop-blur-sm rounded-xl px-3 md:px-4 py-2 border-2 border-white/30">
                  <span className="text-xl md:text-2xl font-bold">{students.length}</span>
                  <span className="ml-2 text-white/90 text-sm md:text-base">Total Students</span>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-xl px-3 md:px-4 py-2 border-2 border-white/30">
                  <span className="text-xl md:text-2xl font-bold">{topPerformers}</span>
                  <span className="ml-2 text-white/90 text-sm md:text-base">Top Performers</span>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-xl px-3 md:px-4 py-2 border-2 border-white/30">
                  <span className="text-xl md:text-2xl font-bold">{needSupport}</span>
                  <span className="ml-2 text-white/90 text-sm md:text-base">Need Support</span>
                </div>
              </div>
            </div>
            <div className="relative flex-shrink-0" style={{ width: "160px", height: "160px" }}>
              <div className="absolute inset-0 bg-[#FFC224] rounded-xl border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] transform rotate-3"></div>
              <div className="absolute inset-0 bg-white rounded-xl border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center overflow-hidden p-2">
                <Image
                  src="/images/user-research.svg"
                  alt="Students illustration"
                  width={140}
                  height={140}
                  style={{ width: "140px", height: "140px", objectFit: "contain" }}
                />
              </div>
            </div>
          </div>
          {/* Decorative shapes */}
          <div className="absolute top-4 right-4 w-10 h-10 md:w-12 md:h-12 bg-[#FFC224] rounded-full border-2 border-black opacity-60"></div>
          <div className="absolute bottom-4 left-1/3 w-5 h-5 md:w-6 md:h-6 bg-[#FF6B7A] rounded-full border-2 border-black opacity-40"></div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-6">
          <div className="bg-[#FFC224] border-4 border-black rounded-2xl p-3 md:p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[-2px] transition-all">
            <div className="flex items-center gap-2 md:gap-3">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-white rounded-xl border-3 border-black flex items-center justify-center flex-shrink-0">
                <Users className="w-5 h-5 md:w-6 md:h-6" />
              </div>
              <div>
                <p className="text-xs md:text-sm font-semibold text-black/70">Total</p>
                <p className="text-xl md:text-2xl font-bold">{students.length}</p>
              </div>
            </div>
          </div>
          <div className="bg-[#34A853] border-4 border-black rounded-2xl p-3 md:p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[-2px] transition-all">
            <div className="flex items-center gap-2 md:gap-3">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-white rounded-xl border-3 border-black flex items-center justify-center flex-shrink-0">
                <Award className="w-5 h-5 md:w-6 md:h-6" />
              </div>
              <div>
                <p className="text-xs md:text-sm font-semibold text-white/80">Top Performers</p>
                <p className="text-xl md:text-2xl font-bold text-white">{topPerformers}</p>
              </div>
            </div>
          </div>
          <div className="bg-[#6366F1] border-4 border-black rounded-2xl p-3 md:p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[-2px] transition-all">
            <div className="flex items-center gap-2 md:gap-3">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-white rounded-xl border-3 border-black flex items-center justify-center flex-shrink-0">
                <TrendingUp className="w-5 h-5 md:w-6 md:h-6" />
              </div>
              <div>
                <p className="text-xs md:text-sm font-semibold text-white/80">Average</p>
                <p className="text-xl md:text-2xl font-bold text-white">{averagePerformers}</p>
              </div>
            </div>
          </div>
          <div className="bg-[#FF6B7A] border-4 border-black rounded-2xl p-3 md:p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[-2px] transition-all">
            <div className="flex items-center gap-2 md:gap-3">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-white rounded-xl border-3 border-black flex items-center justify-center flex-shrink-0">
                <Clock className="w-5 h-5 md:w-6 md:h-6" />
              </div>
              <div>
                <p className="text-xs md:text-sm font-semibold text-white/80">Need Support</p>
                <p className="text-xl md:text-2xl font-bold text-white">{needSupport}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Insights */}
        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          {/* Grade Distribution */}
          <div className="bg-white border-4 border-black rounded-2xl p-4 md:p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
            <h3 className="text-lg md:text-xl font-bold mb-4 flex items-center">
              <BookOpen className="w-5 h-5 mr-2" />
              Students by Grade Level
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {Object.entries(gradeDistribution).map(([grade, count]) => (
                <div key={grade} className="bg-[#F5F5F5] border-2 border-black rounded-xl p-3 hover:bg-gray-100 transition-colors">
                  <p className="text-sm text-[#717171]">{grade}</p>
                  <p className="text-2xl font-bold text-[#0B0B0B]">{count}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Performance Summary */}
          <div className="bg-white border-4 border-black rounded-2xl p-4 md:p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
            <h3 className="text-lg md:text-xl font-bold mb-4 flex items-center">
              <TrendingUp className="w-5 h-5 mr-2" />
              Performance Overview
            </h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-[#EEFBF3] border-2 border-black rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#34A853] border-2 border-black rounded-lg flex items-center justify-center">
                    <Award className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-[#717171]">Good Performance</p>
                    <p className="text-xl font-bold">{topPerformers} students</p>
                  </div>
                </div>
                <p className="text-2xl font-bold text-[#34A853]">{Math.round((topPerformers / students.length) * 100)}%</p>
              </div>
              <div className="flex items-center justify-between p-3 bg-[#FFF9E6] border-2 border-black rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#FFC224] border-2 border-black rounded-lg flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-black" />
                  </div>
                  <div>
                    <p className="text-sm text-[#717171]">Average Performance</p>
                    <p className="text-xl font-bold">{averagePerformers} students</p>
                  </div>
                </div>
                <p className="text-2xl font-bold text-[#FFC224]">{Math.round((averagePerformers / students.length) * 100)}%</p>
              </div>
              <div className="flex items-center justify-between p-3 bg-[#FFF0F1] border-2 border-black rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#FF6B7A] border-2 border-black rounded-lg flex items-center justify-center">
                    <Clock className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-[#717171]">Need Support</p>
                    <p className="text-xl font-bold">{needSupport} students</p>
                  </div>
                </div>
                <p className="text-2xl font-bold text-[#FF6B7A]">{Math.round((needSupport / students.length) * 100)}%</p>
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white border-4 border-black rounded-2xl p-4 md:p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] mb-6">
          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 items-start sm:items-center">
            <div className="relative flex-1 w-full">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#393939]" />
              <Input
                placeholder="Search students by name, email, or class..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value)
                  setDisplayCount(20)
                }}
                className="pl-12 h-11 md:h-12 border-3 border-black rounded-xl text-base focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-[#2F81F7]"
              />
            </div>
            <Select 
              value={performanceFilter} 
              onValueChange={(value) => {
                setPerformanceFilter(value)
                setDisplayCount(20)
              }}
            >
              <SelectTrigger className="w-full sm:w-44 md:w-52 h-11 md:h-12 border-3 border-black rounded-xl text-base focus:ring-0 focus:ring-offset-0">
                <SelectValue placeholder="Filter by performance" />
              </SelectTrigger>
              <SelectContent className="border-3 border-black rounded-xl">
                <SelectItem value="all">All Performance</SelectItem>
                <SelectItem value="Good">Good</SelectItem>
                <SelectItem value="Average">Average</SelectItem>
                <SelectItem value="Weak">Need Support</SelectItem>
              </SelectContent>
            </Select>
          </div>
          {filteredStudents.length > 0 && (
            <div className="mt-3 pt-3 border-t-2 border-black/10">
              <p className="text-sm text-[#717171]">
                Showing <span className="font-bold text-[#0B0B0B]">{displayedStudents.length}</span> of{" "}
                <span className="font-bold text-[#0B0B0B]">{filteredStudents.length}</span> students
              </p>
            </div>
          )}
        </div>

        {/* Students Table */}
        <div className="bg-white border-4 border-black rounded-2xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
          {loading ? (
            <div className="p-12 text-center">
              <div className="w-16 h-16 mx-auto mb-4 border-4 border-[#2F81F7] border-t-transparent rounded-full animate-spin"></div>
              <p className="text-[#717171]">Loading students...</p>
            </div>
          ) : (
            <>
              {/* Desktop Table */}
              <div className="hidden lg:block overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b-4 border-black bg-[#F5F5F5]">
                      <th className="text-left p-4 font-bold">Student Name</th>
                      <th className="text-left p-4 font-bold">Class / Grade</th>
                      <th className="text-left p-4 font-bold">Performance</th>
                      <th className="text-left p-4 font-bold">Parent Contact</th>
                      <th className="text-left p-4 font-bold">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y-2 divide-black/10">
                    {displayedStudents.map((student) => (
                      <tr key={student.id} className="hover:bg-gray-50 transition-colors">
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-[#2F81F7] rounded-full flex items-center justify-center text-white font-bold border-2 border-black">
                              {student.name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </div>
                            <div>
                              <p className="font-semibold">{student.name}</p>
                              <p className="text-sm text-[#717171]">{student.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="p-4">
                          <div>
                            <p className="font-medium">{student.class}</p>
                            <p className="text-sm text-[#717171]">Grade {student.grade}</p>
                          </div>
                        </td>
                        <td className="p-4">
                          <Badge className={`${getPerformanceBadgeColor(student.overallPerformance)} border-2 border-black px-3 py-1`}>
                            {student.overallPerformance}
                          </Badge>
                        </td>
                        <td className="p-4">
                          <div className="space-y-1">
                            <p className="font-medium text-sm">{student.parentName}</p>
                            <div className="flex gap-2">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handleCallParent(student)}
                                className="h-7 text-xs border-2 border-black hover:bg-[#34A853] hover:text-white"
                              >
                                <Phone className="w-3 h-3 mr-1" />
                                Call
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handleEmailParent(student)}
                                className="h-7 text-xs border-2 border-black hover:bg-[#2F81F7] hover:text-white"
                              >
                                <Mail className="w-3 h-3 mr-1" />
                                Email
                              </Button>
                            </div>
                          </div>
                        </td>
                        <td className="p-4">
                          <div className="flex gap-2">
                            <Link href={`/dashboard/students/${student.id}`}>
                              <Button
                                size="sm"
                                className="bg-[#2F81F7] text-white hover:bg-[#2F81F7]/90 border-2 border-black h-8"
                              >
                                <Eye className="w-4 h-4 mr-1" />
                                View
                              </Button>
                            </Link>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile Cards */}
              <div className="lg:hidden divide-y-2 divide-black/10">
                {displayedStudents.map((student) => (
                  <div key={student.id} className="p-4">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-11 h-11 bg-[#2F81F7] rounded-full flex items-center justify-center text-white font-bold border-2 border-black flex-shrink-0">
                        {student.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-semibold truncate">{student.name}</p>
                        <p className="text-sm text-[#717171] truncate">{student.email}</p>
                      </div>
                      <Badge className={`${getPerformanceBadgeColor(student.overallPerformance)} border-2 border-black text-xs px-2 py-0.5`}>
                        {student.overallPerformance}
                      </Badge>
                    </div>
                    <div className="grid grid-cols-2 gap-3 text-sm mb-3">
                      <div>
                        <p className="text-[#717171]">Class</p>
                        <p className="font-medium truncate">{student.class}</p>
                      </div>
                      <div>
                        <p className="text-[#717171]">Grade</p>
                        <p className="font-medium">{student.grade}</p>
                      </div>
                      <div className="col-span-2">
                        <p className="text-[#717171] mb-1">Parent: {student.parentName}</p>
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleCallParent(student)}
                            className="flex-1 h-8 text-xs border-2 border-black"
                          >
                            <Phone className="w-3 h-3 mr-1" />
                            Call
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleEmailParent(student)}
                            className="flex-1 h-8 text-xs border-2 border-black"
                          >
                            <Mail className="w-3 h-3 mr-1" />
                            Email
                          </Button>
                        </div>
                      </div>
                    </div>
                    <Link href={`/dashboard/students/${student.id}`} className="block">
                      <Button className="w-full bg-[#2F81F7] text-white hover:bg-[#2F81F7]/90 border-2 border-black h-9">
                        <Eye className="w-4 h-4 mr-2" />
                        View Student Details
                      </Button>
                    </Link>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* Empty State */}
          {!loading && filteredStudents.length === 0 && (
            <div className="p-8 md:p-12 text-center">
              <div className="w-20 h-20 md:w-24 md:h-24 mx-auto mb-4 bg-[#F5F5F5] rounded-2xl border-3 border-black flex items-center justify-center">
                <Users className="w-10 h-10 md:w-12 md:h-12 text-[#717171]" />
              </div>
              <p className="text-lg md:text-xl font-semibold text-[#393939]">No students found</p>
              <p className="text-[#717171] mt-2 text-sm md:text-base">
                {searchQuery || performanceFilter !== "all"
                  ? "Try adjusting your search or filter"
                  : "No students assigned yet"}
              </p>
            </div>
          )}
        </div>

        {/* Load More / Show All */}
        {!loading && hasMore && filteredStudents.length > 0 && (
          <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center items-center">
            <Button
              onClick={loadMore}
              className="bg-[#2F81F7] hover:bg-[#2F81F7]/90 text-white border-3 border-black rounded-xl px-8 py-6 text-lg font-bold shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[-2px] transition-all"
            >
              Load More Students ({Math.min(20, filteredStudents.length - displayCount)} more)
            </Button>
            {filteredStudents.length - displayCount > 20 && (
              <Button
                onClick={showAll}
                variant="outline"
                className="border-3 border-black rounded-xl px-8 py-6 text-lg font-bold shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[-2px] transition-all"
              >
                Show All ({filteredStudents.length} students)
              </Button>
            )}
          </div>
        )}
      </main>
    </>
  )
}
