import type { Metadata } from "next"
import Image from "next/image"
import { Facebook, Youtube, Linkedin, Instagram, Mail, Phone } from "lucide-react"
import { CheckCircle, Users, Star, ChevronRight, Play } from 'lucide-react'
import Link from "next/link"
export const metadata: Metadata = {
  title: "Contact Us - Astar | Get in Touch with Our Team",
  description:
    "Contact Astar for inquiries about our online exam platform. Reach out to our team for support, questions, or partnership opportunities. We're here to help students and teachers.",
  keywords:
    "contact Astar, online exam support, customer service, get in touch, Astar contact form, exam platform support, educational technology contact",
  openGraph: {
    title: "Contact Us - Astar",
    description: "Get in touch with Astar. Our team is ready to help with your online exam and assessment needs.",
    type: "website",
    url: "https://astar.com/contact",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us - Astar",
    description: "Get in touch with Astar. Our team is ready to help with your online exam and assessment needs.",
  },
  alternates: {
    canonical: "https://astar.com/contact",
  },
}

export default function ContactPage() {
  return (
    <>
      {/* JSON-LD Structured Data for Contact Page */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ContactPage",
            name: "Contact Astar",
            description: "Contact page for Astar online exam platform",
            url: "https://astar.com/contact",
            mainEntity: {
              "@type": "Organization",
              name: "Astar",
              email: "mahmoud_ali@astar.click",
              telephone: "+20-111-669-1033",
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+20-111-669-1033",
                contactType: "Customer Service",
                email: "mahmoud_ali@astar.click",
                availableLanguage: ["English", "Arabic"],
              },
            },
          }),
        }}
      />

      <main className="min-h-screen bg-white">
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



        {/* Main Content */}
        <div className="mx-auto max-w-7xl px-6 py-12 lg:py-16">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Left Column - Contact Form */}
            <div>
              <h2 className="text-3xl font-semibold text-gray-900">Let's Talk!</h2>
              <p className="mt-3 text-gray-600 leading-relaxed">
                Reach us by filling out the inquiry form below or using the contact details provided. Our team will get
                back to you soon
              </p>

              <form className="mt-8 space-y-6" action="/api/contact" method="POST">
                {/* Name Fields */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-medium text-gray-900 mb-2">
                      First Name
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      placeholder="Ahmed"
                      required
                      className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:border-[#F1566A] focus:outline-none focus:ring-2 focus:ring-[#F1566A]/20"
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-medium text-gray-900 mb-2">
                      Last Name
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      placeholder="Mohammed"
                      required
                      className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:border-[#F1566A] focus:outline-none focus:ring-2 focus:ring-[#F1566A]/20"
                    />
                  </div>
                </div>

                {/* Email Field */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-900 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="AhmedMohammed@gmail.com"
                    required
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:border-[#F1566A] focus:outline-none focus:ring-2 focus:ring-[#F1566A]/20"
                  />
                </div>

                {/* Message Field */}
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-900 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    placeholder="Type your message here...."
                    required
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:border-[#F1566A] focus:outline-none focus:ring-2 focus:ring-[#F1566A]/20 resize-none"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full rounded-lg bg-[#F1566A] px-6 py-3 text-base font-medium text-white transition-colors hover:bg-[#E04558] focus:outline-none focus:ring-2 focus:ring-[#F1566A] focus:ring-offset-2"
                >
                  Send
                </button>
              </form>
            </div>

            {/* Right Column - Contact Info */}
            <div className="flex flex-col items-center lg:items-start">
              {/* Circular Image with Decorative Arcs */}
              <div className="relative mb-8">
                <div className="relative h-[300px] w-[300px] md:h-[350px] md:w-[350px] rounded-full bg-[#FFE7EA] p-8">
                  {/* Decorative Arcs */}
                  <svg className="absolute inset-0 h-full w-full" viewBox="0 0 350 350">
                    <circle cx="175" cy="175" r="165" fill="none" stroke="#FF93A1" strokeWidth="12" />
                    <circle cx="175" cy="175" r="140" fill="none" stroke="#FFC6CD" strokeWidth="12" />
                    <circle cx="175" cy="175" r="115" fill="none" stroke="#FFE7EA" strokeWidth="12" />
                  </svg>

                  {/* Person Image */}
                  <div className="relative z-50 flex items-center justify-center h-full w-full">
                    <Image
                      src="/p1.png"
                      alt="Astar customer support representative"
                      fill
                      className="rounded-full object-cover"
                    />
                  </div>
                </div>
              </div>

              {/* Quick Contact Section */}
              <div className="w-full space-y-6">
                <h3 className="text-xl font-semibold text-gray-900">Quick Contact</h3>

                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100">
                    <Mail className="h-5 w-5 text-[#5D1555]" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">Email:</p>
                    <a
                      href="mailto:mahmoud_ali@astar.click"
                      className="text-gray-600 hover:text-[#F1566A] transition-colors"
                    >
                      mahmoud_ali@astar.click
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100">
                    <Phone className="h-5 w-5 text-[#5D1555]" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">Phone Number</p>
                    <a href="tel:+20111669103" className="text-gray-600 hover:text-[#F1566A] transition-colors">
                      01116691033
                    </a>
                  </div>
                </div>
              </div>

              {/* Follow Us Section */}
              <div className="mt-8 w-full">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Follow Us</h3>
                <div className="flex gap-4">
                  <a
                    href="https://facebook.com/astar"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-[#5D1555] text-white transition-transform hover:scale-110"
                    aria-label="Follow us on Facebook"
                  >
                    <Facebook className="h-5 w-5" />
                  </a>
                  <a
                    href="https://youtube.com/astar"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-[#5D1555] text-white transition-transform hover:scale-110"
                    aria-label="Follow us on YouTube"
                  >
                    <Youtube className="h-5 w-5" />
                  </a>
                  <a
                    href="https://linkedin.com/company/astar"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-[#5D1555] text-white transition-transform hover:scale-110"
                    aria-label="Follow us on LinkedIn"
                  >
                    <Linkedin className="h-5 w-5" />
                  </a>
                  <a
                    href="https://instagram.com/astar"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-[#5D1555] text-white transition-transform hover:scale-110"
                    aria-label="Follow us on Instagram"
                  >
                    <Instagram className="h-5 w-5" />
                  </a>
                </div>
              </div>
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
      </main>
    </>
  )
}
