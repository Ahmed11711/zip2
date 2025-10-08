"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";
import { useRegister, RegisterProvider } from "../../RegisterContext";
import { api } from "@/services/api";

function SubmitInner() {
  const router = useRouter();
  const { data, reset } = useRegister();

  useEffect(() => {
    async function register() {
      try {
        // Ensure all required fields are included and have values
        if (!data.email || !data.password || !data.confirm_password || 
            !data.first_name || !data.last_name || !data.role) {
          await Swal.fire({ 
            icon: 'error', 
            title: 'Missing information', 
            text: 'Please complete all required fields before submitting' 
          });
          router.replace('/auth/register');
          return;
        }
        
        // Structure the payload according to the API schema
        const payload = {
          email: data.email,
          password: data.password,
          confirm_password: data.confirm_password,
          first_name: data.first_name,
          last_name: data.last_name,
          profile: {
            role: data.role,
            student_type: data.student_type || "individual",
            educational_stage: data.educational_stage || "primary",
            subject_ids: data.subject_ids || [],
            phone: "",
            locale: "en",
            school_id: data.school_name || ""
          },
          subscription: {
            plan: data.plan || "starter"
          }
        };
        
        console.log("Submitting registration data:", payload);
        await api.post('/api/auth/register/', payload);
        await Swal.fire({ icon: 'success', title: 'Welcome to ASTAR', text: 'Your account has been created successfully' });
        reset();
        router.replace('/dashboard');
      } catch (e: any) {
        console.error("Registration error:", e);
        const errorResponse = e?.response?.data || {};
        const errorMessage = Object.entries(errorResponse)
          .map(([field, errors]) => `${field}: ${Array.isArray(errors) ? errors.join(', ') : errors}`)
          .join('\n');
        
        const msg = errorMessage || e?.message || 'Please review your details';
        await Swal.fire({ icon: 'error', title: 'Registration failed', text: msg });
        router.replace('/auth/register');
      }
    }
    register();
  }, [data, reset, router]);

  return (
    <div className="py-16 text-center">
      <div className="mx-auto w-40 h-40 rounded-full bg-[#F1566A]/20 flex items-center justify-center">
        <div className="w-24 h-24 rounded-full bg-[#F1566A]/30" />
      </div>
      <h3 className="mt-6 text-2xl font-bold">Creating your account...</h3>
      <p className="text-gray-600 mt-2">Please wait a moment</p>
    </div>
  );
}

export default function SubmitRegister() {
  return (
    <RegisterProvider>
      <SubmitInner />
    </RegisterProvider>
  );
}


