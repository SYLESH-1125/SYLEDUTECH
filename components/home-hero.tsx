import { ArrowRight, Play, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"
import { PaperCard } from "@/components/paper-texture"

export function HomeHero() {
  return (
    <section className="container mx-auto px-4 py-16 md:py-24">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-center mb-8">
          <PaperCard color="#E8F5E9" shadowSize={4} borderWidth={2} className="px-6 py-2 rounded-full">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#2E7D32]" />
              <span className="text-sm font-semibold text-[#2E7D32]">Trusted by 500+ Teachers Worldwide</span>
            </div>
          </PaperCard>
        </div>

        {/* Main Heading */}
        <div className="text-center mb-8">
          <h1 className="text-[36px] leading-[44px] md:text-[64px] font-bold md:leading-[76px] text-balance text-[#0B0B0B]">
            Empower Your Teaching with{" "}
            <span className="bg-[#2F81F7] text-white px-3 py-1 inline-block rounded-lg border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
              TeachHub
            </span>
          </h1>
          <p className="text-[#4A4A4A] text-[16px] md:text-[20px] font-medium leading-[28px] md:leading-[32px] max-w-3xl mx-auto mt-6">
            The all-in-one platform to manage your students, share notes, track progress, and create an engaging
            learning experience.
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-6 mb-16">
          <Link href="/signup">
            <Button className="bg-[#0B0B0B] text-white hover:bg-black/90 rounded-xl py-6 px-10 text-lg font-semibold h-auto w-full sm:w-auto border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all">
              Get Started Free
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
          <Button
            variant="outline"
            className="bg-[#FFFEF5] border-3 border-black hover:bg-[#FFF9E6] rounded-xl py-6 px-10 text-lg font-semibold h-auto w-full sm:w-auto shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all"
          >
            <Play className="w-5 h-5 mr-2" />
            Watch Demo
          </Button>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {/* Main Yellow Card */}
          <PaperCard
            color="#FFC224"
            shadowSize={8}
            borderWidth={4}
            className="md:col-span-2 p-6 relative overflow-hidden"
          >
            <div className="flex items-start gap-6">
              <div className="flex-1">
                <h3 className="text-2xl font-bold mb-2 text-[#0B0B0B]">Manage Students Easily</h3>
                <p className="text-[#393939] font-medium">
                  Track progress, upload notes, and communicate with your students all in one place.
                </p>

                {/* Mini Stats */}
                <div className="flex gap-3 mt-6">
                  <PaperCard color="#FFFEF5" shadowSize={3} borderWidth={2} className="px-4 py-3 rounded-xl">
                    <span className="text-2xl font-bold text-[#0B0B0B]">150+</span>
                    <p className="text-sm text-[#666]">Students</p>
                  </PaperCard>
                  <PaperCard color="#FFFEF5" shadowSize={3} borderWidth={2} className="px-4 py-3 rounded-xl">
                    <span className="text-2xl font-bold text-[#0B0B0B]">45</span>
                    <p className="text-sm text-[#666]">Notes</p>
                  </PaperCard>
                  <PaperCard color="#FFFEF5" shadowSize={3} borderWidth={2} className="px-4 py-3 rounded-xl">
                    <span className="text-2xl font-bold text-[#0B0B0B]">98%</span>
                    <p className="text-sm text-[#666]">Engagement</p>
                  </PaperCard>
                </div>
              </div>

              {/* White image container with illustration */}
              <div className="w-36 h-36 bg-[#F5F5F5] rounded-xl border-3 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex-shrink-0 flex items-center justify-center p-3">
                <Image
                  src="/images/web-design.svg"
                  alt="Dashboard illustration"
                  width={120}
                  height={120}
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
          </PaperCard>

          {/* Side Cards */}
          <div className="flex flex-col gap-6">
            {/* Coral/Pink Card - Share Notes */}
            <PaperCard color="#FF6B7A" shadowSize={6} borderWidth={4} className="p-5 flex-1">
              {/* White image container */}
              <div className="w-20 h-20 bg-[#F5F5F5] rounded-xl border-3 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center p-2 mb-4">
                <Image
                  src="/images/ui-ux-design.svg"
                  alt="Notes illustration"
                  width={60}
                  height={60}
                  className="w-full h-full object-contain"
                />
              </div>
              <h4 className="text-xl font-bold text-white">Share Notes</h4>
              <p className="text-white/90 text-sm mt-1">Upload and organize your teaching materials</p>
            </PaperCard>

            {/* Purple Card - Track Progress */}
            <PaperCard color="#6366F1" shadowSize={6} borderWidth={4} className="p-5 flex-1">
              {/* White image container */}
              <div className="w-20 h-20 bg-[#F5F5F5] rounded-xl border-3 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center p-2 mb-4">
                <Image
                  src="/images/user-research.svg"
                  alt="Analytics illustration"
                  width={60}
                  height={60}
                  className="w-full h-full object-contain"
                />
              </div>
              <h4 className="text-xl font-bold text-white">Track Progress</h4>
              <p className="text-white/90 text-sm mt-1">Monitor student engagement and growth</p>
            </PaperCard>
          </div>
        </div>
      </div>
    </section>
  )
}
