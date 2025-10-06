'use client';

import { CheckCircle } from 'lucide-react';

const plans = [
  { name: 'Starter', price: '1000 EGP', features: ['Access to 10 practice exams','Objective questions only','Review basic answers','Previous exams access','Priority support'], popular: false },
  { name: 'Standard', price: '2500 EGP', features: ['Access to 50 practice exams','Short-answer questions','Track progress & scores','Review explanations','Priority support'], popular: false },
  { name: 'Premium', price: '4000 EGP', features: ['Unlimited exams','Up to 1000 students','Auto-marking','Previous exams access','Priority support'], popular: true },
  { name: 'Customized', price: '5000 EGP', features: ['Unlimited practice exams','All question types','Advanced analytics','Access to past years\' exams','Dedicated support'], popular: false },
];

export default function PricingGrid() {
  return (
    <section id="pricing" className="py-12 sm:py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 md:mb-6">Choose the Right Plan for You</h2>
          <p className="text-gray-600 max-w-3xl mx-auto text-sm sm:text-base md:text-lg">Flexible packages designed for students, teachers, and schools. Start with any plan and upgrade as you grow.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {plans.map((plan, index) => (
            <article key={index} className={`relative rounded-2xl md:rounded-3xl border-2 shadow-lg p-6 md:p-8 transition-all duration-300 hover:scale-105 hover:shadow-xl group ${plan.name==='Premium' ? 'bg-[#5D1555] border-[#5D1555] text-white' : 'bg-white border-gray-200 hover:border-[#5D1555] hover:bg-gray-50'}`}>
              {plan.popular && (
                <div className="absolute -top-3 left-2 transform z-20">
                  <span className="bg-[#F1566A] text-white px-4 py-2 rounded-full text-sm font-bold border-2 border-white whitespace-nowrap">Most Popular</span>
                </div>
              )}
              <div className="text-center mb-6 md:mb-8 pt-4">
                <h3 className={`text-xl sm:text-2xl font-bold mb-2 ${plan.name==='Premium' ? 'text-white' : 'text-gray-900 group-hover:text-[#5D1555]'}`}>{plan.name} Plan</h3>
                <div className={`text-2xl sm:text-3xl md:text-4xl font-bold ${plan.name==='Premium' ? 'text-white' : 'text-gray-900 group-hover:text-[#5D1555]'}`}>{plan.price}</div>
              </div>
              <ul className="space-y-3 md:space-y-4 mb-6 md:mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start">
                    <CheckCircle className={`w-4 h-4 sm:w-5 sm:h-5 mr-2 sm:mr-3 mt-0.5 flex-shrink-0 ${plan.name==='Premium' ? 'text-white' : 'text-[#5D1555] group-hover:text-[#6a1a62]'}`} aria-hidden="true" />
                    <span className={`${plan.name==='Premium' ? 'text-white' : 'text-[#5D1555] group-hover:text-[#6a1a62]'} text-xs sm:text-sm`}>{feature}</span>
                  </li>
                ))}
              </ul>
              <button className={`w-full py-3 px-4 sm:py-4 sm:px-6 rounded-xl md:rounded-2xl font-bold text-sm sm:text-base md:text-lg transition-all duration-300 hover:scale-105 hover:shadow-lg ${plan.name==='Premium' ? 'bg-white text-[#5D1555] hover:bg-gray-100' : 'bg-[#F1566A] text-white hover:bg-[#e0455a]'}`}>Choose Package</button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}






