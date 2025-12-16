'use client';

import { useState } from "react";
import { Calendar, Download, FileText, Filter, Loader2 } from "lucide-react";
import { useReports } from "@/hooks/useTeacherDashboard";

const reportTypes = [
  { id: "student", label: "Student Performance" },
  { id: "class", label: "Class Progress" },
  { id: "exam", label: "Exam Results" },
  { id: "subject", label: "Subject Analysis" }
];

const subjects = ["Math", "Physics", "Chemistry", "Biology", "History", "Geography", "English", "Art", "Science"];
const classes = ["Class A", "Class B", "Class C", "Class D", "Class E"];
const periods = ["Last Week", "Last Month", "Last 3 Months", "Last 6 Months", "Last Year", "Custom Range"];

export default function ReportsPage() {
  const [selectedReportType, setSelectedReportType] = useState("student");
  const [selectedSubject, setSelectedSubject] = useState("");
  const [selectedClass, setSelectedClass] = useState("");
  const [selectedPeriod, setSelectedPeriod] = useState("Last Month");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  
  // Using our API hook
  const { reports, isLoading, error, generateReport } = useReports();
  
  const handleGenerateReport = (e: React.FormEvent) => {
    e.preventDefault();
    generateReport({
      reportType: selectedReportType,
      subject: selectedSubject,
      class: selectedClass,
      period: selectedPeriod,
      startDate: selectedPeriod === "Custom Range" ? startDate : null,
      endDate: selectedPeriod === "Custom Range" ? endDate : null
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold text-[#2D2D2D]">Generate Reports</h1>
        <button className="flex items-center gap-2 px-4 py-2 bg-[#6B2D5C] text-white rounded-lg hover:bg-[#5a2650] transition-colors">
          <Download className="h-4 w-4" />
          <span>Download All</span>
        </button>
      </div>
      
      {/* Report Generator Form */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <form onSubmit={handleGenerateReport} className="space-y-6">
          {/* Report Type */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-[#2D2D2D]">Report Type</label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {reportTypes.map((type) => (
                <button
                  key={type.id}
                  type="button"
                  className={`flex items-center justify-center gap-2 p-3 rounded-lg border ${
                    selectedReportType === type.id
                      ? "border-[#6B2D5C] bg-[#F8F0F5] text-[#6B2D5C]"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                  onClick={() => setSelectedReportType(type.id)}
                >
                  <FileText className="h-4 w-4" />
                  <span>{type.label}</span>
                </button>
              ))}
            </div>
          </div>
          
          {/* Filters */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Subject */}
            <div className="space-y-2">
              <label htmlFor="subject" className="block text-sm font-medium text-[#2D2D2D]">
                Subject
              </label>
              <div className="relative">
                <select
                  id="subject"
                  className="appearance-none w-full bg-white border border-gray-300 rounded-lg px-4 py-2 pr-8 focus:outline-none focus:ring-2 focus:ring-[#6B2D5C]"
                  value={selectedSubject}
                  onChange={(e) => setSelectedSubject(e.target.value)}
                >
                  <option value="">All Subjects</option>
                  {subjects.map((subject) => (
                    <option key={subject} value={subject}>
                      {subject}
                    </option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                  <Filter className="h-4 w-4 text-gray-400" />
                </div>
              </div>
            </div>
            
            {/* Class */}
            <div className="space-y-2">
              <label htmlFor="class" className="block text-sm font-medium text-[#2D2D2D]">
                Class
              </label>
              <div className="relative">
                <select
                  id="class"
                  className="appearance-none w-full bg-white border border-gray-300 rounded-lg px-4 py-2 pr-8 focus:outline-none focus:ring-2 focus:ring-[#6B2D5C]"
                  value={selectedClass}
                  onChange={(e) => setSelectedClass(e.target.value)}
                >
                  <option value="">All Classes</option>
                  {classes.map((cls) => (
                    <option key={cls} value={cls}>
                      {cls}
                    </option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                  <Filter className="h-4 w-4 text-gray-400" />
                </div>
              </div>
            </div>
            
            {/* Time Period */}
            <div className="space-y-2">
              <label htmlFor="period" className="block text-sm font-medium text-[#2D2D2D]">
                Time Period
              </label>
              <div className="relative">
                <select
                  id="period"
                  className="appearance-none w-full bg-white border border-gray-300 rounded-lg px-4 py-2 pr-8 focus:outline-none focus:ring-2 focus:ring-[#6B2D5C]"
                  value={selectedPeriod}
                  onChange={(e) => setSelectedPeriod(e.target.value)}
                >
                  {periods.map((period) => (
                    <option key={period} value={period}>
                      {period}
                    </option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                  <Calendar className="h-4 w-4 text-gray-400" />
                </div>
              </div>
            </div>
          </div>
          
          {/* Custom Date Range */}
          {selectedPeriod === "Custom Range" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label htmlFor="startDate" className="block text-sm font-medium text-[#2D2D2D]">
                  Start Date
                </label>
                <input
                  type="date"
                  id="startDate"
                  className="w-full bg-white border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#6B2D5C]"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="endDate" className="block text-sm font-medium text-[#2D2D2D]">
                  End Date
                </label>
                <input
                  type="date"
                  id="endDate"
                  className="w-full bg-white border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#6B2D5C]"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                />
              </div>
            </div>
          )}
          
          {/* Submit Button */}
          <div className="flex justify-end">
            <button
              type="submit"
              className="px-6 py-2 bg-[#6B2D5C] text-white rounded-lg hover:bg-[#5a2650] transition-colors"
            >
              Generate Report
            </button>
          </div>
        </form>
      </div>
      
      {/* Recent Reports */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h2 className="text-xl font-semibold text-[#2D2D2D] mb-4">Recent Reports</h2>
        
        {isLoading ? (
          <div className="flex justify-center py-8">
            <Loader2 className="h-8 w-8 text-[#6B2D5C] animate-spin" />
          </div>
        ) : error ? (
          <div className="bg-red-50 text-red-600 p-4 rounded-lg">
            Failed to load reports. Please try again.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="px-4 py-3 text-left text-sm font-medium text-[#6B6B6B]">Report Name</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-[#6B6B6B]">Type</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-[#6B6B6B]">Date Generated</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-[#6B6B6B]">Actions</th>
                </tr>
              </thead>
              <tbody>
                {(reports?.length ? reports : [
                  {id: 1, name: "Math Performance Report", type: "Subject Analysis", date: "May 15, 2023", url: "#"},
                  {id: 2, name: "Class B Progress Report", type: "Class Progress", date: "April 28, 2023", url: "#"},
                  {id: 3, name: "Physics Exam Results", type: "Exam Results", date: "April 10, 2023", url: "#"}
                ]).map((report) => (
                  <tr key={report.id} className="border-b border-gray-200">
                    <td className="px-4 py-4 text-sm text-[#2D2D2D]">{report.name}</td>
                    <td className="px-4 py-4 text-sm text-[#2D2D2D]">{report.type}</td>
                    <td className="px-4 py-4 text-sm text-[#6B6B6B]">{report.date}</td>
                    <td className="px-4 py-4">
                      <button 
                        className="text-[#6B2D5C] hover:text-[#5a2650] transition-colors"
                        onClick={() => window.open(report.url, '_blank')}
                      >
                        <Download className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}