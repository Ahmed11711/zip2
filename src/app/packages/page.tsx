"use client"

import { useState } from 'react'
import { CheckCircle } from "lucide-react"
import Image from "next/image"
import Link from 'next/link'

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
  },
  {
    name: "Premium",
    price: "4000 EGP",
    highlight: true,
    popular: true,
    features: ["Unlimited exams", "Up to 1000 students", "Auto-marking", "Previous exams access", "Priority support"],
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
  },
]

const comparisonData = [
  {
    category: "Tests management",
    features: [
      { name: "Test storage limit", starter: true, standard: true, premium: true, customized: true },
      { name: "Test question limit", starter: true, standard: true, premium: true, customized: true },
      { name: "Fixed or customizable question sets", starter: false, standard: true, premium: true, customized: true },
    ],
  },
  {
    category: "Time restrictions",
    features: [
      { name: "Time limit per question and entire test", starter: true, standard: true, premium: true, customized: true },
      { name: "Test activation time restrictions", starter: false, standard: false, premium: true, customized: true },
      { name: "Automatic test activation at a specific time", starter: false, standard: true, premium: true, customized: true },
    ],
  },
  {
    category: "Results reliability & proctoring",
    features: [
      { name: "Synchronized access for all respondents", starter: true, standard: true, premium: true, customized: true },
      { name: "Limited number of attempts", starter: false, standard: true, premium: true, customized: true },
      { name: "Unique set of questions for each respondent", starter: false, standard: true, premium: true, customized: true },
      { name: "Live data feed and progress monitoring", starter: false, standard: true, premium: true, customized: true, highlight: true },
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
      { name: "Cross-tests results base", starter: true, standard: true, premium: true, customized: true, highlight: true },
      { name: "Time per question", starter: false, standard: false, premium: true, customized: true },
      { name: "Collected results monthly limit", starter: "30", standard: "300", premium: "3000", customized: "Unlimited", highlight: true },
    ],
  },
]

