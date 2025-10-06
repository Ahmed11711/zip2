import Link from "next/link"
import { Facebook, Youtube, Linkedin, Instagram, Phone, Mail } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-white border-t border-[#E5E3E0] mt-auto">
      <div className="max-w-[1400px] mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-12">

          <div className="flex items-center gap-8">
            <Link href="/about" className="text-sm font-medium text-[#6B6B6B] hover:text-[#6B2D5C]">
              About US
            </Link>
            <Link href="/privacy" className="text-sm font-medium text-[#6B6B6B] hover:text-[#6B2D5C]">
              Privacy Policy
            </Link>
            <Link href="/contact" className="text-sm font-medium text-[#6B6B6B] hover:text-[#6B2D5C]">
              Contact Us
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-[#6B2D5C] flex items-center justify-center text-white hover:bg-[#5A2550] transition-colors"
            >
              <Facebook className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-[#6B2D5C] flex items-center justify-center text-white hover:bg-[#5A2550] transition-colors"
            >
              <Youtube className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-[#6B2D5C] flex items-center justify-center text-white hover:bg-[#5A2550] transition-colors"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-[#6B2D5C] flex items-center justify-center text-white hover:bg-[#5A2550] transition-colors"
            >
              <Instagram className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-8">
          <div>
            <h3 className="font-semibold text-[#1A1A1A] mb-4">Accounts</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/login/student" className="text-sm text-[#6B6B6B] hover:text-[#6B2D5C]">
                  Student login
                </Link>
              </li>
              <li>
                <Link href="/login/teacher" className="text-sm text-[#6B6B6B] hover:text-[#6B2D5C]">
                  Teacher login
                </Link>
              </li>
              <li>
                <Link href="/login/creator" className="text-sm text-[#6B6B6B] hover:text-[#6B2D5C]">
                  Content creator Login
                </Link>
              </li>
              <li>
                <Link href="/login/school" className="text-sm text-[#6B6B6B] hover:text-[#6B2D5C]">
                  School login
                </Link>
              </li>
              <li>
                <Link href="/signup" className="text-sm text-[#6B6B6B] hover:text-[#6B2D5C]">
                  Create account
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-[#1A1A1A] mb-4">About us</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-sm text-[#6B6B6B] hover:text-[#6B2D5C]">
                  About us
                </Link>
              </li>
              <li>
                <Link href="/success" className="text-sm text-[#6B6B6B] hover:text-[#6B2D5C]">
                  Success Stories
                </Link>
              </li>
              <li>
                <Link href="/team" className="text-sm text-[#6B6B6B] hover:text-[#6B2D5C]">
                  Our team
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-[#1A1A1A] mb-4">Packages</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/packages/starter" className="text-sm text-[#6B6B6B] hover:text-[#6B2D5C]">
                  Starter
                </Link>
              </li>
              <li>
                <Link href="/packages/standard" className="text-sm text-[#6B6B6B] hover:text-[#6B2D5C]">
                  Standard
                </Link>
              </li>
              <li>
                <Link href="/packages/premium" className="text-sm text-[#6B6B6B] hover:text-[#6B2D5C]">
                  Premium
                </Link>
              </li>
              <li>
                <Link href="/packages/unlimited" className="text-sm text-[#6B6B6B] hover:text-[#6B2D5C]">
                  Unlimited
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-[#1A1A1A] mb-4">Contact US</h3>
            <ul className="space-y-2">
              <li className="flex items-center gap-2 text-sm text-[#6B6B6B]">
                <Phone className="w-4 h-4" />
                0116691033
              </li>
              <li className="flex items-center gap-2 text-sm text-[#6B6B6B]">
                <Mail className="w-4 h-4" />
                mahmoud_ali@astar.click
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  )
}
