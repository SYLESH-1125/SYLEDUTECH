import { DashboardHeader } from "@/components/dashboard/header"
import { Users, FileText, BookOpen, TrendingUp } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function DashboardPage() {
  const stats = [
    { label: "Total Students", value: "60", icon: Users, color: "#2F81F7", bgColor: "#EBF4FF", link: "/dashboard/students" },
    { label: "Notes Uploaded", value: "124", icon: FileText, color: "#FF6B7A", bgColor: "#FFF0F1", link: "/dashboard/upload" },
    { label: "Active Courses", value: "8", icon: BookOpen, color: "#FFC224", bgColor: "#FFF9E6", link: "/dashboard" },
    { label: "Avg. Progress", value: "78%", icon: TrendingUp, color: "#34A853", bgColor: "#EEFBF3", link: "/dashboard/students" },
  ]

  const recentActivity = [
    {
      action: "Uploaded new notes",
      subject: "Advanced Mathematics - Chapter 5",
      time: "2 hours ago",
      color: "#FF6B7A",
      link: "/dashboard/upload"
    },
    { 
      action: "New student enrolled", 
      subject: "Emma Wilson - Chemistry 101", 
      time: "5 hours ago", 
      color: "#2F81F7",
      link: "/dashboard/students"
    },
    { 
      action: "Updated course content", 
      subject: "Introduction to Biology", 
      time: "1 day ago", 
      color: "#FFC224",
      link: "/dashboard"
    },
    {
      action: "Student completed course",
      subject: "Alex Thompson - Physics Basics",
      time: "2 days ago",
      color: "#34A853",
      link: "/dashboard/students/student-001"
    },
    {
      action: "Parent meeting scheduled",
      subject: "Ryan Wilson - Performance Review",
      time: "3 days ago",
      color: "#6366F1",
      link: "/dashboard/students/student-005"
    },
  ]

  const quickActions = [
    {
      title: "Upload Notes",
      description: "Share new study materials",
      image: "/images/product-design.svg",
      color: "#6366F1",
      link: "/dashboard/upload"
    },
    {
      title: "View Students",
      description: "Check student progress",
      image: "/images/user-research.svg",
      color: "#2F81F7",
      link: "/dashboard/students"
    },
    { 
      title: "Create Course", 
      description: "Start a new course", 
      image: "/images/ui-ux-design.svg", 
      color: "#FF6B7A",
      link: "/dashboard"
    },
  ]

  return (
    <>
      <DashboardHeader title="Dashboard" />

      <main className="p-4 md:p-6">
        <div className="bg-[#6366F1] border-4 border-black rounded-2xl p-6 md:p-8 mb-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-white z-10">
              <h1 className="text-2xl md:text-3xl font-bold mb-2">Welcome back, Teacher!</h1>
              <p className="text-white/90 text-base md:text-lg max-w-md">
                You have 3 new student enrollments and 5 pending assignments to review today.
              </p>
            </div>
            <div
              className="w-36 h-36 md:w-44 md:h-44 bg-[#FFC224] border-3 border-black rounded-2xl overflow-hidden shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex-shrink-0 flex items-center justify-center"
              style={{ width: "176px", height: "176px" }}
            >
              <Image
                src="/images/design-mode/63407fbdc2d4ac5270385fd4_home-he.png"
                alt="Welcome illustration"
                width={176}
                height={176}
                style={{ width: "176px", height: "176px", objectFit: "cover" }}
              />
            </div>
          </div>
          {/* Decorative shapes */}
          <div className="absolute top-4 right-4 w-10 h-10 md:w-12 md:h-12 bg-[#FF6B7A] border-2 border-black rounded-full opacity-60" />
          <div className="absolute bottom-4 left-1/3 w-6 h-6 md:w-8 md:h-8 bg-[#FFC224] border-2 border-black rounded-lg rotate-12 opacity-60" />
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-6">
          {stats.map((stat, index) => (
            <Link
              key={index}
              href={stat.link}
              className="bg-white border-3 border-black rounded-xl p-4 md:p-5 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transition-all cursor-pointer"
              style={{ backgroundColor: stat.bgColor }}
            >
              <div className="flex items-center justify-between mb-3">
                <div
                  className="w-10 h-10 md:w-12 md:h-12 rounded-xl flex items-center justify-center border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                  style={{ backgroundColor: stat.color }}
                >
                  <stat.icon className="w-5 h-5 md:w-6 md:h-6 text-white" />
                </div>
              </div>
              <p className="text-2xl md:text-3xl font-bold mb-1 text-[#0B0B0B]">{stat.value}</p>
              <p className="text-[#393939] font-medium text-sm md:text-base">{stat.label}</p>
            </Link>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-6">
          <div className="lg:col-span-2">
            <h2 className="text-lg md:text-xl font-bold mb-4">Quick Actions</h2>
            <div className="grid sm:grid-cols-3 gap-4">
              {quickActions.map((action, index) => (
                <Link
                  key={index}
                  href={action.link}
                  className="group bg-white border-3 border-black rounded-xl overflow-hidden shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[-2px] transition-all cursor-pointer"
                >
                  <div
                    className="h-28 relative overflow-hidden flex items-center justify-center"
                    style={{ backgroundColor: action.color, height: "112px" }}
                  >
                    <Image
                      src={action.image || "/placeholder.svg"}
                      alt={action.title}
                      width={100}
                      height={80}
                      className="object-contain group-hover:scale-110 transition-transform duration-300"
                      style={{ width: "100px", height: "80px" }}
                    />
                  </div>
                  <div className="p-3 md:p-4">
                    <h3 className="font-bold text-sm md:text-base text-[#0B0B0B]">{action.title}</h3>
                    <p className="text-xs md:text-sm text-[#393939]">{action.description}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div className="bg-[#FFC224] border-3 border-black rounded-xl p-5 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex flex-col items-center justify-center text-center">
            <div className="mb-4 flex items-center justify-center" style={{ width: "80px", height: "80px" }}>
              <Image
                src="/images/get-in-touch.svg"
                alt="Keep going"
                width={80}
                height={80}
                style={{ width: "80px", height: "80px", objectFit: "contain" }}
              />
            </div>
            <h3 className="text-lg md:text-xl font-bold text-[#0B0B0B] mb-2">Great Progress!</h3>
            <p className="text-[#393939] text-sm">
              Your students' average score improved by 15% this month. Keep up the amazing work!
            </p>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white border-3 border-black rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <div className="p-4 md:p-5 border-b-3 border-black flex items-center justify-between">
            <h2 className="text-lg md:text-xl font-bold">Recent Activity</h2>
            <span className="bg-[#2F81F7] text-white text-xs md:text-sm font-semibold px-3 py-1 rounded-full border-2 border-black">
              4 new
            </span>
          </div>
          <div className="divide-y-2 divide-black/10">
            {recentActivity.map((activity, index) => (
              <Link
                key={index}
                href={activity.link}
                className="p-4 md:p-5 flex items-start gap-3 md:gap-4 hover:bg-gray-50 transition-colors cursor-pointer"
              >
                <div
                  className="w-3 h-3 rounded-full border-2 border-black mt-1.5 flex-shrink-0"
                  style={{ backgroundColor: activity.color }}
                />
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm md:text-base text-[#0B0B0B]">{activity.action}</p>
                  <p className="text-[#393939] text-sm truncate">{activity.subject}</p>
                </div>
                <span className="text-xs md:text-sm text-[#717171] whitespace-nowrap">{activity.time}</span>
              </Link>
            ))}
          </div>
        </div>
      </main>
    </>
  )
}
