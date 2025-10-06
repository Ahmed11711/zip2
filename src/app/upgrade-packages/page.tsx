"use client"

import React, { useState } from 'react'
import { CheckCircle } from "lucide-react"
import { TopNavigation, SideNavigation } from "@/components/layout/StudentNavigation"
import { Footer } from "@/components/layout/Footer"

const plans = [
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
    category: "Test management", bold: true,
    features: [
      { name: "Test storage limit", standard: true, premium: true, customized: true },
      { name: "Test question limit", standard: true, premium: true, customized: true },
      { name: "Fixed or customizable question sets", standard: false, premium: true, customized: true },
    ],
  },
  {
    category: "Time restrictions",bold: true,
    features: [
      {
        name: "Time limit per question and entire test",
        standard: true,
        premium: true,
        customized: true,
      },
      { name: "Test activation time restrictions", standard: false, premium: true, customized: true },
      {
        name: "Automatic test activation at a specific time",
        standard: false,
        premium: true,
        customized: true,
      },
    ],
  },
  {
    category: "Results reliability & proctoring",bold: true,
    features: [
      {
        name: "Synchronized access for all respondents",
        standard: true,
        premium: true,
        customized: true,
      },
      { name: "Limited number of attempts", standard: false, premium: true, customized: true },
      {
        name: "Unique set of questions for each respondent",
        standard: false,
        premium: true,
        customized: true,
      },
      {
        name: "Live data feed and progress monitoring",
        standard: false,
        premium: true,
        customized: true,
        highlight: true,
      },
    ],
  },
  {
    category: "Feedback and grading",bold: true,
    features: [
      { name: "Automated feedback", standard: true, premium: true, customized: true },
      { name: "Grade ranges", standard: false, premium: true, customized: true },
      { name: "Email notifications", standard: false, premium: true, customized: true },
    ],
  },
  {
    category: "Results",bold: true,
    features: [
      { name: "Test results table", standard: true, premium: true, customized: true },
      { name: "Detailed review of respondents' tests", standard: true, premium: true, customized: true },
      { name: "Answers review", standard: true, premium: true, customized: true },
      { name: "Total score", standard: true, premium: true, customized: true },
      {
        name: "Cross-tests results base",
        standard: true,
        premium: true,
        customized: true,
        highlight: true,
      },
      { name: "Time per question", standard: false, premium: true, customized: true },
      {
        name: "Collected results monthly limit",
        standard: "300",
        premium: "3000",
        customized: "Unlimited",
        highlight: true,
      },
    ],
  },
]

