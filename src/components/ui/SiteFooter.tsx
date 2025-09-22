import Link from 'next/link';

export default function SiteFooter() {
  return (
    <footer className="relative" style={{ background: '#FFFFFF' }}>
      <div
        className="mx-auto"
        style={{ width: '1200px', height: '375px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '24px' }}
      >
        {/* Top row */}
        <div className="w-full flex items-center" style={{ gap: '235px', height: '100px' }}>
          <div style={{ width: '100px', height: '100px' }}>
            <div className="w-24 h-24 rounded-full" style={{ background: 'url(/next.svg) center/cover' }} />
          </div>

          <div className="flex items-center" style={{ gap: '59px' }}>
            <Link href="#" className="font-semibold" style={{ color: '#6B4D67', fontSize: '18px', lineHeight: '27px' }}>About US</Link>
            <Link href="#" className="font-semibold" style={{ color: '#6B4D67', fontSize: '18px', lineHeight: '27px' }}>Privacy Policy</Link>
            <Link href="#" className="font-semibold" style={{ color: '#6B4D67', fontSize: '18px', lineHeight: '27px' }}>Contact Us</Link>
          </div>

          <div className="flex items-center" style={{ gap: '24px' }}>
            <div className="w-8 h-8 rounded-full" style={{ background: '#5D1555' }} />
            <div className="w-8 h-8 rounded-full" style={{ background: '#5D1555' }} />
            <div className="w-8 h-8 rounded-full" style={{ background: '#5D1555' }} />
            <div className="w-8 h-8 rounded-full" style={{ background: '#5D1555' }} />
          </div>
        </div>

        <div className="w-full" style={{ borderTop: '0.7px solid #D9D9D9' }} />

        {/* Columns */}
        <div className="w-full flex" style={{ gap: '113px', height: '227px' }}>
          {/* Accounts */}
          <div className="flex flex-col" style={{ gap: '16px', width: '202px' }}>
            <span style={{ color: '#6B4D67', fontSize: '18px', lineHeight: '27px' }}>Accounts</span>
            {['Student login', 'Teacher login', 'Content creator Login', 'School login', 'Create account'].map((t) => (
              <Link key={t} href="#" className="font-semibold" style={{ color: '#6B4D67', fontSize: '16px', lineHeight: '24px' }}>{t}</Link>
            ))}
          </div>

          {/* About us */}
          <div className="flex flex-col" style={{ gap: '16px', width: '202px' }}>
            <span style={{ color: '#6B4D67', fontSize: '18px', lineHeight: '27px' }}>About us</span>
            {['About us', 'Success Stories', 'Our team'].map((t) => (
              <Link key={t} href="#" className="font-semibold" style={{ color: '#6B4D67', fontSize: '16px', lineHeight: '24px' }}>{t}</Link>
            ))}
          </div>

          {/* Packages */}
          <div className="flex flex-col" style={{ gap: '16px', width: '202px' }}>
            <span style={{ color: '#6B4D67', fontSize: '18px', lineHeight: '27px' }}>Packages</span>
            {['Starter', 'Standard', 'Premium', 'Unlimited'].map((t) => (
              <Link key={t} href="#" className="font-semibold" style={{ color: '#6B4D67', fontSize: '16px', lineHeight: '24px' }}>{t}</Link>
            ))}
          </div>

          {/* Contact */}
          <div className="flex flex-col" style={{ gap: '16px', width: '249px' }}>
            <span style={{ color: '#6B4D67', fontSize: '18px', lineHeight: '27px' }}>Contact US</span>
            <div className="flex items-center" style={{ gap: '4px' }}>
              <div className="w-6 h-6 rounded-full" style={{ background: '#5D1555' }} />
              <span className="font-semibold" style={{ color: '#5D1555', fontSize: '16px', lineHeight: '24px' }}>01116691033</span>
            </div>
            <div className="flex items-center" style={{ gap: '4px' }}>
              <div className="w-6 h-6 rounded-full" style={{ background: '#5D1555' }} />
              <span className="font-semibold" style={{ color: '#5D1555', fontSize: '16px', lineHeight: '24px' }}>mahmoud_ali@astar.click</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}


