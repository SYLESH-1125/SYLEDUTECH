// GET /api/teacher/students - Get all students for the authenticated teacher

import { NextResponse } from "next/server"
import { getTeacherStudents, CURRENT_TEACHER_ID } from "@/lib/db/mock-teacher-db"
import type { ApiResponse, StudentListResponse } from "@/lib/types/teacher"

export async function GET() {
  try {
    // In production, get teacherId from authenticated session
    const teacherId = CURRENT_TEACHER_ID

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

    const students = await getTeacherStudents(teacherId)

    return NextResponse.json({
      success: true,
      data: {
        students,
        total: students.length,
      } as StudentListResponse,
    } as ApiResponse<StudentListResponse>)
  } catch (error) {
    console.error("Error fetching students:", error)
    return NextResponse.json(
      {
        success: false,
        error: "Internal Server Error",
        message: "Failed to fetch students",
      } as ApiResponse<null>,
      { status: 500 }
    )
  }
}
