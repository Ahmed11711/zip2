"use client"

import { useEffect } from "react"
import { CheckCircle, Users, Star, ChevronRight, Play } from 'lucide-react'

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
      icon: <img src="/icon1.png" alt="icon" className="w-20 h-20" />,
      title: "Objective Questions",
      description: "Easily create and manage clear, structured, and auto-gradable questions.",
      color: "bg-purple-600",
    },
    {
      icon: <img src="/icon2.png" alt="icon" className="w-20 h-20" />,
      title: "Previous Exams",
      description: "Access and review past exams to help students prepare more effectively.",
      color: "bg-purple-600",
    },
    {
      icon: <img src="/icon3.png" alt="icon" className="w-20 h-20" />,
      title: "Progress Tracking",
      description: "Track every student's progress with detailed insights and performance analytics.",
      color: "bg-purple-600",
    },
    {
      icon: <img src="/icon1.png" alt="icon" className="w-20 h-20" />,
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

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center bg-[#5D1555] overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-[#FFF2DD]">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                The Smart Way to Create, Manage, and Deliver Exams
              </h1>

              <p className="text-lg md:text-xl text-[#FFF2DD] mb-8 leading-relaxed">
                Quick to set up and effortless to use. Astra gives you all the tools and features you need to create
                secure exams for your students just the way you want.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <button className="bg-[#FFF2DD] text-[#5D1555] px-8 py-4 rounded-2xl font-semibold text-lg hover:shadow-lg transition-all duration-300 flex items-center justify-center">
                  Start with School
                  <ChevronRight className="ml-2 w-5 h-5" />
                </button>

                <button className="border border-[#FFF2DD] text-[#FFF2DD] px-8 py-4 rounded-2xl font-semibold text-lg hover:bg-white/10 transition-all duration-300 flex items-center justify-center">
                  Start as Individual
                  <Play className="ml-2 w-5 h-5" />
                </button>
              </div>

              <div className="flex items-center space-x-6">
                <div className="flex items-center">
                  <div className="flex -space-x-2">
                    <div className="w-8 h-8 bg-gradient-to-r from-pink-400 to-purple-500 rounded-full border-2 border-white"></div>
                    <div className="w-8 h-8 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-full border-2 border-white"></div>
                    <div className="w-8 h-8 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full border-2 border-white"></div>
                    <div className="w-8 h-8 bg-gradient-to-r from-orange-400 to-red-500 rounded-full border-2 border-white"></div>
                  </div>
                  <span className="ml-3 text-[#FFF2DD]">Trusted by 100K+</span>
                </div>
                <div className="flex items-center">
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="ml-2 text-[#FFF2DD]">4.9/5 (5670 reviews)</span>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20 shadow-2xl">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                    <span className="text-white font-bold text-xl">A</span>
                  </div>
                  <div>
                    <p className="text-purple-200 text-sm">Monitoring</p>
                    <p className="text-white text-2xl font-bold">Real-time Insights</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 text-center border border-white/10">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-lg mx-auto mb-3 flex items-center justify-center">
                      <Users className="w-6 h-6 text-white" />
                    </div>
                    <p className="text-white text-2xl font-bold">17</p>
                    <p className="text-purple-200 text-sm">Active Students</p>
                  </div>

                  <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 text-center border border-white/10">
                    <p className="text-white text-3xl font-bold">4.2m</p>
                    <p className="text-purple-200 text-sm">Responses</p>
                  </div>
                </div>

                <div className="mt-4 bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-purple-200 text-sm">Completion Rate</span>
                    <span className="text-white font-bold">94%</span>
                  </div>

                  <div className="w-full bg-white/20 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-green-400 to-emerald-500 h-2 rounded-full"
                      style={{ width: "94%" }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">The Features We Offer</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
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
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
              {features.map((feature, index) => (
                <div key={index} className="text-center">
                  <div className="bg-pink-100 w-24 h-24 rounded-2xl flex items-center justify-center mx-auto mb-6 relative">
                    <div className="absolute top-2 right-2 text-yellow-400">
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2L15 9L22 10L16.5 15L18 22L12 18L6 22L7.5 15L2 10L9 9L12 2Z" />
                      </svg>
                    </div>
                    <div className="w-16 h-16 rounded-xl flex items-center justify-center">{feature.icon}</div>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3">{feature.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-[#FFF5E9] relative">
        {/* Added background image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-50"
          style={{ backgroundImage: "url(/stats-background.png)" }}
        ></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Trusted By <span className="text-pink-500">Thousands</span> Of Students And Schools Worldwide
            </h2>
          </div>

          <div className="flex items-center justify-center">
            {/* Decorative circular element */}
            <div className="hidden lg:flex items-center justify-center mr-16">
              <div className="relative">
                {/* Outer circles */}
                <div className="w-48 h-48 rounded-full border-8 border-pink-200 opacity-30"></div>
                <div className="absolute inset-4 w-40 h-40 rounded-full border-6 border-pink-300 opacity-50"></div>
                <div className="absolute inset-8 w-32 h-32 rounded-full border-4 border-pink-400 opacity-70"></div>

                {/* Inner circle with checkmark */}
                <div className="absolute inset-16 w-16 h-16 bg-pink-500 rounded-full flex items-center justify-center">
  <img 
    src="/icons/.png" 
    alt="Feature icon"
    className="w-10 h-10"
  />
</div>

                {/* Decorative lines */}
                <div className="absolute -left-8 top-1/2 transform -translate-y-1/2">
                  <div className="w-6 h-1 bg-pink-400 rounded-full mb-2"></div>
                  <div className="w-4 h-1 bg-pink-400 rounded-full mb-2"></div>
                  <div className="w-2 h-1 bg-pink-400 rounded-full"></div>
                </div>
              </div>
            </div>

            {/* Updated stats grid with pink vertical dividers */}
            <div className="flex items-center justify-center gap-16">
              {[
                { number: "50,000+", label: "Students" },
                { number: "500+", label: "Schools" },
                { number: "100,000+", label: "Exams Conducted" },
              ].map((stat, index) => (
                <div key={index} className="flex items-center">
                  <div className="text-center px-8">
                    <div className="text-4xl md:text-5xl font-bold text-gray-900 mb-2 font-serif">{stat.number}</div>
                    <div className="text-gray-700 text-lg">{stat.label}</div>
                  </div>
                  {/* Pink vertical divider line except for last item */}
                  {index < 2 && (
                    <div className="w-px h-20 bg-pink-400"></div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Choose the Right Plan for You</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Flexible packages designed for students, teachers, and schools. Start with any plan and upgrade as you
              grow.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`relative bg-white rounded-3xl border-2 p-8 transition-all duration-300 ${
                  plan.highlight ? "border-[#5D1555] bg-[#5D1555] text-white shadow-2xl" : "border-gray-200 shadow-lg"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-[#F1566A] text-white px-6 py-2 rounded-full text-sm font-bold border-2 border-white">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="text-center mb-8">
                  <h3 className={`text-2xl font-bold mb-2 ${plan.highlight ? "text-[#EDEDED]" : "text-gray-900"}`}>
                    {plan.name} Plan
                  </h3>
                  <div className={`text-4xl font-bold ${plan.highlight ? "text-white" : "text-gray-900"}`}>
                    {plan.price}
                  </div>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start">
                      <CheckCircle
                        className={`w-5 h-5 mr-3 mt-0.5 flex-shrink-0 ${
                          plan.highlight ? "text-[#FFF2DD]" : "text-[#5D1555]"
                        }`}
                      />
                      <span className={plan.highlight ? "text-[#FFF2DD]" : "text-[#5D1555]"}>{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  className={`w-full py-4 px-6 rounded-2xl font-bold text-lg transition-all duration-300 ${
                    plan.highlight
                      ? "bg-[#F1566A] text-[#FFF2DD] hover:shadow-lg"
                      : "bg-[#F1566A] text-white hover:bg-[#e0455a]"
                  }`}
                >
                  Choose Package
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Success Stories</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              From classrooms to institutions, discover the impact Astra has on learning and assessment.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {successStories.map((story, index) => (
              <div
                key={index}
                className={`p-8 rounded-2xl border transition-all duration-300 ${
                  index === 1 ? "bg-[#FFF2DD] border-white" : "bg-white border-gray-200"
                }`}
              >
                <div className="text-[#F1566A] font-semibold text-sm uppercase tracking-wide mb-4">{story.type}</div>

                <div className="flex text-yellow-400 mb-4">
                  {[...Array(story.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current" />
                  ))}
                </div>

                <p className="text-gray-700 mb-6 leading-relaxed">&ldquo;{story.content}&rdquo;</p>

                <div className="border-t pt-4">
                  <p className="font-bold text-[#5D1555]">— {story.author}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#5D1555] relative overflow-hidden rounded-t-3xl">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-[#FFF2DD] mb-6 max-w-4xl mx-auto">
            Create Your First Online Test, Quiz, or Exam
          </h2>

          <p className="text-xl text-[#FFF2DD] mb-10 max-w-3xl mx-auto">
            Start your teaching journey online with confidence. Our platform gives you all the tools to create engaging
            quizzes and secure exams. Share effortlessly and track every detail. It&apos;s real-time.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button className="bg-[#FFF2DD] text-[#5D1555] px-10 py-4 rounded-xl font-bold text-lg hover:shadow-lg transition-all duration-300">
              Sign Up Now
            </button>

            <button className="bg-white/10 backdrop-blur-md border border-white/20 text-[#FFF2DD] px-10 py-4 rounded-xl font-bold text-lg hover:bg-white/20 transition-all duration-300">
              Watch Demo
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default AstraLandingPage
