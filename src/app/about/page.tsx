import { Button } from "@/components/ui/button"
import Link from 'next/link';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative mx-auto max-w-7xl overflow-hidden px-6 py-12 md:py-16">
        <div className="relative h-[120px] w-full overflow-hidden rounded-[20px] sm:h-[150px] md:h-[180px]">
          <img
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Frame%20225%201-YftzQsHs3aSgXGTexHVhYnlfUmcnic.png"
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="relative flex h-full items-center justify-center px-4">
            <h1 className="text-center font-serif text-2xl font-normal text-white sm:text-3xl md:text-4xl lg:text-[40px] lg:leading-[53px]">
              Who We Are & What We Do
            </h1>
          </div>
        </div>
      </div>

      {/* Mission and Who We Serve Section */}
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="text-2xl font-semibold text-[#1A1A1A]">Our Mission</h2>
            <p className="mt-4 text-base leading-relaxed text-[#555555]">
              At <span className="font-semibold">Astar</span>, we believe that education should be accessible, fair, and
              empowering. Our mission is to provide students, teachers, and schools with a reliable online platform to
              practice and take exams in a secure, easy, and innovative way.
            </p>

            <h2 className="mt-8 text-2xl font-semibold text-[#1A1A1A]">Who We Serve</h2>

            <div className="mt-6 space-y-4">
              <div className="flex gap-3">
                <div className="mt-1 h-5 w-5 flex-shrink-0">
                  <img src="/arrow-icon.png" alt="" className="h-full w-full object-contain" />
                </div>
                <div>
                  <span className="font-semibold text-[#1A1A1A]">Students</span>
                  <span className="text-[#555555]">
                    {" "}
                    → Practice with previous exams, objective questions, and instant results.
                  </span>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="mt-1 h-5 w-5 flex-shrink-0">
                  <img src="/arrow-icon.png" alt="" className="h-full w-full object-contain" />
                </div>
                <div>
                  <span className="font-semibold text-[#1A1A1A]">Teachers</span>
                  <span className="text-[#555555]">
                    {" "}
                    → Create secure exams, track student progress, and save time with smart tools.
                  </span>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="mt-1 h-5 w-5 flex-shrink-0">
                  <img src="/arrow-icon.png" alt="" className="h-full w-full object-contain" />
                </div>
                <div>
                  <span className="font-semibold text-[#1A1A1A]">Schools</span>
                  <span className="text-[#555555]">
                    {" "}
                    → Ensure organized assessments, transparent results, and a modern learning experience.
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center">
            <div className="relative h-80 w-80">
              <img
                src="/spiral-arrow-illustration-purple.jpg"
                alt="Mission illustration"
                className="h-full w-full object-contain"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Meet Our Team Section */}
      <div className="bg-[#F5F5F5] px-6 py-16">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-center font-serif text-3xl font-normal text-[#1A1A1A]">Meet Our Team</h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-[#555555]">
            Behind every great platform, there's a passionate team of educators, creators, and innovators working to
            shape the future of learning.
          </p>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {teamMembers.map((member) => (
              <div
                key={member.name}
                className="flex flex-col items-center rounded-lg bg-white p-6 text-center shadow-sm"
              >
                <img
                  src={`/.jpg?height=200&width=200&query=${member.name}`}
                  alt={member.name}
                  className="h-40 w-40 rounded-lg object-cover"
                />
                <h3 className="mt-4 text-lg font-semibold text-[#5D1555]">{member.name}</h3>
                <p className="text-sm font-medium text-[#1A1A1A]">{member.role}</p>
                <p className="mt-2 text-xs leading-relaxed text-[#555555]">{member.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <section className="h-auto min-h-[400px] md:h-[436px] bg-[#5D1555] relative overflow-hidden rounded-3xl md:rounded-[40px] mx-auto max-w-[1300px] mb-8 px-4 sm:px-6 lg:px-8 py-8 md:py-0">
  <div className="relative h-full flex flex-col lg:flex-row items-center justify-center lg:justify-between">
    {/* Text Content - Responsive */}
    <div className="flex flex-col items-center lg:items-start gap-3 md:gap-4 w-full lg:w-[702px] text-center lg:text-left">
      <h2 className="font-['PT_Serif_Caption'] font-normal text-2xl sm:text-3xl md:text-4xl lg:text-[40px] leading-tight sm:leading-[1.2] md:leading-[53px] text-[#FFF2DD] w-full lg:w-[499px] max-w-full">
        Create <span className="text-[#F1566A]">Your First</span> Online Test, Quiz, or Exam
      </h2>
      
      <p className="font-['Poppins'] font-normal text-sm sm:text-base md:text-lg lg:text-[20px] leading-relaxed sm:leading-[1.6] md:leading-[30px] text-[#FFF2DD] w-full lg:w-[702px] max-w-full">
        Start your teaching journey online with confidence. Our platform gives you the tools to create engaging quizzes and secure exams, share them with students effortlessly, and track every result in real-time.
      </p>

      {/* Buttons - Responsive */}
      <div className="flex flex-col sm:flex-row justify-left items-center gap-3 sm:gap-2.5 mt-6 md:mt-8 w-full">
      <Link href="/signup">
  <button className="bg-[#FFF2DD] text-[##5D1555] px-8 py-3 rounded-lg text-sm sm:text-base hover:bg-[#FFE0E4] transition-all duration-300">
    Sign Up Now
  </button>
</Link>
        
      
      </div>
    </div>

    {/* Illustration - Using actual image */}
    <div className="hidden lg:block w-[400px] xl:w-[500px] h-[280px] xl:h-[350px]">
      <img 
        src="/rafiki.png" 
        alt="Online Test Illustration"
        className="w-full h-full object-contain"
      />
    </div>

    {/* Mobile Illustration */}
    <div className="lg:hidden mt-8 w-full max-w-[300px] h-[200px]">
      <img 
        src="/rafiki.png" 
        alt="Online Test Illustration"
        className="w-full h-full object-contain"
      />
    </div>
  </div>
</section>
    </div>
  )
}

const teamMembers = [
  {
    name: "Ahmed Hassan",
    role: "Chief Executive Officer (CEO)",
    description: "With 12 years of experience in leadership and strategic development",
  },
  {
    name: "Ahmed Ali",
    role: "Lead Software Engineer",
    description: "8+ years in full-stack development",
  },
  {
    name: "Ali Mostafa",
    role: "Content Writer & Exam Specialist",
    description: "10 years of experience in academic content writing",
  },
  {
    name: "Omar Khaled",
    role: "Head of Education & Exams",
    description: "Over 12 years in educational technology and exam design",
  },
  {
    name: "Mahmoud Youssef",
    role: "Education Specialist",
    description: "A former teacher with 8 years of experience in curriculum design and academic assessment",
  },
  {
    name: "Karim Fathy",
    role: "Technical Support Lead",
    description:
      "With 6 years of technical support expertise, Karim seamlessly user experience by solving issues quickly",
  },
  {
    name: "Mohamed Farouk",
    role: "Full-Stack Developer",
    description: "A passionate developer with 7 years of experience in both front-end and back-end technologies",
  },
  {
    name: "Yousef El-Masry",
    role: "Data Scientist",
    description: "Expert in data analysis and machine learning with 8 years of experience",
  },
]
