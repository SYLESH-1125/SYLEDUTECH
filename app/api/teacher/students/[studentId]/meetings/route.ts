// GET /api/teacher/students/[studentId]/meetings - Get student meetings
// POST /api/teacher/students/[studentId]/meetings - Create new meeting

import { NextResponse } from "next/server"
import { getStudentMeetings, createMeeting, getStudentById, CURRENT_TEACHER_ID } from "@/lib/db/mock-teacher-db"
import type { ApiResponse, Meeting, CreateMeetingRequest } from "@/lib/types/teacher"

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

    const meetings = await getStudentMeetings(studentId)

    return NextResponse.json({
      success: true,
      data: meetings,
    } as ApiResponse<{ upcoming: Meeting[]; past: Meeting[] }>)
  } catch (error) {
    console.error("Error fetching meetings:", error)
    return NextResponse.json(
      {
        success: false,
        error: "Internal Server Error",
        message: "Failed to fetch meetings",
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

    const body: CreateMeetingRequest = await request.json()

    // Validate required fields
    if (!body.date || !body.time || !body.mode || !body.agenda) {
      return NextResponse.json(
        {
          success: false,
          error: "Bad Request",
          message: "Missing required fields",
        } as ApiResponse<null>,
        { status: 400 }
      )
    }

    const newMeeting = await createMeeting({
      studentId,
      teacherId,
      date: body.date,
      time: body.time,
      mode: body.mode,
      agenda: body.agenda,
    })

    return NextResponse.json(
      {
        success: true,
        data: newMeeting,
        message: "Meeting scheduled successfully",
      } as ApiResponse<Meeting>,
      { status: 201 }
    )
  } catch (error) {
    console.error("Error creating meeting:", error)
    return NextResponse.json(
      {
        success: false,
        error: "Internal Server Error",
        message: "Failed to schedule meeting",
      } as ApiResponse<null>,
      { status: 500 }
    )
  }
}
