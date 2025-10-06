import Link from 'next/link';
import { Phone, Mail, Facebook, Youtube, Linkedin, Instagram } from 'lucide-react';

export default function SiteFooter() {
  return (
    <footer className="w-full bg-white">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-6">
        {/* Top section with logo, links and social icons */}
        <div className="w-full flex flex-col md:flex-row items-start md:items-center justify-between gap-6 md:gap-0">
          {/* Logo */}
          <div className="w-24 h-24 self-start">
            <div
              className="w-24 h-24 rounded-full"
              style={{ background: 'url(/astra-logo.svg) center/cover' }}
            />
          </div>

          {/* Links */}
          <div className="flex flex-wrap gap-4 md:gap-8 self-start">
            <Link href="#" className="font-semibold text-[#6B4D67] text-base md:text-lg hover:text-[#5D1555] transition-colors">
              About US
            </Link>
            <Link href="#" className="font-semibold text-[#6B4D67] text-base md:text-lg hover:text-[#5D1555] transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="font-semibold text-[#6B4D67] text-base md:text-lg hover:text-[#5D1555] transition-colors">
              Contact Us
            </Link>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-4 self-start">
            {[Facebook, Youtube, Linkedin, Instagram].map((Icon, i) => (
              <Link
                key={i}
                href="#"
                className="rounded-full flex items-center justify-center hover:opacity-80 transition-all duration-200 hover:scale-105 bg-[#5D1555] w-9 h-9 md:w-10 md:h-10"
              >
                <Icon className="w-5 h-5 md:w-6 md:h-6 text-white" strokeWidth={1.5} />
              </Link>
            ))}
          </div>
        </div>

        <div className="w-full border-t border-[#D9D9D9]" />

        {/* Bottom section with links and contact info */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 justify-items-start">
          <div className="flex flex-col gap-4">
            <span className="text-[#6B4D67] text-lg font-medium">Accounts</span>
            {['Student login', 'Teacher login', 'Content creator Login', 'School login', 'Create account'].map((t) => (
              <Link key={t} href="#" className="font-semibold text-[#6B4D67] text-sm md:text-base hover:text-[#5D1555] transition-colors">
                {t}
              </Link>
            ))}
          </div>

          <div className="flex flex-col gap-4">
            <span className="text-[#6B4D67] text-lg font-medium">About us</span>
            {['About us', 'Success Stories', 'Our team'].map((t) => (
              <Link key={t} href="#" className="font-semibold text-[#6B4D67] text-sm md:text-base hover:text-[#5D1555] transition-colors">
                {t}
              </Link>
            ))}
          </div>

          <div className="flex flex-col gap-4">
            <span className="text-[#6B4D67] text-lg font-medium">Packages</span>
            {['Starter', 'Standard', 'Premium', 'Unlimited'].map((t) => (
              <Link key={t} href="#" className="font-semibold text-[#6B4D67] text-sm md:text-base hover:text-[#5D1555] transition-colors">
                {t}
              </Link>
            ))}
          </div>

          <div className="flex flex-col gap-4">
            <span className="text-[#6B4D67] text-lg font-medium">Contact US</span>
            <div className="flex items-center gap-2">
              <Phone className="w-5 h-5 md:w-6 md:h-6 text-[#5D1555]" />
              <span className="font-semibold text-[#5D1555] text-sm md:text-base">01116691033</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-5 h-5 md:w-6 md:h-6 text-[#5D1555]" />
              <span className="font-semibold text-[#5D1555] text-sm md:text-base">mahmoud_ali@astar.click</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}