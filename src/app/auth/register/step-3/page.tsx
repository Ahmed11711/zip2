"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRegister, RegisterProvider } from "../RegisterContext";

const schema = z.object({
  educational_stage: z.enum(["primary", "middle", "secondary"], { 
    required_error: "Please choose an educational stage" 
  }),
  subject_ids: z.array(z.string()).min(1, "Select at least one subject"),
});

type FormValues = z.infer<typeof schema>;

function Step3Inner() {
  const router = useRouter();
  const { data, setData } = useRegister();
  const { register, handleSubmit, formState: { errors } } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { 
      educational_stage: data.educational_stage as any, 
      subject_ids: data.subject_ids || [] 
    },
  });

  const onSubmit = (values: FormValues) => {
    setData(values);
    router.push("/auth/register/step-4");
  };

  const subjects = [
    { id: 'arabic', name: 'Arabic' },
    { id: 'science', name: 'Science' },
    { id: 'english', name: 'English' },
    { id: 'math', name: 'Math' },
    { id: 'social_studies', name: 'Social Studies' },
  ];

  return (
    <div className="max-w-4xl mx-auto p-6">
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
          <div className="w-8 h-0.5 bg-[#5D1555]"></div>
          <div className="flex items-center">
            <div className="w-8 h-8 rounded-full bg-[#5D1555] text-white flex items-center justify-center text-sm font-medium">
              3
            </div>
            <span className="ml-2 text-sm font-medium text-gray-900">Educational Details</span>
          </div>
          <div className="w-8 h-0.5 bg-gray-300"></div>
          <div className="flex items-center">
            <div className="w-8 h-8 rounded-full bg-gray-300 text-gray-600 flex items-center justify-center text-sm font-medium">
              4
            </div>
            <span className="ml-2 text-sm font-medium text-gray-500">Package Selection</span>
          </div>
        </div>
      </div>

      {/* Form Section */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 md:p-8">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          {/* Educational Stage */}
          <div>
            <label className="block text-lg font-semibold text-gray-900 mb-4">
              Educational Stage
            </label>
            <select 
              className={`w-full rounded-lg border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#5D1555] focus:border-transparent ${
                errors.educational_stage ? 'border-red-500' : 'border-gray-300'
              }`}
              {...register('educational_stage')}
            >
              <option value="">Choose Stage</option>
              <option value="primary">Primary School</option>
              <option value="middle">Middle School</option>
              <option value="secondary">Secondary School</option>
            </select>
            {errors.educational_stage && (
              <p className="text-sm text-red-600 mt-2">{errors.educational_stage.message}</p>
            )}
          </div>

          {/* Subjects */}
          <div>
            <label className="block text-lg font-semibold text-gray-900 mb-4">
              Subjects
            </label>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {subjects.map((subject) => (
                <label 
                  key={subject.id}
                  className="flex items-center p-4 border border-gray-300 rounded-lg cursor-pointer hover:border-[#5D1555] hover:bg-purple-50 transition-colors"
                >
                  <input 
                    type="checkbox" 
                    value={subject.id} 
                    {...register('subject_ids')}
                    className="w-4 h-4 text-[#5D1555] border-gray-300 rounded focus:ring-[#5D1555]"
                  />
                  <span className="ml-3 text-gray-700 font-medium">{subject.name}</span>
                </label>
              ))}
            </div>
            {errors.subject_ids && (
              <p className="text-sm text-red-600 mt-2">{errors.subject_ids.message}</p>
            )}
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-between pt-6 border-t border-gray-200">
            <button 
              type="button" 
              onClick={() => router.back()} 
              className="px-8 py-3 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors font-medium"
            >
              Previous
            </button>
            <button 
              type="submit" 
              className="px-8 py-3 rounded-lg bg-[#5D1555] text-white hover:bg-[#4a1144] transition-colors font-medium"
            >
              Next
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function Step3() {
  return (
    <RegisterProvider>
      <Step3Inner />
    </RegisterProvider>
  );
}