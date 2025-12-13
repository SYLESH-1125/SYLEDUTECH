"use client"

import Image from "next/image"
import { Star, ChevronLeft, ChevronRight } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { PaperCard, PaperTexture } from "@/components/paper-texture"

const testimonials = [
  {
    quote:
      "TeachHub has completely transformed how I manage my classroom. I can now track student progress in real-time and share materials instantly. My students love it!",
    name: "Sarah Mitchell",
    role: "High School Math Teacher",
    image: "/images/633b277fc2e3697bb14c6a4f-frances.png",
    rating: 5,
  },
  {
    quote:
      "As a university professor with 200+ students, organization was always a challenge. TeachHub made it effortless to manage multiple courses and batches.",
    name: "Dr. James Wilson",
    role: "University Professor",
    image: "/images/design-mode/63407fbdc2d4ac5270385fd4_home-he.png",
    rating: 5,
  },
  {
    quote:
      "The analytics feature is incredible. I can see exactly where my students are struggling and adjust my teaching approach accordingly. Game changer!",
    name: "Emily Chen",
    role: "Middle School Science Teacher",
    image: "/images/633b277fc2e3697bb14c6a4f-frances.png",
    rating: 5,
  },
]

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const current = testimonials[currentIndex]

  return (
    <PaperTexture className="bg-[#FFFEF5] py-16 md:py-24" intensity={0.02}>
      <section>
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            {/* Section Header */}
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-[52px] md:leading-[60px] font-bold mb-4 text-[#0B0B0B]">
                Loved by{" "}
                <span className="bg-[#6366F1] text-white px-3 py-1 inline-block rounded-lg border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
                  educators
                </span>
              </h2>
              <p className="text-[#4A4A4A] text-base md:text-lg font-medium leading-relaxed max-w-2xl mx-auto">
                See what teachers around the world are saying about their experience with TeachHub.
              </p>
            </div>

            {/* Testimonial Card */}
            <div className="relative max-w-5xl mx-auto">
              <PaperCard color="#FFFEF8" shadowSize={8} borderWidth={4} className="p-8 md:p-12">
                <div className="grid md:grid-cols-[1fr,200px] gap-8 items-center">
                  {/* Content */}
                  <div>
                    {/* Quote Icon */}
                    <PaperCard
                      color="#FFC224"
                      shadowSize={3}
                      borderWidth={2}
                      className="w-12 h-12 rounded-xl flex items-center justify-center mb-6"
                    >
                      <span className="text-3xl font-serif text-[#0B0B0B]">"</span>
                    </PaperCard>

                    {/* Rating */}
                    <div className="flex gap-1 mb-4">
                      {[...Array(current.rating)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-[#FFC224] text-[#FFC224]" />
                      ))}
                    </div>

                    {/* Quote */}
                    <p className="text-lg md:text-xl leading-relaxed mb-6 text-[#4A4A4A]">"{current.quote}"</p>

                    {/* Author */}
                    <div>
                      <div className="font-bold text-lg text-[#0B0B0B]">{current.name}</div>
                      <div className="text-[#666]">{current.role}</div>
                    </div>
                  </div>

                  {/* Image */}
                  <div className="hidden md:block">
                    <div className="w-[180px] h-[180px] rounded-full overflow-hidden border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] mx-auto">
                      <Image
                        src={current.image || "/placeholder.svg"}
                        alt={current.name}
                        width={180}
                        height={180}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </div>

                {/* Navigation */}
                <div className="flex items-center justify-between mt-8 pt-6 border-t-2 border-black/10">
                  <div className="flex gap-2">
                    {testimonials.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentIndex(index)}
                        className={`w-3 h-3 rounded-full border-2 border-black transition-colors ${
                          index === currentIndex ? "bg-[#2F81F7]" : "bg-[#FFFEF5]"
                        }`}
                      />
                    ))}
                  </div>

                  <div className="flex gap-3">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={prevTestimonial}
                      className="w-12 h-12 rounded-xl border-2 border-black hover:bg-[#FFF9E6] shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-1px] hover:translate-y-[-1px] transition-all bg-[#FFFEF5]"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={nextTestimonial}
                      className="w-12 h-12 rounded-xl border-2 border-black hover:bg-[#FFF9E6] shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-1px] hover:translate-y-[-1px] transition-all bg-[#FFFEF5]"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </Button>
                  </div>
                </div>
              </PaperCard>

              {/* Decorative Elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-[#FF6B7A] rounded-2xl border-3 border-black -z-10 hidden md:block" />
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-[#2F81F7] rounded-full border-3 border-black -z-10 hidden md:block" />
            </div>

            {/* Stats Bar */}
            <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
              {[
                { value: "500+", label: "Active Teachers" },
                { value: "15K+", label: "Students Managed" },
                { value: "50K+", label: "Notes Shared" },
                { value: "4.9/5", label: "Average Rating" },
              ].map((stat, index) => (
                <PaperCard
                  key={index}
                  color="#FFFEF8"
                  shadowSize={4}
                  borderWidth={2}
                  className="p-4 text-center rounded-xl"
                >
                  <div className="text-2xl md:text-3xl font-bold text-[#0B0B0B]">{stat.value}</div>
                  <div className="text-sm text-[#666]">{stat.label}</div>
                </PaperCard>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PaperTexture>
  )
}
