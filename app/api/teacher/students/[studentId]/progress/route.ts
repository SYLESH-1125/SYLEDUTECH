// GET /api/teacher/students/[studentId]/progress - Get student progress records
// POST /api/teacher/students/[studentId]/progress - Create new progress record

import { NextResponse } from "next/server"
import { getStudentProgress, createProgressRecord, getStudentById, CURRENT_TEACHER_ID } from "@/lib/db/mock-teacher-db"
import type { ApiResponse, ProgressRecord, CreateProgressRequest } from "@/lib/types/teacher"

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

    // Verify teacher has access to this student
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

    const progressRecords = await getStudentProgress(studentId)

    return NextResponse.json({
      success: true,
      data: progressRecords,
    } as ApiResponse<ProgressRecord[]>)
  } catch (error) {
    console.error("Error fetching progress records:", error)
    return NextResponse.json(
      {
        success: false,
        error: "Internal Server Error",
        message: "Failed to fetch progress records",
      } as ApiResponse<null>,
      { status: 500 }
    )
  }
}

export async function POST(request: Request, { params }: { params: { studentId: string } }) {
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

    // Verify teacher has access to this student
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

    const body: CreateProgressRequest = await request.json()

    // Validate required fields
    if (
      !body.month ||
      body.testScore === undefined ||
      body.attendance === undefined ||
      !body.performanceLevel ||
      !body.topicsMastered ||
      !body.topicsLagging
    ) {
      return NextResponse.json(
        {
          success: false,
          error: "Bad Request",
          message: "Missing required fields",
        } as ApiResponse<null>,
        { status: 400 }
      )
    }

    const newRecord = await createProgressRecord({
      studentId,
      month: body.month,
      testScore: body.testScore,
      attendance: body.attendance,
      performanceLevel: body.performanceLevel,
      topicsMastered: body.topicsMastered,
      topicsLagging: body.topicsLagging,
      teacherRemarks: body.teacherRemarks,
    })

    return NextResponse.json(
      {
        success: true,
        data: newRecord,
        message: "Progress record created successfully",
      } as ApiResponse<ProgressRecord>,
      { status: 201 }
    )
  } catch (error) {
    console.error("Error creating progress record:", error)
    return NextResponse.json(
      {
        success: false,
        error: "Internal Server Error",
        message: "Failed to create progress record",
      } as ApiResponse<null>,
      { status: 500 }
    )
  }
}
