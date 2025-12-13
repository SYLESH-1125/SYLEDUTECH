// Mock Database Utilities for Teacher Dashboard
// Replace with real database queries in production

import { Student, ProgressRecord, Meeting, Teacher } from "@/lib/types/teacher"

// Mock Teacher ID (in production, get from session/auth)
export const CURRENT_TEACHER_ID = "teacher-001"

// Mock Teachers
const mockTeachers: Teacher[] = [
  {
    id: "teacher-001",
    name: "Dr. Sarah Johnson",
    email: "sarah.johnson@school.edu",
    subject: "Mathematics",
  },
]

// Helper to generate student data
function generateStudents(): Student[] {
  const firstNames = [
    "Sanjay", "Sylesh", "Hema", "Sutharsan", "Arun", "Navdeep", "Vedha", "Keerthana", "Madhumitha", "Jeffy"
  ]
  
  const lastNames = [
    "Kumar", "Raj", "Sharma", "Patel", "Singh", "Reddy", "Iyer", "Nair", "Gupta", "Krishnan",
    "Menon", "Pillai", "Rao", "Das", "Chopra", "Joshi", "Bhat", "Ramesh", "Suresh", "Venkat"
  ]
  
  const grades = ["10-A", "10-B", "10-C", "11-A", "11-B", "11-C", "12-A", "12-B"]
  const performances: Student["overallPerformance"][] = ["Good", "Average", "Weak"]
  const availabilities: Student["parentAvailability"][] = ["Available", "Busy", "Unknown"]
  
  const students: Student[] = []
  
  for (let i = 0; i < 60; i++) {
    const firstName = firstNames[i % firstNames.length]
    const lastName = lastNames[Math.floor(i / 2) % lastNames.length]
    const fullName = `${firstName} ${lastName}`
    const email = `${firstName.toLowerCase()}.${lastName.toLowerCase()}@student.edu`
    
    // Distribute performance: ~40% Good, ~40% Average, ~20% Weak
    let performance: Student["overallPerformance"]
    const perfRand = Math.random()
    if (perfRand < 0.4) performance = "Good"
    else if (perfRand < 0.8) performance = "Average"
    else performance = "Weak"
    
    const grade = grades[i % grades.length]
    const gradeLevel = grade.startsWith("10") ? "10th Grade" : grade.startsWith("11") ? "11th Grade" : "12th Grade"
    
    students.push({
      id: `student-${String(i + 1).padStart(3, '0')}`,
      name: fullName,
      email: email,
      class: gradeLevel,
      grade: grade,
      teacherId: "teacher-001",
      overallPerformance: performance,
      parentName: `Parent of ${fullName}`,
      parentPhone: `+1-555-${String(101 + i).padStart(4, '0')}`,
      parentEmail: `parent.${lastName.toLowerCase()}${i + 1}@parent.com`,
      parentAvailability: availabilities[i % availabilities.length],
      lastUpdated: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString(),
    })
  }
  
  return students
}

// Mock Students - Generate 60 students
const mockStudents: Student[] = generateStudents()

// Helper to generate progress records
function generateProgressRecords(): ProgressRecord[] {
  const records: ProgressRecord[] = []
  const months = ["September", "October", "November"]
  const topics = {
    mastered: ["Algebra", "Geometry", "Trigonometry", "Statistics", "Calculus Basics", "Functions", "Equations"],
    lagging: ["Advanced Calculus", "Complex Numbers", "3D Geometry", "Probability", "Matrices", "Vectors"]
  }
  
  // Generate records for first 20 students (mix of performances)
  for (let i = 0; i < 20; i++) {
    const studentId = `student-${String(i + 1).padStart(3, '0')}`
    const student = mockStudents[i]
    
    months.forEach((month, monthIndex) => {
      let baseScore = 50
      let baseAttendance = 70
      
      if (student.overallPerformance === "Good") {
        baseScore = 75 + monthIndex * 5
        baseAttendance = 90 + monthIndex * 2
      } else if (student.overallPerformance === "Average") {
        baseScore = 60 + monthIndex * 3
        baseAttendance = 80 + monthIndex * 2
      } else {
        baseScore = 50 + monthIndex * 2
        baseAttendance = 70 + monthIndex * 3
      }
      
      const performanceLevel: ProgressRecord["performanceLevel"] = 
        baseScore >= 85 ? "Excellent" : baseScore >= 70 ? "Good" : baseScore >= 55 ? "Average" : "Poor"
      
      const masteredCount = student.overallPerformance === "Good" ? 3 + monthIndex : 
                           student.overallPerformance === "Average" ? 2 + monthIndex : 1
      const laggingCount = student.overallPerformance === "Weak" ? 3 : 
                          student.overallPerformance === "Average" ? 2 : 1
      
      records.push({
        id: `progress-${i * 3 + monthIndex + 1}`,
        studentId,
        month,
        testScore: Math.min(100, baseScore + Math.floor(Math.random() * 10)),
        attendance: Math.min(100, baseAttendance + Math.floor(Math.random() * 5)),
        performanceLevel,
        topicsMastered: topics.mastered.slice(0, masteredCount),
        topicsLagging: topics.lagging.slice(0, laggingCount),
        teacherRemarks: performanceLevel === "Excellent" ? "Outstanding work!" : 
                       performanceLevel === "Good" ? "Good progress, keep it up" :
                       performanceLevel === "Average" ? "Satisfactory, but room for improvement" :
                       "Needs additional support and practice",
        createdAt: new Date(`2024-${9 + monthIndex}-30`).toISOString(),
      })
    })
  }
  
  return records
}

