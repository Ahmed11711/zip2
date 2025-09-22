import Link from 'next/link';
import { Phone, Mail, Facebook, Youtube, Linkedin, Instagram } from 'lucide-react';

export default function SiteFooter() {
  return (
    <footer className="w-full" style={{ background: '#FFFFFF' }}>
      <div
        className="mx-auto"
        style={{
          width: '100%',
          maxWidth: '1200px',
          height: '375px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '24px',
          padding: '0 20px', // علشان مايلزقش المحتوى في الأطراف
        }}
      >
        {/* Top row */}
        <div className="w-full flex items-center justify-between" style={{ height: '100px' }}>
          <div style={{ width: '100px', height: '100px' }}>
            <div
              className="w-24 h-24 rounded-full"
              style={{ background: 'url(/astra-logo.svg) center/cover' }}
            />
          </div>

          <div className="flex items-center" style={{ gap: '59px' }}>
            <Link href="#" className="font-semibold" style={{ color: '#6B4D67', fontSize: '18px' }}>
              About US
            </Link>
            <Link href="#" className="font-semibold" style={{ color: '#6B4D67', fontSize: '18px' }}>
              Privacy Policy
            </Link>
            <Link href="#" className="font-semibold" style={{ color: '#6B4D67', fontSize: '18px' }}>
              Contact Us
            </Link>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-6">
            {[Facebook, Youtube, Linkedin, Instagram].map((Icon, i) => (
              <Link
                key={i}
                href="#"
                className="w-8 h-8 bg-[#5D1555] rounded-full flex items-center justify-center hover:opacity-80 transition-opacity"
              >
                <Icon className="w-5 h-5 text-white" />
              </Link>
            ))}
          </div>
        </div>

        <div className="w-full" style={{ borderTop: '0.7px solid #D9D9D9' }} />

        {/* Columns */}
        <div className="w-full flex justify-between" style={{ height: '227px' }}>
          {/* Accounts */}
          <div className="flex flex-col gap-4 w-[202px]">
            <span style={{ color: '#6B4D67', fontSize: '18px' }}>Accounts</span>
            {['Student login', 'Teacher login', 'Content creator Login', 'School login', 'Create account'].map((t) => (
              <Link key={t} href="#" className="font-semibold" style={{ color: '#6B4D67', fontSize: '16px' }}>
                {t}
              </Link>
            ))}
          </div>

          {/* About us */}
          <div className="flex flex-col gap-4 w-[202px]">
            <span style={{ color: '#6B4D67', fontSize: '18px' }}>About us</span>
            {['About us', 'Success Stories', 'Our team'].map((t) => (
              <Link key={t} href="#" className="font-semibold" style={{ color: '#6B4D67', fontSize: '16px' }}>
                {t}
              </Link>
            ))}
          </div>

          {/* Packages */}
          <div className="flex flex-col gap-4 w-[202px]">
            <span style={{ color: '#6B4D67', fontSize: '18px' }}>Packages</span>
            {['Starter', 'Standard', 'Premium', 'Unlimited'].map((t) => (
              <Link key={t} href="#" className="font-semibold" style={{ color: '#6B4D67', fontSize: '16px' }}>
                {t}
              </Link>
            ))}
          </div>

          {/* Contact Us */}
          <div className="flex flex-col gap-4 w-[249px]">
            <span style={{ color: '#6B4D67', fontSize: '18px' }}>Contact US</span>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full" style={{ background: '#5D1555' }} />
              <span className="font-semibold" style={{ color: '#5D1555', fontSize: '16px' }}>01116691033</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full" style={{ background: '#5D1555' }} />
              <span className="font-semibold" style={{ color: '#5D1555', fontSize: '16px' }}>mahmoud_ali@astar.click</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