export default function PackagesPage() {
  const [comparisonState, setComparisonState] = useState(comparisonData)

  const toggleFeature = (
    sectionIndex: number,
    featureIndex: number,
    plan: "starter" | "standard" | "premium" | "customized"
  ) => {
    setComparisonState((prev) => {
      const newState = [...prev]
      const feature = newState[sectionIndex].features[featureIndex]

      if (typeof feature[plan] === "boolean") {
        feature[plan] = !feature[plan]
      }

      return newState
    })
  }

  return (
    <main className="min-h-screen bg-[#ffffff]">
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
      <section id="pricing" className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-8">
            {plans.map((plan, index) => (
              <article
                key={index}
                className={`relative rounded-2xl border-2 shadow-lg p-6 transition-all duration-300 hover:scale-105 hover:shadow-xl ${
                  plan.name === "Premium"
                    ? "bg-[#5D1555] border-[#5D1555] text-white"
                    : "bg-white border-gray-200 hover:border-[#5D1555] hover:bg-gray-50"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-2">
                    <span className="bg-[#F1566A] text-white px-4 py-2 rounded-full text-sm font-bold border-2 border-white">
                      Most Popular
                    </span>
                  </div>
                )}
                <div className="text-center mb-6">
                  <h3 className="text-xl font-bold mb-2">{plan.name} Plan</h3>
                  <div className="text-3xl font-bold">{plan.price}</div>
                </div>
                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start">
                      <CheckCircle className="w-5 h-5 mr-2 text-[#5D1555]" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <button
                  className={`w-full py-3 rounded-xl font-bold transition-all duration-300 ${
                    plan.name === "Premium"
                      ? "bg-white text-[#5D1555] hover:bg-gray-100"
                      : "bg-[#F1566A] text-white hover:bg-[#e0455a]"
                  }`}
                >
                  Choose Package
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Comparison Table */}
      <section className="px-6 py-16 bg-white">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-bold text-[#5D1555] text-center mb-12">
          </h2>

          {/* Table Header - Wider with more spacing */}
          <div className="grid grid-cols-5 gap-12 px-12 mb-16 min-w-[1000px]">
            <div className="text-left">
              <h3 className="text-2xl font-bold text-[#5D1555]">Features</h3>
            </div>
            {["Starter", "Standard", "Premium", "Customized"].map((plan) => (
              <div key={plan} className="text-center">
                <h3 className="text-2xl font-bold text-[#5D1555]">{plan}</h3>
              </div>
            ))}
          </div>

          {comparisonState.map((section, sectionIdx) => (
            <div key={sectionIdx} className="mb-16">
              {/* Category Header - Wider with gap from table header */}
              <div className="grid grid-cols-5 gap-12 px-12 py-6 bg-white rounded-t-2xl min-w-[1000px]">
                <div className="text-left">
                  <h3 className="text-xl font-bold text-[#5D1555]">{section.category}</h3>
                </div>
                {/* Empty cells for plan columns */}
                <div></div>
                <div></div>
                <div></div>
                <div></div>
              </div>

              {/* Features List - Wider with more spacing */}
              <div className="space-y-4 min-w-[1000px]">
                {section.features.map((feature, featureIdx) => (
                  <div
                    key={featureIdx}
                    className={`grid grid-cols-5 gap-12 items-center p-6 rounded-3xl px-12 ${
                      feature.highlight ? "bg-[#FFE0E4]" : "bg-white"
                    }`}
                  >
                    {/* Feature Name - Wider column */}
                    <div className="text-left">
                      <span className="text-lg text-[#5D1555]">{feature.name}</span>
                    </div>

                    {/* Columns - Wider spacing */}
                    {(["starter", "standard", "premium", "customized"] as const).map((plan) => (
                      <div key={plan} className="flex justify-center">
                        {typeof feature[plan] === "boolean" ? (
                          feature[plan] ? (
                            // ✅ Included
                            <div className="w-12 h-12 flex items-center justify-center rounded-full bg-[#FFF2F4]">
                              <svg
                                className="w-6 h-6 text-[#F1566A]"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="3"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              >
                                <polyline points="20 6 9 17 4 12" />
                              </svg>
                            </div>
                          ) : (
                            // ❌ Not included
                            <div className="w-12 h-12 flex items-center justify-center rounded-full border-2 border-[#F1566A] bg-[#F1566A]">
                              <svg
                                className="w-6 h-6 text-white"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="3"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              >
                                <line x1="18" y1="6" x2="6" y2="18" />
                                <line x1="6" y1="6" x2="18" y2="18" />
                              </svg>
                            </div>
                          )
                        ) : (
                          // 🔢 Numbers
                          <span className="text-lg font-semibold text-[#5D1555] px-6 py-3  rounded-lg border border-gray-200">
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
          {/* Text Content */}
          <div className="flex flex-col items-center lg:items-start gap-4 w-full lg:w-[702px] text-center lg:text-left">
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl leading-tight text-[#FFF2DD]">
              Create <span className="text-[#F1566A]">Your First</span> Online Test, Quiz, or Exam
            </h2>
            
            <p className="font-sans text-sm sm:text-base md:text-lg leading-relaxed text-[#FFF2DD]">
              Start your teaching journey online with confidence. Our platform gives you the tools to create engaging quizzes and secure exams, share them with students effortlessly, and track every result in real-time.
            </p>

            <div className="flex flex-col sm:flex-row justify-left items-center gap-3 mt-6 w-full">
              <Link href="/signup">
                <button className="bg-[#FFF2DD] text-[#5D1555] px-8 py-3 rounded-lg text-sm sm:text-base hover:bg-[#FFE0E4] transition-all duration-300">
                  Sign Up Now
                </button>
              </Link>
            </div>
          </div>

          {/* Illustration */}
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
  )
}