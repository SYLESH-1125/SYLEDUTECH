"use client"

import Link from "next/link"
import Image from "next/image"
import { usePathname, useRouter } from "next/navigation"
import { Award, LayoutDashboard, Users, Upload, UserCircle, LogOut, Menu, X } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"
import { useState, useRef, useEffect } from "react"

const sidebarItems = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Students", href: "/dashboard/students", icon: Users },
  { name: "Upload Notes", href: "/dashboard/upload", icon: Upload },
  { name: "Profile", href: "/dashboard/profile", icon: UserCircle },
]

interface DashboardHeaderProps {
  title: string
}

export function DashboardHeader({ title }: DashboardHeaderProps) {
  const pathname = usePathname()
  const router = useRouter()
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  // Mock user data
  const user = {
    name: "John Carter",
    avatar: "/placeholder.svg?height=40&width=40",
    experience: "5 Years",
  }

  const handleLogout = () => {
    router.push("/login")
  }

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false)
      }
    }
    if (menuOpen) {
      document.addEventListener("mousedown", handleClickOutside)
    }
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [menuOpen])

  return (
    <>
      {/* Top Header Bar */}
      <header className="bg-white border-b-4 border-black px-4 md:px-6 py-3 sticky top-0 z-20">
        <div className="flex items-center justify-between gap-4">
          {/* Logo and Title */}
          <div className="flex items-center gap-4">
            <Link href="/dashboard" className="flex items-center gap-2 flex-shrink-0">
              <div className="w-10 h-10 bg-[#FFC224] rounded-xl flex items-center justify-center border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                <span className="text-xl font-bold text-[#0B0B0B]">T</span>
              </div>
              <span className="text-lg font-bold hidden sm:block">Teachmite</span>
            </Link>
            <div className="hidden md:block w-px h-8 bg-black/20" />
            <h1 className="text-xl md:text-2xl font-bold truncate">{title}</h1>
          </div>

          {/* Right Side Controls */}
          <div className="flex items-center gap-3">
            {/* Experience Badge */}
            <div className="hidden md:flex items-center gap-2 bg-[#FFC224] px-3 py-1.5 rounded-full border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
              <Award className="w-4 h-4" />
              <span className="font-semibold text-sm">{user.experience} Experience</span>
            </div>

            {/* Profile Avatar */}
            <Avatar className="w-10 h-10 border-2 border-black flex-shrink-0">
              <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.name} />
              <AvatarFallback className="bg-[#2F81F7] text-white font-bold text-sm">JC</AvatarFallback>
            </Avatar>

            {/* Menu Button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex items-center gap-2 bg-white border-2 border-black rounded-full pl-3 pr-1.5 py-1.5 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] transition-all"
            >
              <span className="font-bold text-sm">{menuOpen ? "Close" : "Menu"}</span>
              <span
                className={cn(
                  "w-7 h-7 flex items-center justify-center rounded-full transition-all duration-300",
                  menuOpen ? "bg-black text-white" : "bg-[#6366F1] text-white",
                )}
              >
                {menuOpen ? <X className="w-3.5 h-3.5" /> : <Menu className="w-3.5 h-3.5" />}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Backdrop overlay */}
      {menuOpen && (
        <div className="fixed inset-0 bg-black/30 z-30 transition-opacity" onClick={() => setMenuOpen(false)} />
      )}

      {/* Sidebar Panel */}
      <aside
        ref={menuRef}
        className={cn(
          "fixed right-0 top-0 h-full w-80 z-40 flex flex-col transition-transform duration-500 ease-out p-4",
          menuOpen ? "translate-x-0" : "translate-x-full",
        )}
      >
        {/* Pre-layers for staggered effect */}
        <div
          className={cn(
            "absolute inset-y-4 right-4 w-72 bg-[#B19EEF] rounded-2xl border-3 border-black transition-transform duration-300 delay-0",
            menuOpen ? "translate-x-0" : "translate-x-full",
          )}
        />
        <div
          className={cn(
            "absolute inset-y-4 right-4 w-72 bg-[#6366F1] rounded-2xl border-3 border-black transition-transform duration-300 delay-75",
            menuOpen ? "-translate-x-2" : "translate-x-full",
          )}
        />

        {/* Main panel */}
        <div
          className={cn(
            "relative bg-white border-3 border-black rounded-2xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex flex-col h-full overflow-hidden transition-transform duration-500 delay-150",
            menuOpen ? "translate-x-0" : "translate-x-full",
          )}
        >
          {/* Header with logo and close */}
          <div className="p-4 border-b-3 border-black flex items-center justify-between">
            <Link href="/dashboard" className="flex items-center gap-2" onClick={() => setMenuOpen(false)}>
              <div className="w-9 h-9 bg-[#FFC224] rounded-lg flex items-center justify-center border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                <span className="text-lg font-bold text-[#0B0B0B]">T</span>
              </div>
              <span className="text-lg font-bold">Teachmite</span>
            </Link>

            <button
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-1.5 bg-black text-white rounded-full px-3 py-1.5 text-sm font-bold hover:bg-black/80 transition-colors"
            >
              Close
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Decorative Image - explicit dimensions */}
          <div className="px-4 pt-4">
            <div className="bg-[#FFC224] border-2 border-black rounded-xl p-3 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
              <div
                className="bg-[#F5F5F5] rounded-lg border-2 border-black flex items-center justify-center"
                style={{ height: "100px" }}
              >
                <Image
                  src="/images/product-design.svg"
                  alt="Teacher illustration"
                  width={160}
                  height={80}
                  className="object-contain"
                  style={{ width: "160px", height: "80px" }}
                />
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="flex-1 p-4 space-y-1.5">
            {sidebarItems.map((item, index) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={cn(
                    "flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-bold transition-all group",
                    isActive
                      ? "bg-[#0B0B0B] text-white border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]"
                      : "hover:bg-gray-100 text-[#393939] border-2 border-transparent hover:border-gray-200",
                  )}
                >
                  <span
                    className={cn(
                      "w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-colors flex-shrink-0",
                      isActive
                        ? "bg-white text-black border-white"
                        : "bg-gray-100 text-gray-500 border-gray-200 group-hover:bg-[#6366F1] group-hover:text-white group-hover:border-[#6366F1]",
                    )}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <item.icon className="w-4 h-4 flex-shrink-0" />
                  <span className="flex-1">{item.name}</span>
                </Link>
              )
            })}
          </nav>

          {/* Quick Links */}
          <div className="px-4 pb-2">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1.5 px-3">Quick Links</p>
            <div className="flex gap-3 px-3">
              {["Help", "Settings", "Support"].map((label) => (
                <button
                  key={label}
                  className="text-sm font-medium text-[#393939] hover:text-[#6366F1] transition-colors"
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Logout */}
          <div className="p-4 border-t-3 border-black bg-[#F9F9F9]">
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-bold text-[#FF4A60] hover:bg-red-50 w-full transition-all border-2 border-transparent hover:border-[#FF4A60]"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>
      </aside>
    </>
  )
}
