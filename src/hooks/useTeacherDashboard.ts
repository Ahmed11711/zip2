import { useState, useEffect } from 'react';
import teacherDashboardService, {
  DashboardStats,
  Student,
  Report,
  Inquiry,
  ReportParams
} from '@/services/teacherDashboard';

// Dashboard hook
export const useDashboardStats = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        const data = await teacherDashboardService.getDashboardStats();
        setStats(data);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err : new Error('An unknown error occurred'));
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  return { stats, loading, error };
};

// Students hook
export const useStudents = (filters?: { search?: string; subject?: string }) => {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        setLoading(true);
        const data = await teacherDashboardService.getStudents(filters);
        setStudents(data);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err : new Error('An unknown error occurred'));
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, [filters?.search, filters?.subject]);

  return { students, loading, error };
};

// Student details hook
export const useStudentDetails = (id: string) => {
  const [student, setStudent] = useState<Student | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const fetchStudentDetails = async () => {
      if (!id) return;
      
      try {
        setLoading(true);
        const data = await teacherDashboardService.getStudentDetails(id);
        setStudent(data);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err : new Error('An unknown error occurred'));
      } finally {
        setLoading(false);
      }
    };

    fetchStudentDetails();
  }, [id]);

  return { student, loading, error };
};

// Reports hook
export const useReports = () => {
  const [reports, setReports] = useState<Report[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const fetchReports = async () => {
      try {
        setLoading(true);
        const data = await teacherDashboardService.getReports();
        setReports(data);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err : new Error('An unknown error occurred'));
      } finally {
        setLoading(false);
      }
    };

    fetchReports();
  }, []);

  const generateReport = async (params: ReportParams) => {
    try {
      setLoading(true);
      const newReport = await teacherDashboardService.generateReport(params);
      setReports(prev => [newReport, ...prev]);
      return newReport;
    } catch (err) {
      const error = err instanceof Error ? err : new Error('An unknown error occurred');
      setError(error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  return { reports, loading, error, generateReport };
};

// Inquiries hook
export const useInquiries = (filters?: { search?: string; status?: string }) => {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const fetchInquiries = async () => {
      try {
        setLoading(true);
        const data = await teacherDashboardService.getInquiries(filters);
        setInquiries(data);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err : new Error('An unknown error occurred'));
      } finally {
        setLoading(false);
      }
    };

    fetchInquiries();
  }, [filters?.search, filters?.status]);

  return { inquiries, loading, error };
};

// Inquiry details hook
export const useInquiryDetails = (id: string) => {
  const [inquiry, setInquiry] = useState<Inquiry | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const fetchInquiryDetails = async () => {
      if (!id) return;
      
      try {
        setLoading(true);
        const data = await teacherDashboardService.getInquiryDetails(id);
        setInquiry(data);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err : new Error('An unknown error occurred'));
      } finally {
        setLoading(false);
      }
    };

    fetchInquiryDetails();
  }, [id]);

  const replyToInquiry = async (reply: string) => {
    if (!id || !inquiry) return null;
    
    try {
      setLoading(true);
      const updatedInquiry = await teacherDashboardService.replyToInquiry(id, reply);
      setInquiry(updatedInquiry);
      return updatedInquiry;
    } catch (err) {
      const error = err instanceof Error ? err : new Error('An unknown error occurred');
      setError(error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  return { inquiry, loading, error, replyToInquiry };
};