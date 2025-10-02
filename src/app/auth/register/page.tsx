"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import Swal from "sweetalert2";
import { RegisterProvider, useRegister } from "./RegisterContext";

const userTypeSchema = z.object({
  role: z.enum(["teacher", "student", "school"]).default("student"),
  student_type: z.enum(["directorate", "individual"]).optional(),
}).refine((data) => {
  if (data.role === "student") {
    return data.student_type !== undefined;
  }
  return true;
}, {
  message: "Please select a student type",
  path: ["student_type"],
});

type UserTypeForm = z.infer<typeof userTypeSchema>;

function Step1Inner() {
  const router = useRouter();
  const { data, setData } = useRegister();
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<UserTypeForm>({
    resolver: zodResolver(userTypeSchema),
    defaultValues: { 
      role: data.role as any, 
      student_type: data.student_type as any 
    },
  });

  const onSubmit = (values: UserTypeForm) => {
    setData(values);
    router.push("/auth/register/step-2");
  };

  const role = watch("role");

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
            <span className="ml-2 text-sm font-medium text-gray-900">User Type</span>
          </div>
          <div className="w-8 h-0.5 bg-gray-300"></div>
          <div className="flex items-center">
            <div className="w-8 h-8 rounded-full bg-gray-300 text-gray-600 flex items-center justify-center text-sm font-medium">
              2
            </div>
            <span className="ml-2 text-sm font-medium text-gray-500">Account Information</span>
          </div>
          <div className="w-8 h-0.5 bg-gray-300"></div>
          <div className="flex items-center">
            <div className="w-8 h-8 rounded-full bg-gray-300 text-gray-600 flex items-center justify-center text-sm font-medium">
              3
            </div>
            <span className="ml-2 text-sm font-medium text-gray-500">Educational Details</span>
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
          {/* User Type Section */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">User Type Section</h3>
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-4">
                {/* Teacher Option */}
                <label className="flex items-center p-4 border border-gray-300 rounded-lg cursor-pointer hover:border-[#5D1555] hover:bg-purple-50 transition-colors flex-1">
                  <input 
                    type="radio" 
                    value="teacher" 
                    {...register("role")}
                    className="w-4 h-4 text-[#5D1555] border-gray-300 focus:ring-[#5D1555]"
                  />
                  <span className="ml-3 text-gray-700 font-medium">I am a Teacher</span>
                </label>

                {/* Student Option */}
                <label className="flex items-center p-4 border border-gray-300 rounded-lg cursor-pointer hover:border-[#5D1555] hover:bg-purple-50 transition-colors flex-1">
                  <input 
                    type="radio" 
                    value="student" 
                    {...register("role")}
                    className="w-4 h-4 text-[#5D1555] border-gray-300 focus:ring-[#5D1555]"
                  />
                  <span className="ml-3 text-gray-700 font-medium">I am a Student</span>
                </label>

                {/* School Option */}
                <label className="flex items-center p-4 border border-gray-300 rounded-lg cursor-pointer hover:border-[#5D1555] hover:bg-purple-50 transition-colors flex-1">
                  <input 
                    type="radio" 
                    value="school" 
                    {...register("role")}
                    className="w-4 h-4 text-[#5D1555] border-gray-300 focus:ring-[#5D1555]"
                  />
                  <span className="ml-3 text-gray-700 font-medium">I am a School</span>
                </label>
              </div>
              
              {errors.role && (
                <p className="text-red-600 text-sm mt-2">{errors.role.message}</p>
              )}
            </div>
          </div>

          {/* Student Type Section */}
          {role === "student" && (
            <div className="border-t border-gray-200 pt-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Student Type</h3>
              <div className="flex flex-col sm:flex-row gap-4">
                <label className="flex items-center p-4 border border-gray-300 rounded-lg cursor-pointer hover:border-[#5D1555] hover:bg-purple-50 transition-colors flex-1">
                  <input 
                    type="radio" 
                    id="dir" 
                    value="directorate" 
                    {...register("student_type")}
                    className="w-4 h-4 text-[#5D1555] border-gray-300 focus:ring-[#5D1555]"
                  />
                  <span className="ml-3 text-gray-700 font-medium">Student from Directorate</span>
                </label>

                <label className="flex items-center p-4 border border-gray-300 rounded-lg cursor-pointer hover:border-[#5D1555] hover:bg-purple-50 transition-colors flex-1">
                  <input 
                    type="radio" 
                    id="ind" 
                    value="individual" 
                    {...register("student_type")}
                    className="w-4 h-4 text-[#5D1555] border-gray-300 focus:ring-[#5D1555]"
                  />
                  <span className="ml-3 text-gray-700 font-medium">Individual Student</span>
                </label>
              </div>
              {errors.student_type && (
                <p className="text-red-600 text-sm mt-2">{errors.student_type.message}</p>
              )}
            </div>
          )}

          {/* Facebook Button */}
          <div className="border-t border-gray-200 pt-6">
            <button
              type="button"
              className="w-full flex items-center justify-center gap-3 px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium text-gray-700"
            >
              <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M20 10C20 4.477 15.523 0 10 0S0 4.477 0 10c0 4.991 3.657 9.128 8.438 9.879v-6.987h-2.54V10h2.54V7.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V10h2.773l-.443 2.89h-2.33v6.988C16.343 19.128 20 14.991 20 10z" clipRule="evenodd"/>
              </svg>
              Continue with Facebook
            </button>
          </div>

          {/* Navigation Button */}
          <div className="flex justify-end pt-6 border-t border-gray-200">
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

export default function Step1() {
  return (
    <RegisterProvider>
      <Step1Inner />
    </RegisterProvider>
  );
}
