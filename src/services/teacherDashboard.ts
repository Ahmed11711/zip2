// API service for teacher dashboard
import axios from 'axios';

// Base API URL - would be replaced with actual API endpoint
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://api.astar.com';

// API endpoints
const ENDPOINTS = {
  DASHBOARD: '/teacher/dashboard',
  STUDENTS: '/teacher/students',
  STUDENT_DETAILS: '/teacher/students/:id',
  REPORTS: '/teacher/reports',
  INQUIRIES: '/teacher/inquiries',
  INQUIRY_DETAILS: '/teacher/inquiries/:id',
  REPLY_INQUIRY: '/teacher/inquiries/:id/reply',
};

// Types
export interface Student {
  id: string;
  name: string;
  subject: string;
  time: string;
  trialNumber: number;
  finalDuration: string;
  finalResult: string;
}

export interface SubjectProgress {
  topic: string;
  score: number;
  color: string;
}

export interface MonthlyProgress {
  month: string;
  percentage: number;
}

export interface DashboardStats {
  totalStudents: number;
  totalExams: number;
  subjectsProgress: SubjectProgress[];
  monthlyProgress: MonthlyProgress[];
  recentStudents: Student[];
}

export interface Report {
  id: string;
  name: string;
  type: string;
  date: string;
  downloadUrl: string;
}

export interface ReportParams {
  reportType: string;
  subject?: string;
  class?: string;
  period: string;
  startDate?: string;
  endDate?: string;
}

export interface Inquiry {
  id: string;
  student: string;
  subject: string;
  question: string;
  date: string;
  status: 'pending' | 'answered';
  reply?: string;
  replyDate?: string;
}

// API service functions
export const teacherDashboardService = {
  // Dashboard
  getDashboardStats: async (): Promise<DashboardStats> => {
    try {
      const response = await axios.get(`${API_BASE_URL}${ENDPOINTS.DASHBOARD}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching dashboard stats:', error);
      throw error;
    }
  },

  // Students
  getStudents: async (filters?: { search?: string; subject?: string }): Promise<Student[]> => {
    try {
      const response = await axios.get(`${API_BASE_URL}${ENDPOINTS.STUDENTS}`, { params: filters });
      return response.data;
    } catch (error) {
      console.error('Error fetching students:', error);
      throw error;
    }
  },

  getStudentDetails: async (id: string): Promise<Student> => {
    try {
      const url = `${API_BASE_URL}${ENDPOINTS.STUDENT_DETAILS.replace(':id', id)}`;
      const response = await axios.get(url);
      return response.data;
    } catch (error) {
      console.error(`Error fetching student details for ID ${id}:`, error);
      throw error;
    }
  },

  // Reports
  getReports: async (): Promise<Report[]> => {
    try {
      const response = await axios.get(`${API_BASE_URL}${ENDPOINTS.REPORTS}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching reports:', error);
      throw error;
    }
  },

  generateReport: async (params: ReportParams): Promise<Report> => {
    try {
      const response = await axios.post(`${API_BASE_URL}${ENDPOINTS.REPORTS}`, params);
      return response.data;
    } catch (error) {
      console.error('Error generating report:', error);
      throw error;
    }
  },

  // Inquiries
  getInquiries: async (filters?: { search?: string; status?: string }): Promise<Inquiry[]> => {
    try {
      const response = await axios.get(`${API_BASE_URL}${ENDPOINTS.INQUIRIES}`, { params: filters });
      return response.data;
    } catch (error) {
      console.error('Error fetching inquiries:', error);
      throw error;
    }
  },

  getInquiryDetails: async (id: string): Promise<Inquiry> => {
    try {
      const url = `${API_BASE_URL}${ENDPOINTS.INQUIRY_DETAILS.replace(':id', id)}`;
      const response = await axios.get(url);
      return response.data;
    } catch (error) {
      console.error(`Error fetching inquiry details for ID ${id}:`, error);
      throw error;
    }
  },

  replyToInquiry: async (id: string, reply: string): Promise<Inquiry> => {
    try {
      const url = `${API_BASE_URL}${ENDPOINTS.REPLY_INQUIRY.replace(':id', id)}`;
      const response = await axios.post(url, { reply });
      return response.data;
    } catch (error) {
      console.error(`Error replying to inquiry ID ${id}:`, error);
      throw error;
    }
  }
};

export default teacherDashboardService;