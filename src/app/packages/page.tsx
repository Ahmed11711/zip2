// ===================================
// FILE: app/packages/page.tsx
// Complete Single File Solution
// ===================================

"use client"

import { useState } from 'react'
import { CheckCircle } from "lucide-react"
import Image from "next/image"
import type { Metadata } from "next"
import Link from 'next/link'

// SEO Metadata - Note: In Next.js 13+, metadata must be exported from server components
// Since this is a client component, we'll handle metadata differently
// For proper metadata export, you might want to keep this in a separate layout or page config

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

const comparisonData = [
  {
    category: "A/B: astest management",
    features: [
      { name: "Test storage limit", starter: true, standard: true, premium: true, customized: true },
      { name: "Test question limit", starter: true, standard: true, premium: true, customized: true },
      { name: "Fixed or customizable question sets", starter: false, standard: true, premium: true, customized: true },
    ],
  },
  {
    category: "Time restrictions",
    features: [
      {
        name: "Time limit per question and entire test",
        starter: true,
        standard: true,
        premium: true,
        customized: true,
      },
      { name: "Test activation time restrictions", starter: false, standard: false, premium: true, customized: true },
      {
        name: "Automatic test activation at a specific time",
        starter: false,
        standard: true,
        premium: true,
        customized: true,
      },
    ],
  },
  {
    category: "Results reliability & proctoring",
    features: [
      {
        name: "Synchronized access for all respondents",
        starter: true,
        standard: true,
        premium: true,
        customized: true,
      },
      { name: "Limited number of attempts", starter: false, standard: true, premium: true, customized: true },
      {
        name: "Unique set of questions for each respondent",
        starter: false,
        standard: true,
        premium: true,
        customized: true,
      },
      {
        name: "Live data feed and progress monitoring",
        starter: false,
        standard: true,
        premium: true,
        customized: true,
        highlight: true,
      },
    ],
  },
  {
    category: "Feedback and grading",
    features: [
      { name: "Automated feedback", starter: true, standard: true, premium: true, customized: true },
      { name: "Grade ranges", starter: false, standard: false, premium: true, customized: true },
      { name: "Email notifications", starter: false, standard: true, premium: true, customized: true },
    ],
  },
  {
    category: "Results",
    features: [
      { name: "Test results table", starter: true, standard: true, premium: true, customized: true },
      { name: "Detailed review of respondents' tests", starter: true, standard: true, premium: true, customized: true },
      { name: "Answers review", starter: true, standard: true, premium: true, customized: true },
      { name: "Total score", starter: true, standard: true, premium: true, customized: true },
      {
        name: "Cross-tests results base",
        starter: true,
        standard: true,
        premium: true,
        customized: true,
        highlight: true,
      },
      { name: "Time per question", starter: false, standard: false, premium: true, customized: true },
      {
        name: "Collected results monthly limit",
        starter: "30",
        standard: "300",
        premium: "3000",
        customized: "Unlimited",
        highlight: true,
      },
    ],
  },
]

