"use client";

import React, { useEffect } from 'react';
import { CheckCircle, Users, BookOpen, Star, ChevronRight, Play, Award, Target, BarChart3, FileText, Zap } from 'lucide-react';

const AstraLandingPage = () => {
  // const [isMenuOpen, setIsMenuOpen] = useState(false); // unused

  useEffect(() => {
    // Scroll handling removed as it was unused
  }, []);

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
      color: "from-blue-500 to-blue-600"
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
      color: "from-green-500 to-green-600"
    },
    {
      name: "Premium",
      price: "4000 EGP",
      highlight: true,
      popular: true,
      features: [
        "Unlimited exams",
        "Up to 1000 students",
        "Auto-marking",
        "Previous exams access",
        "Priority support",
      ],
      color: "from-purple-500 to-purple-600"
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
      color: "from-orange-500 to-orange-600"
    },
  ];

  const features = [
    {
      icon: <Target className="w-8 h-8" />,
      title: "Objective Questions",
      description: "Easily create and manage clear, structured, and auto-gradable questions.",
      color: "bg-blue-500"
    },
    {
      icon: <FileText className="w-8 h-8" />,
      title: "Previous Exams",
      description: "Access and review past exams to help students prepare more effectively.",
      color: "bg-green-500"
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: "Progress Tracking",
      description: "Track every student's progress with detailed insights and performance analytics.",
      color: "bg-purple-500"
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Smart Grading",
      description: "Automatically grade objective questions to save time and ensure accurate workload.",
      color: "bg-orange-500"
    }
  ];

  const successStories = [
    {
      type: "Student Success Story",
      content: "I used Astra to practice with past exams before my finals. The instant feedback and progress tracking helped me identify my weaknesses and strengthen them. I felt more confident and scored higher than ever before!",
      author: "Salma, Grade 11 Student",
      rating: 5
    },
    {
      type: "Teacher Success Story",
      content: "As a teacher, Astra has transformed the way I manage exams - can easily create objective and essay questions, track each student's progress, and provide targeted feedback. It has reduced my workload and made assessment more meaningful.",
      author: "Ms. Huda, English Teacher",
      rating: 5
    },
    {
      type: "School Success Story",
      content: "Since adopting Astra, our school has been able to run exams for over 500 students simultaneously without any technical issues. The platform has helped streamline our teaching processes, and students now receive instant feedback that helps them improve.",
      author: "Alhor International School",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      


      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center bg-gradient-to-br from-purple-900 via-purple-800 to-pink-800 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-900/90 to-pink-900/90"></div>
        
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full mix-blend-overlay filter blur-xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-pink-300 rounded-full mix-blend-overlay filter blur-xl animate-pulse delay-1000"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
                The <span className="bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">Smart Way</span> to Create, Manage, and Deliver Exams
              </h1>
              
              <p className="text-xl md:text-2xl text-purple-100 mb-8 leading-relaxed">
                Quick to set up and effortless to use. Astra gives you all the tools and features you need to create secure exams for your students just the way you want.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <button className="group bg-gradient-to-r from-pink-500 to-purple-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center justify-center">
                  Start with School
                  <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                
                <button className="group bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white/20 transition-all duration-300 flex items-center justify-center">
                  Start as Individual
                  <Play className="ml-2 w-5 h-5 group-hover:scale-110 transition-transform" />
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
                  <span className="ml-3 text-purple-200">Trusted by 100K+</span>
                </div>
                <div className="flex items-center">
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                  </div>
                  <span className="ml-2 text-purple-200">4.9/5 (5670 reviews)</span>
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
                    <div className="bg-gradient-to-r from-green-400 to-emerald-500 h-2 rounded-full" style={{width: '94%'}}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              The Features We Offer
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover powerful tools designed to make online exams smarter, easier, and more reliable for both students and teachers.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100">
                <div className={`${feature.color} w-16 h-16 rounded-xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-pink-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">
              Trusted By <span className="text-pink-300">Thousands</span> Of Students And Schools Worldwide
            </h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 text-center">
            {[
              { number: "50,000+", label: "Students", icon: <Users className="w-8 h-8" /> },
              { number: "500+", label: "Schools", icon: <BookOpen className="w-8 h-8" /> },
              { number: "100,000+", label: "Exams Conducted", icon: <Award className="w-8 h-8" /> }
            ].map((stat, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/20">
                <div className="text-white mb-4 flex justify-center">
                  {stat.icon}
                </div>
                <div className="text-4xl font-bold text-white mb-2">{stat.number}</div>
                <div className="text-purple-200 text-lg">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Choose the Right Plan for You
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Flexible packages designed for students, teachers, and schools. Start with any plan and upgrade as you grow.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {plans.map((plan, index) => (
              <div key={index} className={`relative bg-white rounded-2xl border-2 p-8 transition-all duration-300 hover:scale-105 ${
                plan.highlight 
                  ? 'border-purple-500 shadow-2xl ring-4 ring-purple-500/20' 
                  : 'border-gray-200 shadow-lg hover:shadow-xl'
              }`}>
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-2 rounded-full text-sm font-bold">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name} Plan</h3>
                  <div className="text-4xl font-bold text-transparent bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text">
                    {plan.price}
                  </div>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button className={`w-full py-4 px-6 rounded-xl font-bold text-lg transition-all duration-300 ${
                  plan.highlight
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:shadow-lg hover:scale-105'
                    : 'bg-gray-900 text-white hover:bg-gray-800'
                }`}>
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
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Success Stories
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From classrooms to institutions, discover the impact Astra has on learning and assessment.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {successStories.map((story, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="text-purple-600 font-semibold text-sm uppercase tracking-wide mb-4">
                  {story.type}
                </div>
                
                <div className="flex text-yellow-400 mb-4">
                  {[...Array(story.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current" />
                  ))}
                </div>

                <p className="text-gray-700 mb-6 leading-relaxed">&ldquo;{story.content}&rdquo;</p>
                
                <div className="border-t pt-4">
                  <p className="font-bold text-gray-900">— {story.author}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-purple-900 via-purple-800 to-pink-800 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-900/90 to-pink-900/90"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Create <span className="text-pink-300">Your First</span> Online Test, Quiz, or Exam
          </h2>
          
          <p className="text-xl text-purple-100 mb-10 max-w-3xl mx-auto">
            Start your teaching journey online with confidence. Our platform gives you all the tools to create engaging quizzes and secure exams. Share effortlessly and track every detail. It&apos;s real-time.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-10 py-4 rounded-xl font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300">
              Sign Up Now
            </button>
            
            <button className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-white/20 transition-all duration-300">
              Watch Demo
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-6">
                <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl flex items-center justify-center">
                  <span className="text-white font-bold text-xl">A</span>
                </div>
                <span className="text-2xl font-bold">ASTRA</span>
              </div>
              <p className="text-gray-400 mb-6">
                The smart way to create, manage, and deliver exams online. Trusted by thousands of educators worldwide.
              </p>
              <div className="flex space-x-4">
                <div className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-purple-600 transition-colors cursor-pointer">
                  <span className="text-sm font-bold">f</span>
                </div>
                <div className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-purple-600 transition-colors cursor-pointer">
                  <span className="text-sm font-bold">T</span>
                </div>
                <div className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-purple-600 transition-colors cursor-pointer">
                  <span className="text-sm font-bold">in</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-6">About Us</h3>
              <ul className="space-y-3 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">About us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Success Stories</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Our team</a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-6">Packages</h3>
              <ul className="space-y-3 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Starter</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Standard</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Premium</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Customized</a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-6">Contact Us</h3>
              <div className="space-y-3 text-gray-400">
                <p>📞 01068616523</p>
                <p>✉️ mahmoud_ali@astra.click</p>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Astra. All rights reserved. | Privacy Policy | Terms of Service</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default AstraLandingPage;