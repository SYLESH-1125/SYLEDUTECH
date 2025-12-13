"use client"

import type React from "react"

import { useState, useRef } from "react"
import Image from "next/image"
import { DashboardHeader } from "@/components/dashboard/header"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Upload, FileText, X, CheckCircle, Lightbulb, BookOpen, FileUp } from "lucide-react"

export default function UploadNotesPage() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    course: "",
  })
  const [file, setFile] = useState<File | null>(null)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [isUploading, setIsUploading] = useState(false)
  const [uploadSuccess, setUploadSuccess] = useState(false)
  const [dragActive, setDragActive] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0])
    }
  }

  const handleFile = (selectedFile: File) => {
    const allowedTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "application/vnd.ms-powerpoint",
      "application/vnd.openxmlformats-officedocument.presentationml.presentation",
    ]
    if (allowedTypes.includes(selectedFile.type)) {
      setFile(selectedFile)
      setUploadSuccess(false)
    } else {
      alert("Please upload a PDF, DOCX, or PPT file")
    }
  }

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0])
    }
  }

  const removeFile = () => {
    setFile(null)
    setUploadProgress(0)
    setUploadSuccess(false)
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!file || !formData.title || !formData.course) return

    setIsUploading(true)
    setUploadProgress(0)

    for (let i = 0; i <= 100; i += 10) {
      await new Promise((resolve) => setTimeout(resolve, 150))
      setUploadProgress(i)
    }

    setIsUploading(false)
    setUploadSuccess(true)

    setTimeout(() => {
      setFormData({ title: "", description: "", course: "" })
      setFile(null)
      setUploadProgress(0)
      setUploadSuccess(false)
    }, 3000)
  }

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + " B"
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB"
    return (bytes / (1024 * 1024)).toFixed(1) + " MB"
  }

  return (
    <>
      <DashboardHeader title="Upload Notes" />

      <main className="p-4 md:p-6">
        <div className="bg-[#6366F1] border-3 border-black rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] p-5 md:p-6 mb-6 overflow-hidden relative">
          <div className="flex flex-col lg:flex-row items-center gap-6">
            <div className="flex-1 text-white z-10">
              <h2 className="text-2xl md:text-3xl font-bold mb-2">Share Knowledge</h2>
              <p className="text-white/90 text-base md:text-lg mb-4">
                Upload study materials and help your students excel in their learning journey.
              </p>
              <div className="flex flex-wrap gap-3">
                <div className="bg-white/20 backdrop-blur-sm rounded-xl px-3 py-2 border-2 border-white/30 flex items-center gap-2">
                  <FileUp className="w-5 h-5" />
                  <span className="text-sm font-semibold">PDF, DOCX, PPT</span>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-xl px-3 py-2 border-2 border-white/30 flex items-center gap-2">
                  <BookOpen className="w-5 h-5" />
                  <span className="text-sm font-semibold">All Courses</span>
                </div>
              </div>
            </div>
            <div className="relative flex-shrink-0" style={{ width: "160px", height: "160px" }}>
              <div className="absolute inset-0 bg-[#FF6B7A] rounded-xl border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] transform -rotate-3"></div>
              <div className="absolute inset-0 bg-white rounded-xl border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center overflow-hidden p-2">
                <Image
                  src="/images/web-design.svg"
                  alt="Upload illustration"
                  width={130}
                  height={130}
                  style={{ width: "130px", height: "130px", objectFit: "contain" }}
                />
              </div>
            </div>
          </div>
          {/* Decorative shapes */}
          <div className="absolute top-4 right-4 w-10 h-10 md:w-12 md:h-12 bg-[#FFC224] rounded-full border-2 border-black opacity-60"></div>
          <div className="absolute bottom-4 left-1/4 w-6 h-6 md:w-8 md:h-8 bg-[#FF6B7A] rounded-full border-2 border-black opacity-40"></div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Upload Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Success Alert */}
            {uploadSuccess && (
              <div className="bg-[#34A853] text-white border-4 border-black rounded-2xl p-4 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex items-center gap-3">
                <CheckCircle className="w-6 h-6 flex-shrink-0" />
                <div>
                  <p className="font-bold">Notes Uploaded Successfully!</p>
                  <p className="text-sm opacity-90">Your notes have been shared with the selected course.</p>
                </div>
              </div>
            )}

            {/* Upload Card */}
            <div className="bg-white border-4 border-black rounded-2xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
              <div className="p-4 md:p-6 border-b-4 border-black bg-[#F5F5F5]">
                <h2 className="text-xl font-bold">Upload New Notes</h2>
                <p className="text-[#393939] mt-1">Share study materials with your students</p>
              </div>

              <form onSubmit={handleSubmit} className="p-4 md:p-6 space-y-5">
                {/* Notes Title */}
                <div className="space-y-2">
                  <Label htmlFor="title" className="text-base font-semibold">
                    Notes Title <span className="text-[#FF4A60]">*</span>
                  </Label>
                  <Input
                    id="title"
                    placeholder="Enter the title of your notes"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="h-12 border-3 border-black rounded-xl text-base focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-[#6366F1]"
                    required
                  />
                </div>

                {/* Description */}
                <div className="space-y-2">
                  <Label htmlFor="description" className="text-base font-semibold">
                    Description
                  </Label>
                  <Textarea
                    id="description"
                    placeholder="Briefly describe what these notes cover..."
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="min-h-[100px] border-3 border-black rounded-xl text-base focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-[#6366F1] resize-none"
                  />
                </div>

                {/* Course Selector */}
                <div className="space-y-2">
                  <Label className="text-base font-semibold">
                    Course / Batch <span className="text-[#FF4A60]">*</span>
                  </Label>
                  <Select
                    value={formData.course}
                    onValueChange={(value) => setFormData({ ...formData, course: value })}
                  >
                    <SelectTrigger className="h-12 border-3 border-black rounded-xl text-base focus:ring-0 focus:ring-offset-0">
                      <SelectValue placeholder="Select a course or batch" />
                    </SelectTrigger>
                    <SelectContent className="border-3 border-black rounded-xl">
                      <SelectItem value="physics-101-a">Physics 101 - Batch A</SelectItem>
                      <SelectItem value="chemistry-basics-b">Chemistry Basics - Batch B</SelectItem>
                      <SelectItem value="advanced-math-a">Advanced Mathematics - Batch A</SelectItem>
                      <SelectItem value="biology-fundamentals-c">Biology Fundamentals - Batch C</SelectItem>
                      <SelectItem value="all">All Students</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* File Upload */}
                <div className="space-y-2">
                  <Label className="text-base font-semibold">
                    Upload File <span className="text-[#FF4A60]">*</span>
                  </Label>

                  {!file ? (
                    <div
                      className={`border-3 border-dashed rounded-xl p-6 md:p-8 text-center cursor-pointer transition-all ${
                        dragActive
                          ? "border-[#6366F1] bg-indigo-50"
                          : "border-black hover:border-[#6366F1] hover:bg-gray-50"
                      }`}
                      onDragEnter={handleDrag}
                      onDragLeave={handleDrag}
                      onDragOver={handleDrag}
                      onDrop={handleDrop}
                      onClick={() => fileInputRef.current?.click()}
                    >
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept=".pdf,.doc,.docx,.ppt,.pptx"
                        onChange={handleFileInput}
                        className="hidden"
                      />
                      <div className="w-14 h-14 md:w-16 md:h-16 bg-[#6366F1] rounded-full flex items-center justify-center mx-auto mb-4 border-3 border-black">
                        <Upload className="w-7 h-7 md:w-8 md:h-8 text-white" />
                      </div>
                      <p className="font-semibold text-base md:text-lg mb-1">Drag & drop your file here</p>
                      <p className="text-[#717171] mb-3 md:mb-4">or click to browse</p>
                      <p className="text-sm text-[#393939]">Supported: PDF, DOCX, PPT (max 25MB)</p>
                    </div>
                  ) : (
                    <div className="border-3 border-black rounded-xl p-4 bg-[#F5F5F5]">
                      <div className="flex items-center gap-3 md:gap-4">
                        <div className="w-10 h-10 md:w-12 md:h-12 bg-[#6366F1] rounded-xl flex items-center justify-center border-2 border-black flex-shrink-0">
                          <FileText className="w-5 h-5 md:w-6 md:h-6 text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold truncate text-sm md:text-base">{file.name}</p>
                          <p className="text-xs md:text-sm text-[#717171]">{formatFileSize(file.size)}</p>
                        </div>
                        <button
                          type="button"
                          onClick={removeFile}
                          className="p-2 hover:bg-gray-200 rounded-lg transition-colors flex-shrink-0"
                        >
                          <X className="w-5 h-5 text-[#717171]" />
                        </button>
                      </div>

                      {isUploading && (
                        <div className="mt-4">
                          <Progress value={uploadProgress} className="h-2 bg-gray-200 [&>div]:bg-[#6366F1]" />
                          <p className="text-sm text-[#717171] mt-2">Uploading... {uploadProgress}%</p>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  disabled={!file || !formData.title || !formData.course || isUploading}
                  className="w-full h-12 md:h-14 bg-[#6366F1] text-white hover:bg-[#5558E3] rounded-xl text-base md:text-lg font-semibold border-3 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] disabled:hover:translate-x-0 disabled:hover:translate-y-0"
                >
                  <Upload className="w-5 h-5 mr-2" />
                  {isUploading ? "Uploading..." : "Upload Notes"}
                </Button>
              </form>
            </div>
          </div>

          <div className="space-y-6">
            {/* Tips Card with illustration */}
            <div className="bg-[#FFC224] border-4 border-black rounded-2xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
              <div className="p-4 border-b-4 border-black flex items-center gap-3">
                <div className="w-10 h-10 bg-white rounded-xl border-2 border-black flex items-center justify-center">
                  <Lightbulb className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-lg">Quick Tips</h3>
              </div>
              <div className="p-4 space-y-3">
                {[
                  "Use clear, descriptive titles for easy searchability",
                  "Add detailed descriptions to help students",
                  "Keep file sizes under 25MB for faster uploads",
                ].map((tip, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-white rounded-full border-2 border-black flex items-center justify-center text-sm font-bold flex-shrink-0">
                      {i + 1}
                    </div>
                    <p className="text-sm font-medium">{tip}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Uploads */}
            <div className="bg-white border-4 border-black rounded-2xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
              <div className="p-4 border-b-4 border-black bg-[#F5F5F5]">
                <h3 className="font-bold text-lg">Recent Uploads</h3>
              </div>
              <div className="p-4 space-y-3">
                {[
                  { name: "Physics Chapter 5", date: "2 days ago", color: "#2F81F7" },
                  { name: "Chemistry Lab Manual", date: "1 week ago", color: "#34A853" },
                  { name: "Math Problems Set", date: "2 weeks ago", color: "#FF6B7A" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 p-2 rounded-xl hover:bg-gray-50 transition-colors">
                    <div
                      className="w-10 h-10 rounded-xl border-2 border-black flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: item.color }}
                    >
                      <FileText className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm truncate">{item.name}</p>
                      <p className="text-xs text-[#717171]">{item.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#FF6B7A] border-3 border-black rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] p-4 overflow-hidden">
              <div
                className="bg-white rounded-lg border-2 border-black flex items-center justify-center mb-3"
                style={{ height: "100px" }}
              >
                <Image
                  src="/images/ui-ux-design.svg"
                  alt="Teaching illustration"
                  width={160}
                  height={80}
                  style={{ width: "160px", height: "80px", objectFit: "contain" }}
                />
              </div>
              <p className="text-white font-bold text-center">Happy Teaching!</p>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
