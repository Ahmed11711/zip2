'use client';

import { createContext, useContext, useState, useMemo } from 'react';

export type RegisterData = {
  email: string;
  password: string;
  confirm_password: string;
  first_name: string;
  last_name: string;
  role: 'admin' | 'student' | 'teacher' | 'school';
  student_type?: 'directorate' | 'individual';
  educational_stage?: 'primary' | 'middle' | 'secondary';
  subject_ids?: string[];
  school_name?: string;
  contact_email?: string;
  plan?: 'starter' | 'standard' | 'premium' | 'customized';
};

type Ctx = {
  data: RegisterData;
  setData: (p: Partial<RegisterData>) => void;
  reset: () => void;
};

const defaultData: RegisterData = {
  email: '',
  password: '',
  confirm_password: '',
  first_name: '',
  last_name: '',
  role: 'student',
  student_type: 'individual',
  educational_stage: undefined,
  subject_ids: [],
  school_name: '',
  contact_email: '',
  plan: 'starter',
};

const RegisterContext = createContext<Ctx | null>(null);

export function RegisterProvider({ children }: { children: React.ReactNode }) {
  const [data, setDataState] = useState<RegisterData>(defaultData);
  const setData = (p: Partial<RegisterData>) => setDataState((d) => ({ ...d, ...p }));
  const reset = () => setDataState(defaultData);
  const value = useMemo(() => ({ data, setData, reset }), [data]);
  return <RegisterContext.Provider value={value}>{children}</RegisterContext.Provider>;
}

export function useRegister() {
  const ctx = useContext(RegisterContext);
  if (!ctx) throw new Error('useRegister must be used within RegisterProvider');
  return ctx;
}






