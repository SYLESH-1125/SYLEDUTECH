// GET /api/teacher/students/[studentId] - Get detailed student information

import { NextResponse } from "next/server"
import {
  getStudentById,
  getStudentProgress,
  getStudentMeetings,
  getLearningGap,
  CURRENT_TEACHER_ID,
} from "@/lib/db/mock-teacher-db"
import type { ApiResponse, StudentDetailResponse } from "@/lib/types/teacher"

export async function GET(request: Request, { params }: { params: { studentId: string } }) {
  try {
    const teacherId = CURRENT_TEACHER_ID
    const { studentId } = params

    if (!teacherId) {
      return NextResponse.json(
        {
          success: false,
          error: "Unauthorized",
          message: "Teacher not authenticated",
        } as ApiResponse<null>,
        { status: 401 }
      )
    }

    const student = await getStudentById(studentId, teacherId)

    if (!student) {
      return NextResponse.json(
        {
          success: false,
          error: "Not Found",
          message: "Student not found or access denied",
        } as ApiResponse<null>,
        { status: 404 }
      )
    }

    const [progressRecords, meetings, learningGap] = await Promise.all([
      getStudentProgress(studentId),
      getStudentMeetings(studentId),
      getLearningGap(studentId),
    ])

    return NextResponse.json({
      success: true,
      data: {
        student,
        progressRecords,
        upcomingMeetings: meetings.upcoming,
        pastMeetings: meetings.past,
        learningGap,
      } as StudentDetailResponse,
    } as ApiResponse<StudentDetailResponse>)
  } catch (error) {
    console.error("Error fetching student details:", error)
    return NextResponse.json(
      {
        success: false,
        error: "Internal Server Error",
        message: "Failed to fetch student details",
      } as ApiResponse<null>,
      { status: 500 }
    )
  }
}
