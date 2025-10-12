import { api } from './api';

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  confirm_password: string;
  first_name: string;
  last_name: string;
  profile: {
    role: string;
    student_type: string;
    educational_stage: string;
    subject_ids: string[];
    phone: string;
    locale: string;
    school_id: string;
  };
  subscription: {
    plan: string;
  };
}

export const authService = {
  /**
   * Login with email and password
   * @param credentials Login credentials
   * @returns Promise with the login response
   */
  login: async (credentials: LoginCredentials) => {
    return api.post('/api/auth/login', credentials);
  },

  /**
   * Register a new user
   * @param data Registration data
   * @returns Promise with the registration response
   */
  register: async (data: RegisterData) => {
    return api.post('/api/auth/register/', data);
  },

  /**
   * Logout the current user
   * @returns Promise with the logout response
   */
  logout: async () => {
    return api.post('/api/auth/logout');
  },

  /**
   * Get the current user profile
   * @returns Promise with the user profile
   */
  getProfile: async () => {
    return api.get('/api/auth/profile');
  }
};