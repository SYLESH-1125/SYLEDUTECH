import { ArrowRight, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"
import { PaperCard, PaperTexture } from "@/components/paper-texture"

const benefits = ["Free forever for up to 50 students", "No credit card required", "Cancel anytime", "24/7 support"]

export function CTASection() {
  return (
    <PaperTexture className="bg-[#0B0B0B] py-16 md:py-24" intensity={0.04}>
      <section>
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              {/* Left Content */}
              <div>
                <h2 className="text-3xl md:text-[48px] md:leading-[56px] font-bold mb-6 text-white">
                  Ready to transform your{" "}
                  <span className="bg-[#FFC224] text-black px-3 py-1 inline-block rounded-lg border-2 border-black">
                    teaching?
                  </span>
                </h2>
                <p className="text-gray-300 text-lg leading-relaxed mb-8">
                  Join thousands of educators who are already using TeachHub to create better learning experiences for
                  their students.
                </p>

                {/* Benefits List */}
                <ul className="space-y-3 mb-8">
                  {benefits.map((benefit, index) => (
                    <li key={index} className="flex items-center gap-3 text-gray-300">
                      <div className="w-6 h-6 rounded-full bg-[#10B981] flex items-center justify-center border border-black">
                        <CheckCircle className="w-4 h-4 text-white" />
                      </div>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link href="/signup">
                    <Button className="bg-[#FFC224] text-black hover:bg-[#FFD54F] rounded-xl py-6 px-10 text-lg font-semibold h-auto w-full sm:w-auto border-2 border-black shadow-[4px_4px_0px_0px_rgba(255,255,255,0.2)] hover:shadow-[6px_6px_0px_0px_rgba(255,255,255,0.2)] hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all">
                      Start Free Trial
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>
                  </Link>
                  <Link href="/login">
                    <Button
                      variant="outline"
                      className="bg-transparent border-2 border-white text-white hover:bg-white/10 rounded-xl py-6 px-10 text-lg font-semibold h-auto w-full sm:w-auto"
                    >
                      Sign In
                    </Button>
                  </Link>
                </div>
              </div>

              <div className="flex justify-center">
                <div className="relative">
                  {/* Main Card */}
                  <PaperCard
                    color="#2F81F7"
                    shadowSize={12}
                    borderWidth={4}
                    shadowColor="rgba(255,255,255,0.1)"
                    className="p-8 relative z-10"
                  >
                    <div className="w-full max-w-[300px] mx-auto">
                      <Image
                        src="/images/design-mode/63407fbdc2d4ac5270385fd4_home-he.png"
                        alt="Teacher illustration"
                        width={300}
                        height={300}
                        className="w-full h-auto"
                      />
                    </div>

                    {/* Floating Stats */}
                    <PaperCard
                      color="#FFFEF5"
                      shadowSize={4}
                      borderWidth={2}
                      className="absolute -right-4 top-8 px-4 py-2 rounded-xl"
                    >
                      <span className="text-2xl font-bold text-[#10B981]">+45%</span>
                      <p className="text-xs text-[#666]">Engagement</p>
                    </PaperCard>

                    <PaperCard
                      color="#FFFEF5"
                      shadowSize={4}
                      borderWidth={2}
                      className="absolute -left-4 bottom-16 px-4 py-2 rounded-xl"
                    >
                      <span className="text-2xl font-bold text-[#2F81F7]">500+</span>
                      <p className="text-xs text-[#666]">Teachers</p>
                    </PaperCard>
                  </PaperCard>

                  {/* Background Decoration */}
                  <div className="absolute -bottom-4 -right-4 w-full h-full bg-[#FFC224] border-4 border-black rounded-3xl -z-10" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PaperTexture>
  )
}