export default function UpgradePackagesPage() {
  const [comparisonState, setComparisonState] = useState(comparisonData)

  const toggleFeature = (sectionIndex: number, featureIndex: number, plan: 'standard' | 'premium' | 'customized') => {
    setComparisonState(prev => {
      const newState = [...prev]
      const feature = newState[sectionIndex].features[featureIndex]
      
      if (typeof feature[plan] === 'boolean') {
        feature[plan] = !feature[plan]
      }
      
      return newState
    })
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F3F0]">
      <TopNavigation />

      <div className="flex flex-1">
        <SideNavigation />

        <main className="flex-1">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            {/* Header */}
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold text-[#2D2D2D] mb-4">
                Don't Limit Your Learning – Upgrade Your Package Now
              </h1>
              <p className="text-xl text-[#6B6B6B]">
                Choose the plan that fits your study goals and exam preparation
              </p>
            </div>

            {/* Pricing Section */}
            <section id="pricing" className="py-12 sm:py-16 md:py-20 bg-white rounded-3xl mb-12">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                  {plans.map((plan, index) => (
                    <article
                      key={index}
                      className={`relative rounded-2xl md:rounded-3xl border-2 shadow-lg p-6 md:p-8 transition-all duration-300 hover:scale-105 hover:shadow-xl group ${
                        plan.name === 'Premium' ? 'bg-[#6B2D5C] border-[#6B2D5C] text-white' : 'bg-white border-gray-200 hover:border-[#6B2D5C] hover:bg-gray-50'
                      }`}
                    >
                      {plan.popular && (
                        <div className="absolute -top-3 left-2 transform z-20">
                          <span className="bg-[#FF6B7A] text-white px-4 py-2 rounded-full text-sm font-bold border-2 border-white whitespace-nowrap">
                            Most Popular
                          </span>
                        </div>
                      )}              

                      <div className="text-center mb-6 md:mb-8 pt-4">
                        <h3 className={`text-xl sm:text-2xl font-bold mb-2 ${plan.name === 'Premium' ? 'text-white' : 'text-gray-900 group-hover:text-[#6B2D5C]'}`}>
                          {plan.name} Plan
                        </h3>
                        <div className={`text-2xl sm:text-3xl md:text-4xl font-bold ${plan.name === 'Premium' ? 'text-white' : 'text-gray-900 group-hover:text-[#6B2D5C]'}`}>
                          {plan.price}
                        </div>
                      </div>

                      <ul className="space-y-3 md:space-y-4 mb-6 md:mb-8">
                        {plan.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-start">
                            <CheckCircle className={`w-4 h-4 sm:w-5 sm:h-5 mr-2 sm:mr-3 mt-0.5 flex-shrink-0 ${plan.name === 'Premium' ? 'text-white' : 'text-[#6B2D5C] group-hover:text-[#6a1a62]'}`} aria-hidden="true" />
                            <span className={`${plan.name === 'Premium' ? 'text-white' : 'text-[#6B2D5C] group-hover:text-[#6a1a62]'} text-xs sm:text-sm`}>{feature}</span>
                          </li>
                        ))}
                      </ul>

                      <button 
                        className={`w-full py-3 px-4 sm:py-4 sm:px-6 rounded-xl md:rounded-2xl font-bold text-sm sm:text-base md:text-lg transition-all duration-300 hover:scale-105 hover:shadow-lg ${
                          plan.name === 'Premium' ? 'bg-[#FF6B7A] text-white hover:bg-gray-100' : 'bg-[#FF6B7A] text-white hover:bg-[#e0455a]'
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
            <section className="px-6 py-16 bg-white rounded-3xl" aria-labelledby="comparison-heading">
              <div className="mx-auto max-w-7xl">
                <h2 className="text-2xl font-bold text-[#2D2D2D] text-center mb-8">Feature Comparison</h2>
                {comparisonState.map((section, sectionIdx) => (
                  <div key={sectionIdx} className="mb-8">
                    <div className="grid grid-cols-4 gap-8 py-4 min-w-[600px]">
                      <div className="col-span-1">
                        <h3 className="text-xl font-bold text-[#6B2D5C] text-left">
                          {section.category}
                        </h3>
                      </div>
                      
                      <div className="text-center">
                        <h3 className="text-2xl font-bold text-[#6B2D5C]">Standard</h3>
                      </div>
                      <div className="text-center">
                        <h3 className="text-2xl font-bold text-[#6B2D5C]">Premium</h3>
                      </div>
                      <div className="text-center">
                        <h3 className="text-2xl font-bold text-[#6B2D5C]">Customized</h3>
                      </div>
                    </div>
                    
                    {/* Features List */}
                    <div className="space-y-6 overflow-x-auto">
                      {section.features.map((feature, featureIdx) => (
                        <div
                          key={featureIdx}
                          className={`grid grid-cols-4 gap-8 items-center p-6 rounded-3xl min-w-[800px] ${
                            feature.highlight ? "bg-[#FFE0E4]" : "bg-white-50"
                          }`}
                        >
                          {/* Feature Name */}
                          <div className="col-span-1 pl-4">
                            <span className="text-lg font-normal text-[#6B2D5C]">
                              {feature.name}
                            </span>
                          </div>

                          {/* Interactive Columns */}
                          {(['standard', 'premium', 'customized'] as const).map((plan) => (
                            <div key={plan} className="flex justify-center">
                              {typeof feature[plan] === "boolean" ? (
                                <button
                                  className={`group w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200 border-2 ${
                                    feature[plan]
                                      ? "bg-[#FFF2F4] border-[#FF6B7A] hover:bg-[#FF6B7A]"
                                      : "bg-[#FF6B7A] border-[#FF6B7A] hover:opacity-90"
                                  }`}
                                  onClick={() => toggleFeature(sectionIdx, featureIdx, plan)}
                                  aria-label={`${feature.name} is ${feature[plan] ? 'included' : 'not included'} in ${plan} plan. Click to toggle.`}
                                >
                                  {feature[plan] ? (
                                    <svg className="w-6 h-6 text-[#6B2D5C] group-hover:text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
                                <span className="text-lg font-semibold text-[#6B2D5C] px-4 py-2 rounded-lg">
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
            <section className="h-auto min-h-[400px] md:h-[436px] bg-[#6B2D5C] relative overflow-hidden rounded-3xl md:rounded-[40px] mx-auto max-w-[1300px] mb-8 px-4 sm:px-6 lg:px-8 py-8 md:py-0 mt-12">
              <div className="relative h-full flex flex-col lg:flex-row items-center justify-center lg:justify-between">
                {/* Text Content - Responsive */}
                <div className="flex flex-col items-center lg:items-start gap-3 md:gap-4 w-full lg:w-[702px] text-center lg:text-left">
                  <h2 className="font-['PT_Serif_Caption'] font-normal text-2xl sm:text-3xl md:text-4xl lg:text-[40px] leading-tight sm:leading-[1.2] md:leading-[53px] text-[#FFF2DD] w-full lg:w-[499px] max-w-full">
                    Upgrade <span className="text-[#FF6B7A]">Your Learning</span> Experience Today
                  </h2>
                  
                  <p className="font-['Poppins'] font-normal text-sm sm:text-base md:text-lg lg:text-[20px] leading-relaxed sm:leading-[1.6] md:leading-[30px] text-[#FFF2DD] w-full lg:w-[702px] max-w-full">
                    Join thousands of students who have upgraded their learning experience with our premium features. Get unlimited access to exams, advanced analytics, and personalized feedback.
                  </p>

                  {/* Buttons - Responsive */}
                  <div className="flex flex-col sm:flex-row justify-left items-center gap-3 sm:gap-2.5 mt-6 md:mt-8 w-full">
                    <button className="bg-[#FF6B7A] text-white px-8 py-3 rounded-lg text-sm sm:text-base hover:bg-[#e0455a] transition-all duration-300">
                      Upgrade Now
                    </button>
                  </div>
                </div>

                {/* Illustration */}
                <div className="hidden lg:block w-[400px] xl:w-[500px] h-[280px] xl:h-[350px]">
                  <img 
                    src="/rafiki.png" 
                    alt="Upgrade Illustration"
                    className="w-full h-full object-contain"
                  />
                </div>

                {/* Mobile Illustration */}
                <div className="lg:hidden mt-8 w-full max-w-[300px] h-[200px]">
                  <img 
                    src="/rafiki.png" 
                    alt="Upgrade Illustration"
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>
            </section>
          </div>
        </main>
      </div>

      <Footer />
    </div>
  )
}


