"use client"

import { useEffect } from "react"
import dynamic from "next/dynamic"
import { CheckCircle, Users, Star, ChevronRight, Play } from 'lucide-react'
import Link from 'next/link';
import Image from "next/image";
const AstraLandingPage = () => {
  useEffect(() => {
    // Scroll handling removed as it was unused
  }, [])

  const plans = [
    {
      name: "Starter",
      price: "1000 EGP",
      highlight: false,
      popular: false,
      features: [
        "Access to 10 practice exams",
        "Objective questions only",
        "Review basic answers",
        "Previous exams access",
        "Priority support",
      ],
      color: "from-blue-500 to-blue-600",
    },
    {
      name: "Standard",
      price: "2500 EGP",
      highlight: false,
      popular: false,
      features: [
        "Access to 50 practice exams",
        "Short-answer questions",
        "Track progress & scores",
        "Review explanations",
        "Priority support",
      ],
      color: "from-green-500 to-green-600",
    },
    {
      name: "Premium",
      price: "4000 EGP",
      highlight: true,
      popular: true,
      features: ["Unlimited exams", "Up to 1000 students", "Auto-marking", "Previous exams access", "Priority support"],
      color: "from-purple-500 to-purple-600",
    },
    {
      name: "Customized",
      price: "5000 EGP",
      highlight: false,
      popular: false,
      features: [
        "Unlimited practice exams",
        "All question types",
        "Advanced analytics",
        "Access to past years' exams",
        "Dedicated support",
      ],
      color: "from-orange-500 to-orange-600",
    },
  ]

  const features = [
    {
      icon: <img src="/icon1.png" alt="icon" className="w-16 h-16 md:w-20 md:h-20" />,
      title: "Objective Questions",
      description: "Easily create and manage clear, structured, and auto-gradable questions.",
      color: "bg-purple-600",
    },
    {
      icon: <img src="/icon2.png" alt="icon" className="w-16 h-16 md:w-20 md:h-20" />,
      title: "Previous Exams",
      description: "Access and review past exams to help students prepare more effectively.",
      color: "bg-purple-600",
    },
    {
      icon: <img src="/icon3.png" alt="icon" className="w-16 h-16 md:w-20 md:h-20" />,
      title: "Progress Tracking",
      description: "Track every student's progress with detailed insights and performance analytics.",
      color: "bg-purple-600",
    },
    {
      icon: <img src="/icon1.png" alt="icon" className="w-16 h-16 md:w-20 md:h-20" />,
      title: "Smart Grading",
      description: "Automatically grade submissions to save time and ensure accurate evaluation.",
      color: "bg-purple-600",
    },
  ]

  const successStories = [
    {
      type: "Student Success Story",
      content:
        "I used Astra to practice with past exams before my finals. The instant feedback and progress tracking helped me identify my weaknesses and strengthen them. I felt more confident and scored higher than ever before!",
      author: "Salma, Grade 11 Student",
      rating: 5,
    },
    {
      type: "Teacher Success Story",
      content:
        "As a teacher, Astra has transformed the way I manage exams - can easily create objective and essay questions, track each student's progress, and provide targeted feedback. It has reduced my workload and made assessment more meaningful.",
      author: "Ms. Huda, English Teacher",
      rating: 5,
    },
    {
      type: "School Success Story",
      content:
        "Since adopting Astra, our school has been able to run exams for over 500 students simultaneously without any technical issues. The platform has helped streamline our teaching processes, and students now receive instant feedback that helps them improve.",
      author: "Alhor International School",
      rating: 5,
    },
  ]

  const PricingGrid = dynamic(() => import('@/components/PricingGrid'), { ssr: false });

  return (
    <div className="min-h-screen bg-[#5D1555]">
      {/* Hero Section */}
       <section className="relative overflow-hidden pt-8"> {/* Added pt-8 to prevent navbar overlap */}
        <div className="mx-auto max-w-full px-6 md:px-10 py-12 md:py-16 lg:py-0 lg:min-h-[500px] flex items-center">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center w-full">
            {/* Left Content */}
            <div className="flex flex-col gap-12 md:gap-10">
              {/* Heading and Description */}
              <div className="flex flex-col gap-3 md:gap-4">
                <h1 className="font-['Poppins'] text-3xl sm:text-4xl lg:text-[40px] font-semibold leading-[120%] text-[#FFF2DD]">
                  The <span className="font-semibold text-[#F1566A]">Smart Way</span> to Create, Manage, and Deliver Exams
                </h1>
                
                <p className="font-['Poppins'] text-base sm:text-lg text-white leading-[27px]">
                Quick to set up and effortless to use, Astar gives you all the tools and features you need to create secure exams for your students just the way you want.
                </p>
              </div>

              {/* Buttons and Social Proof */}
              <div className="flex flex-col gap-6">
                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row items-start gap-3">
                  <Link
                    href="/signup?type=school"
                    className="flex h-[51px] items-center justify-center rounded-[20px] bg-[#FFF2DD] px-6 font-['PT_Serif_Caption'] text-xl font-normal text-[#5D1555] transition-colors hover:bg-white"
                  >
                    Start with School
                  </Link>
                  <Link
                    href="/signup?type=individual"
                    className="flex h-[50px] items-center justify-center rounded-[20px] border border-[#FFF2DD] px-6 font-['PT_Sans_Caption'] text-xl font-normal text-[#FFF2DD] transition-colors hover:bg-white/10"
                  >
                    Start as Individual
                  </Link>
                </div>

                {/* Social Proof */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                  {/* User Avatars */}
                  <div className="flex items-center gap-4">
                    <div className="flex items-center -space-x-4"> 
                      <div className="h-10 w-10 rounded-full bg-gradient-to-br from-pink-400 to-purple-500 border-2 border-[#5D1555]" />
                      <div className="h-10 w-10 rounded-full bg-gradient-to-br from-blue-400 to-cyan-500 border-2 border-[#5D1555]" />
                      <div className="h-10 w-10 rounded-full bg-gradient-to-br from-green-400 to-emerald-500 border-2 border-[#5D1555]" />
                      <div className="h-10 w-10 rounded-full bg-gradient-to-br from-orange-400 to-red-500 border-2 border-[#5D1555]" />
                      <div className="h-10 w-10 rounded-full bg-gradient-to-br from-yellow-400 to-amber-500 border-2 border-[#5D1555]" />
                      <div className="h-10 w-10 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 border-2 border-[#5D1555]" />
                    </div>

                    {/* Trust Badge and Rating */}
                    <div className="flex flex-col gap-1">
                      <p className="font-['Poppins'] text-base font-semibold leading-6 text-[#FFF2DD]">
                        Trusted by 100K+
                      </p>
                      <div className="flex items-center gap-2"> {/* Added gap between stars and text */}
                        {/* Star Rating - Professional spacing */}
                        <div className="flex items-center gap-1"> {/* Added gap-1 for professional star spacing */}
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="h-5 w-5 fill-[#FFD500] text-[#FFD500]" />
                          ))}
                        </div>
                        <p className="font-['Poppins'] text-sm font-semibold leading-6 text-[#FFF2DD]">
                          4.5/5 (5570 reviews)
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Image */}
            <div className="relative hidden lg:block">
              <div className="relative h-[450px] w-full"> {/* Slightly reduced height */}
                <Image
                  src="/chatgpt.png"
                  alt="Astar exam monitoring and management interface illustration"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-12 sm:py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 md:mb-4">The Features We Offer</h2>
            <p className="text-gray-600 max-w-3xl mx-auto text-sm sm:text-base">
              Discover powerful tools designed to make online exams smarter, easier, and more reliable for both students
              and teachers.
            </p>
          </div>

          {/* Icons section with background */}
          <div className="relative">
            <div
              className="absolute inset-0 bg-cover bg-center bg-no-repeat"
              style={{ backgroundImage: "url(/featureack.png)" }}
            ></div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 relative z-10">
              {features.map((feature, index) => (
                <div key={index} className="text-center">
                  <div className="bg-pink-100 w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto mb-4 md:mb-6 relative">
                    <div className="absolute top-1 right-1 sm:top-2 sm:right-2 text-yellow-400">
                      <svg className="w-3 h-3 sm:w-4 sm:h-4" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2L15 9L22 10L16.5 15L18 22L12 18L6 22L7.5 15L2 10L9 9L12 2Z" />
                      </svg>
                    </div>
                    <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-lg sm:rounded-xl flex items-center justify-center">
                      {feature.icon}
                    </div>
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-2 md:mb-3">{feature.title}</h3>
                  <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-[#FFF5E9] relative">
        {/* Added background image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-50"
          style={{ backgroundImage: "url(/stats-background.png)" }}
        ></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 md:mb-4">
              Trusted By <span className="text-pink-500">Thousands</span> Of Students And Schools Worldwide
            </h2>
          </div>

          <div className="flex flex-col lg:flex-row items-center justify-center lg:justify-between">
            {/* Decorative circular element - hidden on mobile, shown on lg and up */}
            <div className="hidden lg:flex items-center justify-center mr-8 lg:mr-16 mb-8 lg:mb-0">
              <div className="relative">
                {/* Outer circles */}
                <div className="w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 rounded-full border-6 sm:border-8 border-pink-200 opacity-30"></div>
                <div className="absolute inset-3 sm:inset-4 w-26 h-26 sm:w-32 sm:h-32 md:w-40 md:h-40 rounded-full border-4 sm:border-6 border-pink-300 opacity-50"></div>
                <div className="absolute inset-6 sm:inset-8 w-20 h-20 sm:w-24 sm:h-24 md:w-32 md:h-32 rounded-full border-3 sm:border-4 border-pink-400 opacity-70"></div>

                {/* Inner circle with checkmark */}
                <div className="absolute inset-10 sm:inset-12 md:inset-16 w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-pink-500 rounded-full flex items-center justify-center">
                  <img 
                    src="/icons/.png" 
                    alt="Feature icon"
                    className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10"
                  />
                </div>

                {/* Decorative lines */}
                <div className="absolute -left-4 sm:-left-6 md:-left-8 top-1/2 transform -translate-y-1/2">
                  <div className="w-4 h-1 sm:w-5 sm:h-1 md:w-6 md:h-1 bg-pink-400 rounded-full mb-1 sm:mb-2"></div>
                  <div className="w-3 h-1 sm:w-3 sm:h-1 md:w-4 md:h-1 bg-pink-400 rounded-full mb-1 sm:mb-2"></div>
                  <div className="w-2 h-1 sm:w-2 sm:h-1 md:w-2 md:h-1 bg-pink-400 rounded-full"></div>
                </div>
              </div>
            </div>

            {/* Updated stats grid with responsive layout */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-8 md:gap-12 lg:gap-16 w-full lg:w-auto">
              {[
                { number: "50,000+", label: "Students" },
                { number: "500+", label: "Schools" },
                { number: "100,000+", label: "Exams Conducted" },
              ].map((stat, index) => (
                <div key={index} className="flex flex-col sm:flex-row items-center">
                  <div className="text-center px-4 sm:px-6 md:px-8">
                    <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-1 sm:mb-2 font-serif">{stat.number}</div>
                    <div className="text-gray-700 text-sm sm:text-base md:text-lg">{stat.label}</div>
                  </div>
                  {/* Pink vertical divider line for horizontal layout, hidden on mobile */}
                  {index < 2 && (
                    <div className="hidden sm:block w-px h-12 sm:h-16 md:h-20 bg-pink-400 mx-4 sm:mx-6 md:mx-8"></div>
                  )}
                  {/* Pink horizontal divider line for mobile layout */}
                  {index < 2 && (
                    <div className="sm:hidden w-16 h-px bg-pink-400 my-4"></div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>






<PricingGrid />





      {/* Success Stories */}
      <section className="py-12 sm:py-16 md:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 md:mb-6">Success Stories</h2>
            <p className="text-gray-600 max-w-3xl mx-auto text-sm sm:text-base md:text-lg">
              From classrooms to institutions, discover the impact Astra has on learning and assessment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {successStories.map((story, index) => (
              <div
                key={index}
                className={`p-6 md:p-8 rounded-xl md:rounded-2xl border transition-all duration-300 ${
                  index === 1 ? "bg-[#FFF2DD] border-white" : "bg-white border-gray-200"
                }`}
              >
                <div className="text-[#F1566A] font-semibold text-xs sm:text-sm uppercase tracking-wide mb-3 md:mb-4">
                  {story.type}
                </div>

                <div className="flex text-yellow-400 mb-3 md:mb-4">
                  {[...Array(story.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 fill-current" />
                  ))}
                </div>

                <p className="text-gray-700 mb-4 md:mb-6 leading-relaxed text-sm sm:text-base">&ldquo;{story.content}&rdquo;</p>

                <div className="border-t pt-3 md:pt-4">
                  <p className="font-bold text-[#5D1555] text-sm sm:text-base">— {story.author}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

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

export default AstraLandingPage