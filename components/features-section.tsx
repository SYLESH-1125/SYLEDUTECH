import { Users, Upload, BarChart3, MessageSquare, Shield, Zap } from "lucide-react"
import Image from "next/image"
import { PaperCard, PaperTexture } from "@/components/paper-texture"

const features = [
  {
    icon: Users,
    title: "Student Management",
    description:
      "Organize and manage all your students in one centralized dashboard with powerful filtering and search.",
    color: "#2F81F7",
    image: "/images/web-design.svg",
  },
  {
    icon: Upload,
    title: "Note Sharing",
    description: "Upload PDFs, documents, and resources. Students can access materials anytime, anywhere.",
    color: "#FF6B7A",
    image: "/images/ui-ux-design.svg",
  },
  {
    icon: BarChart3,
    title: "Progress Tracking",
    description: "Real-time analytics and insights on student engagement, completion rates, and performance.",
    color: "#FFC224",
    image: "/images/product-design.svg",
  },
  {
    icon: MessageSquare,
    title: "Communication",
    description: "Send announcements, feedback, and updates directly to students or entire batches.",
    color: "#6366F1",
    image: "/images/user-research.svg",
  },
  {
    icon: Shield,
    title: "Secure & Private",
    description: "Enterprise-grade security to protect your data and your students' information.",
    color: "#10B981",
    image: "/images/motion-graphics.svg",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Optimized for speed so you can focus on teaching, not waiting for pages to load.",
    color: "#F59E0B",
    image: "/images/get-in-touch.svg",
  },
]

export function FeaturesSection() {
  return (
    <PaperTexture className="bg-[#FFFEF5] py-16 md:py-24" intensity={0.02}>
      <section id="features">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            {/* Section Header */}
            <div className="text-center mb-12 md:mb-16">
              <h2 className="text-3xl md:text-[52px] md:leading-[60px] font-bold mb-4 text-[#0B0B0B]">
                Everything you need to{" "}
                <span className="bg-[#FF6B7A] text-white px-3 py-1 inline-block rounded-lg border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
                  teach better
                </span>
              </h2>
              <p className="text-[#4A4A4A] text-base md:text-lg font-medium leading-relaxed max-w-2xl mx-auto">
                A complete suite of tools designed specifically for educators to streamline their workflow and enhance
                student learning.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((feature, index) => (
                <PaperCard
                  key={index}
                  color="#FFFEF8"
                  shadowSize={0}
                  borderWidth={3}
                  className="p-6 hover:translate-y-[-4px] hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all duration-300 group"
                >
                  {/* White container with icon/image */}
                  <div className="flex items-start gap-4 mb-4">
                    <div
                      className="w-14 h-14 rounded-2xl flex items-center justify-center border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] flex-shrink-0"
                      style={{ backgroundColor: feature.color }}
                    >
                      <feature.icon className="w-7 h-7 text-white" />
                    </div>

                    {/* Small image preview */}
                    <div className="w-16 h-16 bg-[#F5F5F5] rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center p-2 opacity-0 group-hover:opacity-100 transition-opacity ml-auto">
                      <Image
                        src={feature.image || "/placeholder.svg"}
                        alt={feature.title}
                        width={48}
                        height={48}
                        className="w-full h-full object-contain"
                      />
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold mb-2 text-[#0B0B0B]">{feature.title}</h3>
                  <p className="text-[#666] leading-relaxed">{feature.description}</p>
                </PaperCard>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PaperTexture>
  )
}
