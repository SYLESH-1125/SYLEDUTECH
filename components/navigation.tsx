import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export function Navigation() {
  return (
    <div className="container mx-auto px-4 pt-8 pb-4">
      <nav
        className="flex flex-row items-center justify-between px-6 py-3 max-w-xl mx-auto rounded-[24px]"
        style={{
          backgroundColor: "#FFFEF5",
          border: "3px solid black",
          boxShadow: "6px 6px 0px 0px rgba(0,0,0,1)",
        }}
      >
        {/* Logo - Left side */}
        <Link href="/" className="flex flex-row items-center gap-2">
          <div className="w-10 h-10 bg-[#FFC224] rounded-xl flex items-center justify-center border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
            <span className="text-xl font-bold text-[#0B0B0B]">T</span>
          </div>
          <span className="text-lg font-bold">Teachmite</span>
        </Link>

        {/* Auth Links - Right side */}
        <div className="flex flex-row items-center gap-4">
          <Link href="/login" className="text-[15px] font-semibold hover:opacity-70 transition-opacity text-[#0B0B0B]">
            Login
          </Link>
          <Link href="/signup">
            <Button className="bg-[#0B0B0B] text-white hover:bg-black/90 rounded-full px-5 h-10 font-semibold border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-1px] hover:translate-y-[-1px] transition-all text-sm">
              Sign Up
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </nav>
    </div>
  )
}
