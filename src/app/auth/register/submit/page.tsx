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
        const payload = {
          email: data.email,
          password: data.password,
          confirm_password: data.confirm_password,
          first_name: data.first_name,
          last_name: data.last_name,
          role: data.role,
          student_type: data.student_type,
          educational_stage: data.educational_stage,
          subject_ids: data.subject_ids,
          school_name: data.school_name,
          contact_email: data.contact_email || data.email,
          plan: data.plan,
        };
        await api.post('/api/auth/register/', payload);
        await Swal.fire({ icon: 'success', title: 'Welcome to ASTAR', text: 'Your account has been created successfully' });
        reset();
        router.replace('/dashboard');
      } catch (e: any) {
        const msg = e?.message || 'Please review your details';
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


