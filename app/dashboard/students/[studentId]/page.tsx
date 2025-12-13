"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { DashboardHeader } from "@/components/dashboard/header"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Phone,
  Mail,
  Calendar,
  TrendingUp,
  AlertCircle,
  CheckCircle2,
  Clock,
  ArrowLeft,
  Video,
  UserRound,
} from "lucide-react"
import { toast } from "sonner"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"
import type { Student, ProgressRecord, Meeting, LearningGap } from "@/lib/types/teacher"

export default function StudentDetailPage() {
  const params = useParams()
  const router = useRouter()
  const studentId = params.studentId as string

  const [student, setStudent] = useState<Student | null>(null)
  const [progressRecords, setProgressRecords] = useState<ProgressRecord[]>([])
  const [upcomingMeetings, setUpcomingMeetings] = useState<Meeting[]>([])
  const [pastMeetings, setPastMeetings] = useState<Meeting[]>([])
  const [learningGap, setLearningGap] = useState<LearningGap | null>(null)
  const [loading, setLoading] = useState(true)
  const [isSchedulingMeeting, setIsSchedulingMeeting] = useState(false)

  // Meeting form state
  const [meetingForm, setMeetingForm] = useState({
    date: "",
    time: "",
    mode: "Video" as Meeting["mode"],
    agenda: "",
  })

  useEffect(() => {
    fetchStudentDetails()
  }, [studentId])

  async function fetchStudentDetails() {
    try {
      setLoading(true)
      const response = await fetch(`/api/teacher/students/${studentId}`)
      const data = await response.json()

      if (data.success) {
        setStudent(data.data.student)
        setProgressRecords(data.data.progressRecords)
        setUpcomingMeetings(data.data.upcomingMeetings)
        setPastMeetings(data.data.pastMeetings)
        setLearningGap(data.data.learningGap)
      } else {
        toast.error(data.message || "Failed to fetch student details")
        router.push("/dashboard/students")
      }
    } catch (error) {
      console.error("Error fetching student details:", error)
      toast.error("Failed to load student details")
      router.push("/dashboard/students")
    } finally {
      setLoading(false)
    }
  }

  async function handleScheduleMeeting(e: React.FormEvent) {
    e.preventDefault()
    if (!meetingForm.date || !meetingForm.time || !meetingForm.agenda) {
      toast.error("Please fill in all fields")
      return
    }

    try {
      setIsSchedulingMeeting(true)
      const response = await fetch(`/api/teacher/students/${studentId}/meetings`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...meetingForm,
          studentId,
        }),
      })

      const data = await response.json()

      if (data.success) {
        toast.success("Meeting scheduled successfully!")
        setUpcomingMeetings([...upcomingMeetings, data.data])
        setMeetingForm({ date: "", time: "", mode: "Video", agenda: "" })
      } else {
        toast.error(data.message || "Failed to schedule meeting")
      }
    } catch (error) {
      console.error("Error scheduling meeting:", error)
      toast.error("Failed to schedule meeting")
    } finally {
      setIsSchedulingMeeting(false)
    }
  }

  const handleCallParent = () => {
    if (student) {
      window.location.href = `tel:${student.parentPhone}`
      toast.success(`Calling ${student.parentName}...`)
    }
  }

  const handleEmailParent = () => {
    if (student) {
      window.location.href = `mailto:${student.parentEmail}?subject=Regarding ${student.name}`
      toast.success("Opening email client...")
    }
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

  // Prepare chart data
  const chartData = progressRecords.map((record) => ({
    month: record.month,
    testScore: record.testScore,
    attendance: record.attendance,
  }))

  if (loading) {
    return (
      <>
        <DashboardHeader title="Student Details" />
        <main className="p-4 md:p-6">
          <div className="flex items-center justify-center h-96">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 border-4 border-[#2F81F7] border-t-transparent rounded-full animate-spin"></div>
              <p className="text-[#717171]">Loading student details...</p>
            </div>
          </div>
        </main>
      </>
    )
  }

  if (!student) {
    return null
  }

  return (
    <>
      <DashboardHeader title={student.name} />

      <main className="p-4 md:p-6">
        {/* Back Button */}
        <Button
          variant="outline"
          onClick={() => router.push("/dashboard/students")}
          className="mb-4 border-2 border-black hover:bg-gray-100"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Students
        </Button>

        {/* Student Info Card */}
        <Card className="border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] mb-6">
          <CardHeader className="border-b-4 border-black bg-[#F5F5F5]">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-[#2F81F7] rounded-full flex items-center justify-center text-white text-2xl font-bold border-3 border-black">
                  {student.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div>
                  <CardTitle className="text-2xl">{student.name}</CardTitle>
                  <CardDescription className="text-base mt-1">{student.email}</CardDescription>
                </div>
              </div>
              <Badge className={`${getPerformanceBadgeColor(student.overallPerformance)} border-2 border-black px-4 py-2 text-base`}>
                {student.overallPerformance} Performance
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Basic Info */}
              <div>
                <h3 className="font-bold text-lg mb-3 flex items-center">
                  <UserRound className="w-5 h-5 mr-2" />
                  Student Info
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-[#717171]">Class:</span>
                    <span className="font-semibold">{student.class}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#717171]">Grade:</span>
                    <span className="font-semibold">{student.grade}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#717171]">Last Updated:</span>
                    <span className="font-semibold">{new Date(student.lastUpdated).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>

              {/* Parent Contact */}
              <div>
                <h3 className="font-bold text-lg mb-3 flex items-center">
                  <Phone className="w-5 h-5 mr-2" />
                  Parent Contact
                </h3>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-[#717171]">Name</p>
                    <p className="font-semibold">{student.parentName}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      onClick={handleCallParent}
                      className="flex-1 bg-[#34A853] hover:bg-[#34A853]/90 text-white border-2 border-black"
                    >
                      <Phone className="w-4 h-4 mr-2" />
                      Call
                    </Button>
                    <Button
                      size="sm"
                      onClick={handleEmailParent}
                      className="flex-1 bg-[#2F81F7] hover:bg-[#2F81F7]/90 text-white border-2 border-black"
                    >
                      <Mail className="w-4 h-4 mr-2" />
                      Email
                    </Button>
                  </div>
                  <div className="text-xs">
                    <p className="text-[#717171]">Phone: {student.parentPhone}</p>
                    <p className="text-[#717171]">Email: {student.parentEmail}</p>
                    {student.parentAvailability && (
                      <p className="mt-1">
                        Status:{" "}
                        <span
                          className={
                            student.parentAvailability === "Available"
                              ? "text-[#34A853] font-semibold"
                              : student.parentAvailability === "Busy"
                                ? "text-[#FF6B7A] font-semibold"
                                : "text-[#717171]"
                          }
                        >
                          {student.parentAvailability}
                        </span>
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div>
                <h3 className="font-bold text-lg mb-3 flex items-center">
                  <Calendar className="w-5 h-5 mr-2" />
                  Quick Actions
                </h3>
                <div className="space-y-2">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button className="w-full bg-[#6366F1] hover:bg-[#6366F1]/90 text-white border-2 border-black">
                        <Calendar className="w-4 h-4 mr-2" />
                        Schedule Meeting
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="border-4 border-black">
                      <DialogHeader>
                        <DialogTitle>Schedule Meeting with {student.parentName}</DialogTitle>
                        <DialogDescription>Set up a meeting to discuss {student.name}'s progress</DialogDescription>
                      </DialogHeader>
                      <form onSubmit={handleScheduleMeeting} className="space-y-4">
                        <div>
                          <Label htmlFor="date">Date</Label>
                          <Input
                            id="date"
                            type="date"
                            value={meetingForm.date}
                            onChange={(e) => setMeetingForm({ ...meetingForm, date: e.target.value })}
                            className="border-2 border-black"
                            required
                          />
                        </div>
                        <div>
                          <Label htmlFor="time">Time</Label>
                          <Input
                            id="time"
                            type="time"
                            value={meetingForm.time}
                            onChange={(e) => setMeetingForm({ ...meetingForm, time: e.target.value })}
                            className="border-2 border-black"
                            required
                          />
                        </div>
                        <div>
                          <Label htmlFor="mode">Mode</Label>
                          <Select
                            value={meetingForm.mode}
                            onValueChange={(value: Meeting["mode"]) => setMeetingForm({ ...meetingForm, mode: value })}
                          >
                            <SelectTrigger className="border-2 border-black">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Call">Phone Call</SelectItem>
                              <SelectItem value="Video">Video Conference</SelectItem>
                              <SelectItem value="In-person">In-person</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label htmlFor="agenda">Agenda</Label>
                          <Textarea
                            id="agenda"
                            value={meetingForm.agenda}
                            onChange={(e) => setMeetingForm({ ...meetingForm, agenda: e.target.value })}
                            placeholder="What will be discussed in this meeting?"
                            className="border-2 border-black"
                            required
                          />
                        </div>
                        <Button
                          type="submit"
                          disabled={isSchedulingMeeting}
                          className="w-full bg-[#2F81F7] hover:bg-[#2F81F7]/90 text-white border-2 border-black"
                        >
                          {isSchedulingMeeting ? "Scheduling..." : "Schedule Meeting"}
                        </Button>
                      </form>
                    </DialogContent>
                  </Dialog>
                  <div className="text-xs text-[#717171] mt-2">
                    <p>Upcoming: {upcomingMeetings.length} meetings</p>
                    <p>Completed: {pastMeetings.length} meetings</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tabs for different sections */}
        <Tabs defaultValue="progress" className="space-y-4">
          <TabsList className="grid w-full grid-cols-1 md:grid-cols-3 border-4 border-black h-auto">
            <TabsTrigger value="progress" className="text-base py-3">
              Progress & Analytics
            </TabsTrigger>
            <TabsTrigger value="learning-gap" className="text-base py-3">
              Learning Gap Analysis
            </TabsTrigger>
            <TabsTrigger value="meetings" className="text-base py-3">
              Meetings
            </TabsTrigger>
          </TabsList>

          {/* Progress & Analytics Tab */}
          <TabsContent value="progress" className="space-y-4">
            <Card className="border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
              <CardHeader className="border-b-4 border-black bg-[#F5F5F5]">
                <CardTitle className="flex items-center">
                  <TrendingUp className="w-5 h-5 mr-2" />
                  Performance Trends
                </CardTitle>
                <CardDescription>Monthly test scores and attendance tracking</CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                {chartData.length > 0 ? (
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Line type="monotone" dataKey="testScore" stroke="#2F81F7" strokeWidth={3} name="Test Score" />
                      <Line
                        type="monotone"
                        dataKey="attendance"
                        stroke="#34A853"
                        strokeWidth={3}
                        name="Attendance %"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="text-center py-12">
                    <AlertCircle className="w-12 h-12 mx-auto mb-4 text-[#717171]" />
                    <p className="text-[#717171]">No progress data available yet</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Progress Records */}
            <Card className="border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
              <CardHeader className="border-b-4 border-black bg-[#F5F5F5]">
                <CardTitle>Monthly Progress Records</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                {progressRecords.length > 0 ? (
                  <div className="space-y-4">
                    {progressRecords
                      .slice()
                      .reverse()
                      .map((record) => (
                        <div
                          key={record.id}
                          className="border-2 border-black rounded-lg p-4 bg-white hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-shadow"
                        >
                          <div className="flex justify-between items-start mb-3">
                            <div>
                              <h4 className="font-bold text-lg">{record.month}</h4>
                              <p className="text-sm text-[#717171]">
                                {new Date(record.createdAt).toLocaleDateString()}
                              </p>
                            </div>
                            <Badge
                              className={
                                record.performanceLevel === "Excellent"
                                  ? "bg-[#34A853] text-white border-2 border-black"
                                  : record.performanceLevel === "Good"
                                    ? "bg-[#2F81F7] text-white border-2 border-black"
                                    : record.performanceLevel === "Average"
                                      ? "bg-[#FFC224] text-black border-2 border-black"
                                      : "bg-[#FF4A60] text-white border-2 border-black"
                              }
                            >
                              {record.performanceLevel}
                            </Badge>
                          </div>
                          <div className="grid grid-cols-2 gap-4 mb-3">
                            <div>
                              <p className="text-sm text-[#717171]">Test Score</p>
                              <p className="text-2xl font-bold text-[#2F81F7]">{record.testScore}%</p>
                            </div>
                            <div>
                              <p className="text-sm text-[#717171]">Attendance</p>
                              <p className="text-2xl font-bold text-[#34A853]">{record.attendance}%</p>
                            </div>
                          </div>
                          {record.teacherRemarks && (
                            <div className="bg-[#F5F5F5] border-2 border-black rounded-lg p-3">
                              <p className="text-sm font-semibold mb-1">Teacher Remarks:</p>
                              <p className="text-sm">{record.teacherRemarks}</p>
                            </div>
                          )}
                        </div>
                      ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <AlertCircle className="w-12 h-12 mx-auto mb-4 text-[#717171]" />
                    <p className="text-[#717171]">No progress records yet</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Learning Gap Analysis Tab */}
          <TabsContent value="learning-gap">
            <Card className="border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
              <CardHeader className="border-b-4 border-black bg-[#F5F5F5]">
                <CardTitle className="flex items-center">
                  <AlertCircle className="w-5 h-5 mr-2" />
                  Learning Gap Analysis
                </CardTitle>
                <CardDescription>Topics mastered and areas needing improvement</CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                {learningGap ? (
                  <div className="space-y-6">
                    {/* Topics Mastered */}
                    <div>
                      <h3 className="font-bold text-lg mb-3 flex items-center text-[#34A853]">
                        <CheckCircle2 className="w-5 h-5 mr-2" />
                        Topics Mastered ({learningGap.topicsMastered.length})
                      </h3>
                      {learningGap.topicsMastered.length > 0 ? (
                        <div className="flex flex-wrap gap-2">
                          {learningGap.topicsMastered.map((topic, index) => (
                            <Badge key={index} className="bg-[#34A853] text-white border-2 border-black px-3 py-1">
                              {topic}
                            </Badge>
                          ))}
                        </div>
                      ) : (
                        <p className="text-[#717171]">No topics mastered yet</p>
                      )}
                    </div>

                    {/* Topics Lagging */}
                    <div>
                      <h3 className="font-bold text-lg mb-3 flex items-center text-[#FF4A60]">
                        <AlertCircle className="w-5 h-5 mr-2" />
                        Topics Needing Attention ({learningGap.topicsLagging.length})
                      </h3>
                      {learningGap.topicsLagging.length > 0 ? (
                        <div className="flex flex-wrap gap-2">
                          {learningGap.topicsLagging.map((topic, index) => (
                            <Badge key={index} className="bg-[#FF4A60] text-white border-2 border-black px-3 py-1">
                              {topic}
                            </Badge>
                          ))}
                        </div>
                      ) : (
                        <p className="text-[#34A853] font-semibold">Great! No lagging topics</p>
                      )}
                    </div>

                    {/* Suggested Focus Areas */}
                    {learningGap.suggestedFocusAreas.length > 0 && (
                      <div>
                        <h3 className="font-bold text-lg mb-3 flex items-center text-[#FFC224]">
                          <TrendingUp className="w-5 h-5 mr-2" />
                          Suggested Focus Areas
                        </h3>
                        <div className="bg-[#FFF9E6] border-3 border-black rounded-lg p-4">
                          <ul className="list-disc list-inside space-y-1">
                            {learningGap.suggestedFocusAreas.map((area, index) => (
                              <li key={index} className="font-medium">
                                {area}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}

                    {/* Teacher Remarks */}
                    {learningGap.teacherRemarks && (
                      <div>
                        <h3 className="font-bold text-lg mb-3">Latest Teacher Remarks</h3>
                        <div className="bg-[#F5F5F5] border-3 border-black rounded-lg p-4">
                          <p>{learningGap.teacherRemarks}</p>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <AlertCircle className="w-12 h-12 mx-auto mb-4 text-[#717171]" />
                    <p className="text-[#717171]">No learning gap data available</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Meetings Tab */}
          <TabsContent value="meetings" className="space-y-4">
            {/* Upcoming Meetings */}
            <Card className="border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
              <CardHeader className="border-b-4 border-black bg-[#F5F5F5]">
                <CardTitle className="flex items-center">
                  <Calendar className="w-5 h-5 mr-2" />
                  Upcoming Meetings ({upcomingMeetings.length})
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                {upcomingMeetings.length > 0 ? (
                  <div className="space-y-3">
                    {upcomingMeetings.map((meeting) => (
                      <div
                        key={meeting.id}
                        className="border-2 border-black rounded-lg p-4 bg-white hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-shadow"
                      >
                        <div className="flex justify-between items-start mb-2">
                          <div className="flex items-center gap-2">
                            {meeting.mode === "Video" && <Video className="w-5 h-5 text-[#6366F1]" />}
                            {meeting.mode === "Call" && <Phone className="w-5 h-5 text-[#34A853]" />}
                            {meeting.mode === "In-person" && <UserRound className="w-5 h-5 text-[#FFC224]" />}
                            <div>
                              <p className="font-bold">
                                {new Date(meeting.date).toLocaleDateString()} at {meeting.time}
                              </p>
                              <p className="text-sm text-[#717171]">{meeting.mode}</p>
                            </div>
                          </div>
                          <Badge className="bg-[#2F81F7] text-white border-2 border-black">Scheduled</Badge>
                        </div>
                        <p className="text-sm mt-2">{meeting.agenda}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Calendar className="w-12 h-12 mx-auto mb-4 text-[#717171]" />
                    <p className="text-[#717171]">No upcoming meetings</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Past Meetings */}
            <Card className="border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
              <CardHeader className="border-b-4 border-black bg-[#F5F5F5]">
                <CardTitle className="flex items-center">
                  <Clock className="w-5 h-5 mr-2" />
                  Past Meetings ({pastMeetings.length})
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                {pastMeetings.length > 0 ? (
                  <div className="space-y-3">
                    {pastMeetings.map((meeting) => (
                      <div key={meeting.id} className="border-2 border-gray-300 rounded-lg p-4 bg-gray-50">
                        <div className="flex justify-between items-start mb-2">
                          <div className="flex items-center gap-2">
                            {meeting.mode === "Video" && <Video className="w-5 h-5 text-gray-500" />}
                            {meeting.mode === "Call" && <Phone className="w-5 h-5 text-gray-500" />}
                            {meeting.mode === "In-person" && <UserRound className="w-5 h-5 text-gray-500" />}
                            <div>
                              <p className="font-bold text-gray-700">
                                {new Date(meeting.date).toLocaleDateString()} at {meeting.time}
                              </p>
                              <p className="text-sm text-gray-500">{meeting.mode}</p>
                            </div>
                          </div>
                          <Badge className="bg-gray-400 text-white border-2 border-gray-500">Completed</Badge>
                        </div>
                        <p className="text-sm text-gray-600 mt-2">{meeting.agenda}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Clock className="w-12 h-12 mx-auto mb-4 text-[#717171]" />
                    <p className="text-[#717171]">No past meetings</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </>
  )
}