export default function PackagesPage() {
  const [comparisonState, setComparisonState] = useState(comparisonData)

  const toggleFeature = (sectionIndex: number, featureIndex: number, plan: 'starter' | 'standard' | 'premium' | 'customized') => {
    setComparisonState(prev => {
      const newState = [...prev]
      const feature = newState[sectionIndex].features[featureIndex]
      
      if (typeof feature[plan] === 'boolean') {
        feature[plan] = !feature[plan]
      }
      
      return newState
    })
  }

  // JSON-LD Structured Data for SEO
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "Astar Online Exam Platform",
    description: "Online exam and quiz management platform for students and teachers",
    brand: {
      "@type": "Brand",
      name: "Astar"
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.8",
      reviewCount: "245"
    },
    offers: plans.map((plan) => ({
      "@type": "Offer",
      name: `${plan.name} Plan`,
      price: plan.price.replace(' EGP', ''),
      priceCurrency: "EGP",
      description: plan.features.join(", "),
      availability: "https://schema.org/InStock",
      url: "https://astar.com/packages",
      priceValidUntil: "2025-12-31"
    })),
  }

  return (
    <>
      <script 
        type="application/ld+json" 
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} 
      />

      <main className="min-h-screen bg-[#FFF2DD]">
        {/* Hero Section */}
        <section className="bg-white py-12 px-6">
          <div className="mx-auto max-w-7xl text-center">
            <h1 className="font-serif text-4xl font-bold text-[#5D1555] md:text-5xl">
              Simple Pricing, Powerful Features
            </h1>
            <p className="mt-4 text-lg text-gray-700">
              Choose the plan that fits your study needs. No hidden fees, cancel anytime
            </p>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="py-12 sm:py-16 md:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 md:mb-16">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 md:mb-6">
                Choose the Right Plan for You
              </h2>
              <p className="text-gray-600 max-w-3xl mx-auto text-sm sm:text-base md:text-lg">
                Flexible packages designed for students, teachers, and schools. Start with any plan and upgrade as you
                grow.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
              {plans.map((plan, index) => (
                <article
                  key={index}
                  className={`relative rounded-2xl md:rounded-3xl border-2 shadow-lg p-6 md:p-8 transition-all duration-300 hover:scale-105 hover:shadow-xl group ${
                    plan.name === 'Premium' ? 'bg-[#5D1555] border-[#5D1555] text-white' : 'bg-white border-gray-200 hover:border-[#5D1555] hover:bg-gray-50'
                  }`}
                  itemScope
                  itemType="https://schema.org/Offer"
                >
                  {plan.popular && (
                    <div className="absolute -top-3 left-2 transform z-20">
                      <span className="bg-[#F1566A] text-white px-4 py-2 rounded-full text-sm font-bold border-2 border-white whitespace-nowrap">
                        Most Popular
                      </span>
                    </div>
                  )}

                  <div className="text-center mb-6 md:mb-8 pt-4">
                    <h3 className={`text-xl sm:text-2xl font-bold mb-2 ${plan.name === 'Premium' ? 'text-white' : 'text-gray-900 group-hover:text-[#5D1555]'}`} itemProp="name">
                      {plan.name} Plan
                    </h3>
                    <div className={`text-2xl sm:text-3xl md:text-4xl font-bold ${plan.name === 'Premium' ? 'text-white' : 'text-gray-900 group-hover:text-[#5D1555]'}`} itemProp="price">
                      {plan.price}
                    </div>
                    <meta itemProp="priceCurrency" content="EGP" />
                  </div>

                  <ul className="space-y-3 md:space-y-4 mb-6 md:mb-8">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start">
                        <CheckCircle className={`w-4 h-4 sm:w-5 sm:h-5 mr-2 sm:mr-3 mt-0.5 flex-shrink-0 ${plan.name === 'Premium' ? 'text-white' : 'text-[#5D1555] group-hover:text-[#6a1a62]'}`} aria-hidden="true" />
                        <span className={`${plan.name === 'Premium' ? 'text-white' : 'text-[#5D1555] group-hover:text-[#6a1a62]'} text-xs sm:text-sm`}>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <button 
                    className={`w-full py-3 px-4 sm:py-4 sm:px-6 rounded-xl md:rounded-2xl font-bold text-sm sm:text-base md:text-lg transition-all duration-300 hover:scale-105 hover:shadow-lg ${
                      plan.name === 'Premium' ? 'bg-white text-[#5D1555] hover:bg-gray-100' : 'bg-[#F1566A] text-white hover:bg-[#e0455a]'
                    }`}
                    aria-label={`Choose ${plan.name} plan for ${plan.price}`}
                  >
                    Choose Package
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Feature Comparison Table */}
        <section className="px-6 py-16 bg-white" aria-labelledby="comparison-heading">
          <div className="mx-auto max-w-7xl">
            <h2 id="comparison-heading" className="text-3xl sm:text-4xl font-bold text-[#5D1555] text-center mb-12">
              Astest Management
            </h2>
            
            {/* Table Header */}
            <div className="mb-12 overflow-x-auto">
              <div className="grid grid-cols-5 gap-8 px-8 min-w-[800px]">
                <div className="col-span-1"></div>
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-[#5D1555]">Starter</h3>
                </div>
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-[#5D1555]">Standard</h3>
                </div>
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-[#5D1555]">Premium</h3>
                </div>
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-[#5D1555]">Customized</h3>
                </div>
              </div>
            </div>

            {comparisonState.map((section, sectionIdx) => (
              <div key={sectionIdx} className="mb-16">
                <h3 className="mb-8 text-3xl font-bold text-[#5D1555] text-center bg-[#FFE0E4] py-4 rounded-2xl">
                  {section.category}
                </h3>
                
                <div className="space-y-6 overflow-x-auto">
                  {section.features.map((feature, featureIdx) => (
                    <div
                      key={featureIdx}
                      className={`grid grid-cols-5 gap-8 items-center p-6 rounded-3xl min-w-[800px] ${
                        feature.highlight ? "bg-[#FFE0E4]" : "bg-gray-50"
                      }`}
                    >
                      {/* Feature Name */}
                      <div className="col-span-1 pl-4">
                        <span className="text-lg font-normal text-[#5D1555]">
                          {feature.name}
                        </span>
                      </div>

                      {/* Interactive Columns */}
                      {(['starter', 'standard', 'premium', 'customized'] as const).map((plan) => (
                        <div key={plan} className="flex justify-center">
                          {typeof feature[plan] === "boolean" ? (
                            <button
                              className={`group w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200 border-2 ${
                                feature[plan]
                                  ? "bg-[#FFF2F4] border-[#F1566A] hover:bg-[#F1566A]"
                                  : "bg-[#F1566A] border-[#F1566A] hover:opacity-90"
                              }`}
                              onClick={() => toggleFeature(sectionIdx, featureIdx, plan)}
                              aria-label={`${feature.name} is ${feature[plan] ? 'included' : 'not included'} in ${plan} plan. Click to toggle.`}
                            >
                              {feature[plan] ? (
                                <svg className="w-6 h-6 text-[#5D1555] group-hover:text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                  <polyline points="20 6 9 17 4 12" />
                                </svg>
                              ) : (
                                <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                  <line x1="18" y1="6" x2="6" y2="18" />
                                  <line x1="6" y1="6" x2="18" y2="18" />
                                </svg>
                              )}
                            </button>
                          ) : (
                            <span className="text-lg font-semibold text-[#5D1555] px-4 py-2 bg-white rounded-lg">
                              {feature[plan]}
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            ))}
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
      </main>
    </>
  )
}

// Note: For proper Next.js 13+ metadata export, you would typically create:
// FILE: app/packages/layout.tsx or app/packages/page.tsx (server component)
// and export the metadata from there. Since this is a client component,
// you might want to handle metadata in a parent layout or use next/head