// Mock Progress Records
const mockProgressRecords: ProgressRecord[] = generateProgressRecords()

// Helper to generate meetings
function generateMeetings(): Meeting[] {
  const meetings: Meeting[] = []
  const modes: Meeting["mode"][] = ["Call", "Video", "In-person"]
  const agendas = [
    "Discuss semester progress and performance",
    "Review academic improvement plan",
    "Parent-teacher conference",
    "Discuss homework completion issues",
    "Address attendance concerns",
    "Celebrate academic achievements",
    "Plan for upcoming exams",
    "Discuss behavior and class participation"
  ]
  
  // Generate upcoming meetings for first 15 students
  for (let i = 0; i < 15; i++) {
    const studentId = `student-${String(i + 1).padStart(3, '0')}`
    const daysAhead = 3 + Math.floor(Math.random() * 14)
    const meetingDate = new Date()
    meetingDate.setDate(meetingDate.getDate() + daysAhead)
    
    meetings.push({
      id: `meeting-upcoming-${i + 1}`,
      studentId,
      teacherId: "teacher-001",
      date: meetingDate.toISOString().split('T')[0],
      time: `${9 + Math.floor(Math.random() * 6)}:${Math.random() < 0.5 ? '00' : '30'} ${Math.random() < 0.5 ? 'AM' : 'PM'}`,
      mode: modes[i % modes.length],
      agenda: agendas[i % agendas.length],
      status: "Scheduled",
      createdAt: new Date().toISOString(),
    })
  }
  
  // Generate past meetings for first 20 students
  for (let i = 0; i < 20; i++) {
    const studentId = `student-${String(i + 1).padStart(3, '0')}`
    const daysAgo = 7 + Math.floor(Math.random() * 45)
    const meetingDate = new Date()
    meetingDate.setDate(meetingDate.getDate() - daysAgo)
    
    meetings.push({
      id: `meeting-past-${i + 1}`,
      studentId,
      teacherId: "teacher-001",
      date: meetingDate.toISOString().split('T')[0],
      time: `${9 + Math.floor(Math.random() * 6)}:${Math.random() < 0.5 ? '00' : '30'} ${Math.random() < 0.5 ? 'AM' : 'PM'}`,
      mode: modes[i % modes.length],
      agenda: agendas[Math.floor(Math.random() * agendas.length)],
      status: "Completed",
      createdAt: meetingDate.toISOString(),
    })
  }
  
  return meetings
}

// Mock Meetings
const mockMeetings: Meeting[] = generateMeetings()

// Database Functions

export async function getTeacherStudents(teacherId: string): Promise<Student[]> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 300))
  return mockStudents.filter((student) => student.teacherId === teacherId)
}

export async function getStudentById(studentId: string, teacherId: string): Promise<Student | null> {
  await new Promise((resolve) => setTimeout(resolve, 200))
  const student = mockStudents.find((s) => s.id === studentId && s.teacherId === teacherId)
  return student || null
}

export async function getStudentProgress(studentId: string): Promise<ProgressRecord[]> {
  await new Promise((resolve) => setTimeout(resolve, 200))
  return mockProgressRecords.filter((record) => record.studentId === studentId)
}

export async function createProgressRecord(data: Omit<ProgressRecord, "id" | "createdAt">): Promise<ProgressRecord> {
  await new Promise((resolve) => setTimeout(resolve, 300))
  const newRecord: ProgressRecord = {
    ...data,
    id: `progress-${Date.now()}`,
    createdAt: new Date().toISOString(),
  }
  mockProgressRecords.push(newRecord)
  return newRecord
}

export async function getStudentMeetings(studentId: string): Promise<{ upcoming: Meeting[]; past: Meeting[] }> {
  await new Promise((resolve) => setTimeout(resolve, 200))
  const meetings = mockMeetings.filter((meeting) => meeting.studentId === studentId)
  const now = new Date()

  const upcoming = meetings.filter((m) => m.status === "Scheduled" && new Date(m.date) >= now)
  const past = meetings.filter((m) => m.status === "Completed" || new Date(m.date) < now)

  return { upcoming, past }
}

export async function createMeeting(data: Omit<Meeting, "id" | "createdAt" | "status">): Promise<Meeting> {
  await new Promise((resolve) => setTimeout(resolve, 300))
  const newMeeting: Meeting = {
    ...data,
    id: `meeting-${Date.now()}`,
    status: "Scheduled",
    createdAt: new Date().toISOString(),
  }
  mockMeetings.push(newMeeting)
  return newMeeting
}

export async function getLearningGap(studentId: string) {
  await new Promise((resolve) => setTimeout(resolve, 200))
  const progressRecords = await getStudentProgress(studentId)

  if (progressRecords.length === 0) {
    return {
      topicsMastered: [],
      topicsLagging: [],
      suggestedFocusAreas: [],
      teacherRemarks: "No progress data available yet",
    }
  }

  const latestRecord = progressRecords[progressRecords.length - 1]

  // Aggregate all topics
  const allMastered = new Set<string>()
  const allLagging = new Set<string>()

  progressRecords.forEach((record) => {
    record.topicsMastered.forEach((topic) => allMastered.add(topic))
    record.topicsLagging.forEach((topic) => allLagging.add(topic))
  })

  // Remove mastered topics from lagging
  allLagging.forEach((topic) => {
    if (allMastered.has(topic)) {
      allLagging.delete(topic)
    }
  })

  return {
    topicsMastered: Array.from(allMastered),
    topicsLagging: Array.from(allLagging),
    suggestedFocusAreas: Array.from(allLagging).slice(0, 3),
    teacherRemarks: latestRecord.teacherRemarks,
  }
}
