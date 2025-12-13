import Image from "next/image"
import { PaperCard, PaperTexture } from "@/components/paper-texture"

const steps = [
  {
    number: "01",
    title: "Create Your Account",
    description: "Sign up in seconds with your email. No credit card required to get started.",
    color: "#2F81F7",
    image: "/images/web-design.svg",
  },
  {
    number: "02",
    title: "Add Your Students",
    description: "Import your student list or add them manually. Organize by batch or course.",
    color: "#FF6B7A",
    image: "/images/ui-ux-design.svg",
  },
  {
    number: "03",
    title: "Upload Materials",
    description: "Share notes, assignments, and resources. Students get instant access.",
    color: "#FFC224",
    image: "/images/product-design.svg",
  },
  {
    number: "04",
    title: "Track & Improve",
    description: "Monitor engagement, gather insights, and continuously improve your teaching.",
    color: "#6366F1",
    image: "/images/user-research.svg",
  },
]

export function HowItWorksSection() {
  return (
    <PaperTexture className="bg-[#FFF9E6] py-16 md:py-24" intensity={0.025}>
      <section>
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            {/* Section Header */}
            <div className="text-center mb-12 md:mb-16">
              <h2 className="text-3xl md:text-[52px] md:leading-[60px] font-bold mb-4 text-[#0B0B0B]">
                How it{" "}
                <span className="bg-[#FFC224] text-black px-3 py-1 inline-block rounded-lg border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
                  works
                </span>
              </h2>
              <p className="text-[#4A4A4A] text-base md:text-lg font-medium leading-relaxed max-w-2xl mx-auto">
                Get started in minutes. Our simple four-step process makes it easy to transform your teaching
                experience.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {steps.map((step, index) => (
                <div key={index} className="relative">
                  {/* Connector Line (hidden on last item and mobile) */}
                  {index < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-12 left-[60%] w-full h-1 border-t-2 border-dashed border-black/20" />
                  )}

                  <PaperCard color="#FFFEF8" shadowSize={6} borderWidth={3} className="p-6 relative z-10">
                    {/* Step Number */}
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center mb-5 border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]"
                      style={{ backgroundColor: step.color }}
                    >
                      <span className="text-white font-bold">{step.number}</span>
                    </div>

                    {/* Image Container */}
                    <PaperCard
                      color="#F8F8F5"
                      shadowSize={0}
                      borderWidth={2}
                      className="w-full h-32 mb-5 flex items-center justify-center rounded-xl"
                    >
                      <Image
                        src={step.image || "/placeholder.svg"}
                        alt={step.title}
                        width={100}
                        height={100}
                        className="w-24 h-24 object-contain"
                      />
                    </PaperCard>

                    {/* Content */}
                    <h3 className="text-lg font-bold mb-2 text-[#0B0B0B]">{step.title}</h3>
                    <p className="text-[#666] text-sm leading-relaxed">{step.description}</p>
                  </PaperCard>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PaperTexture>
  )
}
