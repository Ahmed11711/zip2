import { api } from './api';

export interface StudentRegistrationData {
  email: string;
  password: string;
  confirm_password: string;
  first_name: string;
  last_name: string;
  role: string;
  student_type: string;
  educational_stage: string;
  subject_ids: string[];
  school_name: string;
  contact_email: string;
  plan: string;
}

export const studentService = {
  /**
   * Register a new student
   * @param data Student registration data
   * @returns Promise with the registration response
   */
  register: async (data: StudentRegistrationData) => {
    return api.post('/api/auth/register/', data);
  },
};