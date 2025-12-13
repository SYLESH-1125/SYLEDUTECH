// Teacher Dashboard Types

export interface Teacher {
  id: string
  name: string
  email: string
  subject: string
  avatar?: string
}

export interface Student {
  id: string
  name: string
  email: string
  class: string
  grade: string
  teacherId: string
  avatar?: string
  overallPerformance: "Good" | "Average" | "Weak"
  parentName: string
  parentPhone: string
  parentEmail: string
  parentAvailability?: "Available" | "Busy" | "Unknown"
  lastUpdated: string
}

export interface ProgressRecord {
  id: string
  studentId: string
  month: string
  testScore: number
  attendance: number
  performanceLevel: "Excellent" | "Good" | "Average" | "Poor"
  topicsMastered: string[]
  topicsLagging: string[]
  teacherRemarks?: string
  createdAt: string
}

export interface Meeting {
  id: string
  studentId: string
  teacherId: string
  date: string
  time: string
  mode: "Call" | "Video" | "In-person"
  agenda: string
  status: "Scheduled" | "Completed" | "Cancelled"
  createdAt: string
}

export interface LearningGap {
  topicsMastered: string[]
  topicsLagging: string[]
  suggestedFocusAreas: string[]
  teacherRemarks?: string
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface StudentListResponse {
  students: Student[]
  total: number
}

export interface StudentDetailResponse {
  student: Student
  progressRecords: ProgressRecord[]
  upcomingMeetings: Meeting[]
  pastMeetings: Meeting[]
  learningGap: LearningGap
}

export interface CreateProgressRequest {
  studentId: string
  month: string
  testScore: number
  attendance: number
  performanceLevel: ProgressRecord["performanceLevel"]
  topicsMastered: string[]
  topicsLagging: string[]
  teacherRemarks?: string
}

export interface CreateMeetingRequest {
  studentId: string
  date: string
  time: string
  mode: Meeting["mode"]
  agenda: string
}
