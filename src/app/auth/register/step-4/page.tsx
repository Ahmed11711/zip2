"use client";

import { useRouter } from "next/navigation";
import { useRegister, RegisterProvider } from "../RegisterContext";

function Step4Inner() {
  const router = useRouter();
  const { data, setData } = useRegister();

  const plans = [
    { 
      id: 'starter', 
      name: 'Starter Plan', 
      price: '1000 EGP',
      features: [
        'Create up to 10 exams',
        'Up to 50 students',
        'Objective questions',
        'Basic support'
      ]
    },
    { 
      id: 'standard', 
      name: 'Standard Plan', 
      price: '2500 EGP',
      features: [
        'Unlimited exams',
        'Up to 200 students',
        'Essay questions',
        'Basic support'
      ]
    },
    { 
      id: 'premium', 
      name: 'Premium Plan', 
      price: '1000 EGP',
      features: [
        'Unlimited exams',
        'Up to 1,000 students',
        'Smart grading',
        'Previous exams access'
      ]
    },
    { 
      id: 'customized', 
      name: 'Customized', 
      price: '1000 EGP',
      features: [
        'Unlimited students',
        'Auto-marking',
        'Advanced analytics',
        'Advanced analytics'
      ]
    },
  ];

  const selectPlan = (id: string) => {
    setData({ plan: id as any });
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      {/* Header Section */}
      <div className="text-center mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
          Create Your Account
        </h1>
        <p className="text-gray-600">
          Join Astar today and start practicing smarter with secure online exams
        </p>
      </div>

      {/* Progress Steps */}
      <div className="flex justify-center mb-8">
        <div className="flex items-center space-x-4 md:space-x-8">
          <div className="flex items-center">
            <div className="w-8 h-8 rounded-full bg-[#5D1555] text-white flex items-center justify-center text-sm font-medium">
              1
            </div>
            <span className="ml-2 text-sm font-medium text-gray-500">User Type</span>
          </div>
          <div className="w-8 h-0.5 bg-gray-300"></div>
          <div className="flex items-center">
            <div className="w-8 h-8 rounded-full bg-[#5D1555] text-white flex items-center justify-center text-sm font-medium">
              2
            </div>
            <span className="ml-2 text-sm font-medium text-gray-500">Account Information</span>
          </div>
          <div className="w-8 h-0.5 bg-gray-300"></div>
          <div className="flex items-center">
            <div className="w-8 h-8 rounded-full bg-[#5D1555] text-white flex items-center justify-center text-sm font-medium">
              3
            </div>
            <span className="ml-2 text-sm font-medium text-gray-500">Educational Details</span>
          </div>
          <div className="w-8 h-0.5 bg-[#5D1555]"></div>
          <div className="flex items-center">
            <div className="w-8 h-8 rounded-full bg-[#5D1555] text-white flex items-center justify-center text-sm font-medium">
              4
            </div>
            <span className="ml-2 text-sm font-medium text-gray-900">Package Selection</span>
          </div>
        </div>
      </div>

      {/* Plans Section */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-6">
          {plans.map((plan) => (
            <div
              key={plan.id}
              onClick={() => selectPlan(plan.id)}
              className={`rounded-2xl border-2 p-6 cursor-pointer transition-all duration-200 ${
                data.plan === plan.id 
                  ? 'border-[#5D1555] bg-purple-50 shadow-md' 
                  : 'border-gray-200 bg-white hover:border-[#5D1555] hover:shadow-md'
              }`}
            >
              {/* Plan Header */}
              <div className="text-center mb-6">
                <h3 className={`text-lg font-bold ${
                  data.plan === plan.id ? 'text-[#5D1555]' : 'text-gray-900'
                }`}>
                  {plan.name}
                </h3>
                <div className={`text-2xl font-bold mt-2 ${
                  data.plan === plan.id ? 'text-[#5D1555]' : 'text-gray-900'
                }`}>
                  {plan.price}
                </div>
              </div>

              {/* Features List */}
              <ul className="space-y-3">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <svg 
                      className={`w-4 h-4 mt-1 mr-3 flex-shrink-0 ${
                        data.plan === plan.id ? 'text-[#5D1555]' : 'text-gray-400'
                      }`} 
                      fill="currentColor" 
                      viewBox="0 0 20 20"
                    >
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className={`text-sm ${
                      data.plan === plan.id ? 'text-gray-700' : 'text-gray-600'
                    }`}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Selection Indicator */}
              <div className="mt-6 text-center">
                <div className={`w-6 h-6 rounded-full border-2 mx-auto flex items-center justify-center ${
                  data.plan === plan.id 
                    ? 'border-[#5D1555] bg-[#5D1555]' 
                    : 'border-gray-300'
                }`}>
                  {data.plan === plan.id && (
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-between pt-8 mt-8 border-t border-gray-200">
          <button 
            onClick={() => router.back()} 
            className="px-8 py-3 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors font-medium"
          >
            Previous
          </button>
          <button 
            onClick={() => router.push('/auth/register/submit')} 
            disabled={!data.plan}
            className={`px-8 py-3 rounded-lg font-medium transition-colors ${
              data.plan 
                ? 'bg-[#5D1555] text-white hover:bg-[#4a1144]' 
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Step4() {
  return (
    <RegisterProvider>
      <Step4Inner />
    </RegisterProvider>
  );
}