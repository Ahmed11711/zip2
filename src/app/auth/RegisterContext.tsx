"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

type RegisterData = {
  user_type?: string
  first_name?: string
  last_name?: string
  email?: string
  password?: string
  confirm_password?: string
  educational_details?: Record<string, any>
  package_selection?: string
  role?: string
  student_type?: string
  educational_stage?: string
  subject_ids?: string[]
  school_name?: string
  contact_email?: string
  plan?: string
}

type RegisterContextType = {
  data: RegisterData
  setData: (data: Partial<RegisterData>) => void
}

const RegisterContext = createContext<RegisterContextType | undefined>(undefined)

export function RegisterProvider({ children }: { children: ReactNode }) {
  const [data, setDataState] = useState<RegisterData>({})

  const setData = (newData: Partial<RegisterData>) => {
    setDataState((prev) => ({ ...prev, ...newData }))
  }

  return <RegisterContext.Provider value={{ data, setData }}>{children}</RegisterContext.Provider>
}

export function useRegister() {
  const context = useContext(RegisterContext)
  if (!context) {
    throw new Error("useRegister must be used within RegisterProvider")
  }
  return context
}
