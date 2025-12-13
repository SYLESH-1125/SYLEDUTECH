import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Image from "next/image"
import Link from "next/link"
import { PaperCard, PaperTexture } from "@/components/paper-texture"

export function HomeFooter() {
  return (
    <PaperTexture className="bg-[#0B0B0B] text-white pt-16 pb-8" intensity={0.04}>
      <footer>
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            {/* Newsletter Section */}
            <div className="mb-16 relative">
              <div className="flex flex-col md:flex-row items-center gap-4 md:gap-6">
                <div className="w-20 h-20 md:w-28 md:h-28 rounded-full flex items-center justify-center flex-shrink-0 relative">
                  <Image
                    src="/images/newsletter-icon.png"
                    alt="Newsletter"
                    width={120}
                    height={120}
                    className="object-cover"
                  />
                </div>

                <PaperCard
                  color="#FFFEF5"
                  shadowSize={6}
                  borderWidth={4}
                  shadowColor="rgba(255,255,255,0.1)"
                  className="w-full flex-1 py-4 px-4 md:py-6 md:px-8 flex flex-col md:flex-row items-center gap-4 md:gap-6"
                >
                  <div className="flex-1 text-center md:text-left">
                    <h3 className="text-xl md:text-2xl font-bold text-[#0B0B0B]">Get teaching tips & updates</h3>
                    <p className="text-[#666] text-sm mt-1">Join 5,000+ educators in our newsletter</p>
                  </div>

                  <div className="relative w-full md:w-auto md:min-w-[360px] lg:min-w-[420px]">
                    <Input
                      type="email"
                      placeholder="Enter your email"
                      className="border-3 border-black rounded-xl px-4 md:px-6 h-14 pr-32 md:pr-36 text-base placeholder:text-gray-500 bg-white"
                    />
                    <Button className="absolute right-2 top-2 bottom-2 bg-black text-white hover:bg-black/90 rounded-lg px-6 text-sm font-semibold whitespace-nowrap h-auto">
                      Subscribe
                    </Button>
                  </div>
                </PaperCard>
              </div>
            </div>

            {/* Footer Links */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 mb-12">
              {/* Brand Column */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-10 h-10 bg-[#FFC224] rounded-xl flex items-center justify-center border-2 border-white/20">
                    <span className="text-xl font-bold text-[#0B0B0B]">T</span>
                  </div>
                  <span className="text-xl font-bold">TeachHub</span>
                </div>
                <p className="text-gray-400 mb-6 text-sm leading-relaxed">
                  Empowering educators to create better learning experiences for students worldwide.
                </p>
                <div className="flex gap-3">
                  <a
                    href="#"
                    className="w-10 h-10 bg-[#2F81F7] rounded-full flex items-center justify-center hover:opacity-80 transition-opacity border-2 border-white/20"
                  >
                    <Facebook className="w-4 h-4" />
                  </a>
                  <a
                    href="#"
                    className="w-10 h-10 bg-[#2F81F7] rounded-full flex items-center justify-center hover:opacity-80 transition-opacity border-2 border-white/20"
                  >
                    <Twitter className="w-4 h-4" />
                  </a>
                  <a
                    href="#"
                    className="w-10 h-10 bg-[#FF6B7A] rounded-full flex items-center justify-center hover:opacity-80 transition-opacity border-2 border-white/20"
                  >
                    <Instagram className="w-4 h-4" />
                  </a>
                  <a
                    href="#"
                    className="w-10 h-10 bg-[#FF6B7A] rounded-full flex items-center justify-center hover:opacity-80 transition-opacity border-2 border-white/20"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Product Column */}
              <div>
                <h3 className="font-bold mb-4 text-white">Product</h3>
                <ul className="space-y-3 text-gray-400 text-sm">
                  <li>
                    <Link href="/dashboard" className="hover:text-white transition-colors">
                      Dashboard
                    </Link>
                  </li>
                  <li>
                    <Link href="/dashboard/students" className="hover:text-white transition-colors">
                      Student Management
                    </Link>
                  </li>
                  <li>
                    <Link href="/dashboard/upload" className="hover:text-white transition-colors">
                      Upload Notes
                    </Link>
                  </li>
                  <li>
                    <a href="#" className="hover:text-white transition-colors">
                      Analytics
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-white transition-colors">
                      Pricing
                    </a>
                  </li>
                </ul>
              </div>

              {/* Resources Column */}
              <div>
                <h3 className="font-bold mb-4 text-white">Resources</h3>
                <ul className="space-y-3 text-gray-400 text-sm">
                  <li>
                    <a href="#" className="hover:text-white transition-colors">
                      Help Center
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-white transition-colors">
                      Blog
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-white transition-colors">
                      Tutorials
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-white transition-colors">
                      Community
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-white transition-colors">
                      API Docs
                    </a>
                  </li>
                </ul>
              </div>

              {/* Contact Column */}
              <div>
                <h3 className="font-bold mb-4 text-white">Contact Us</h3>
                <ul className="space-y-4 text-gray-400 text-sm">
                  <li className="flex items-start gap-3">
                    <Mail className="w-4 h-4 mt-1 flex-shrink-0" />
                    <a href="mailto:support@teachhub.com" className="hover:text-white transition-colors">
                      support@teachhub.com
                    </a>
                  </li>
                  <li className="flex items-start gap-3">
                    <Phone className="w-4 h-4 mt-1 flex-shrink-0" />
                    <a href="tel:+1-800-TEACH" className="hover:text-white transition-colors">
                      +1-800-TEACH
                    </a>
                  </li>
                  <li className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
                    <span>San Francisco, CA 94102</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-gray-400 text-sm">
              <p>2024 TeachHub. All rights reserved.</p>
              <div className="flex gap-6">
                <a href="#" className="hover:text-white transition-colors">
                  Privacy Policy
                </a>
                <a href="#" className="hover:text-white transition-colors">
                  Terms of Service
                </a>
                <a href="#" className="hover:text-white transition-colors">
                  Cookie Policy
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </PaperTexture>
  )
}
