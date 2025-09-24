'use client';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

const Plus = ({ size = 10, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M12 5V19" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    <path d="M5 12H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

const ExamIcon = ({ size = 14, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M14 2H6C5.46957 2 4.96086 2.21071 4.58579 2.58579C4.21071 2.96086 4 3.46957 4 4V20C4 20.5304 4.21071 21.0391 4.58579 21.4142C4.96086 21.7893 5.46957 22 6 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V8L14 2Z" stroke="currentColor" strokeWidth="0.5"/>
    <path d="M14 2V8H20" stroke="currentColor" strokeWidth="0.5"/>
    <path d="M16 13H8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    <path d="M16 17H8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    <path d="M10 9H9H8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

export default function DashboardNav() {
  const pathname = usePathname();
  const isCreateExam = pathname === '/dashboard/data-entry';
  const showAddExamButton = pathname === '/dashboard/data-entry/exams';
  const isExamsPage = pathname === '/dashboard/data-entry/exams';
  const isPastExamsPage = pathname === '/dashboard/past-exams';

  return (
    <nav className="relative" style={{ backgroundColor: '#F7F7F7', height: '104px' }}>
      <div className="w-full h-full flex items-center justify-between px-6">
        

        <Link href="/dashboard/data-entry/exams" className="flex items-center">
          <div className="flex items-center gap-0" style={{ width: '146px', height: '80px' }}>
<div className="flex items-center justify-center" style={{ width: '50px', height: '50px' }}>
  <Image
    src="/astra-logo.svg"
    alt="Astra Logo"
    width={50}
    height={50}
    priority
  />
</div>
            
            
            <span 
              className="ml-2 font-semibold"
              style={{ 
                fontFamily: 'Kameron, serif',
                fontSize: '20px',
                lineHeight: '24px',
                color: '#5D1555',
                width: '66px',
                height: '24px'
              }}
            >
              ASTAR
            </span>
          </div>
        </Link>

        <div className="absolute left-1/2 transform -translate-x-1/2">
          {isCreateExam ? (
            <div 
              className="text-center"
              style={{
                width: '181px',
                height: '36px',
                position: 'absolute',
                left: 'calc(50% - 181px/2 + 0.5px)',
                top: '40px'
              }}
            >
              <span 
                style={{
                  fontFamily: 'Poppins',
                  fontStyle: 'normal',
                  fontWeight: 600,
                  fontSize: '24px',
                  lineHeight: '36px',
                  color: '#1A1A1A'
                }}
              >
                Add New Exam
              </span>
            </div>
          ) : (
            <div 
              className="bg-white rounded-[50px] border border-gray-200 shadow-sm"
              style={{
                width: '331px',
                height: '56px',
              }}
            >
              <div className="flex items-center p-1 h-full w-full">
                {/* Dashboard Button */}
                <Link
                  href="/dashboard/data-entry/exams"
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-full transition-all duration-200 flex-1 justify-center ${
                    isExamsPage 
                      ? 'text-white' 
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                  style={{
                    backgroundColor: isExamsPage ? '#5D1555' : 'transparent'
                  }}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M3 3H10V10H3V3Z"/>
                    <path d="M14 3H21V10H14V3Z"/>
                    <path d="M3 14H10V21H3V14Z"/>
                    <path d="M14 14H21V21H14V14Z"/>
                  </svg>
                  <span className="font-medium" style={{ fontFamily: 'Poppins' }}>Dashboard</span>
                </Link>

                <Link
                  href="/dashboard/past-exams"
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-full transition-all duration-200 flex-1 justify-center ${
                    isPastExamsPage 
                      ? 'text-white' 
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                  style={{
                    backgroundColor: isPastExamsPage ? '#5D1555' : 'transparent'
                  }}
                >
                  <ExamIcon size={20} />
                  <span className="font-medium" style={{ fontFamily: 'Poppins' }}>Past Exams</span>
                </Link>
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center">
          {showAddExamButton && (
            <Link
              href="/dashboard/data-entry"
              className="flex items-center gap-2 px-6 py-2.5 rounded-lg transition-colors shadow-sm hover:opacity-90"
              style={{ backgroundColor: '#5D1555' }}
            >
              <Plus size={20} className="text-white" />
              <span className="text-white font-medium" style={{ fontFamily: 'Poppins', fontSize: '18px' }}>
                Add New Exam
              </span>
            </Link>
          )}

          {!showAddExamButton && (
            <div className="w-40"></div>
          )}
        </div>
      </div>
    </nav>
  );
}