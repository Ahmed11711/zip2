// 'use client';

// import React, { useState, useEffect } from 'react';
// import { 
//   Plus, 
//   FileText, 
//   BarChart3, 
//   Users, 
//   Clock, 
//   Target,
//   BookOpen,
//   TrendingUp,
//   CheckCircle,
//   AlertCircle
// } from 'lucide-react';
// import { useRouter } from 'next/navigation';

// // ==========================================
// // DATA ENTRY DASHBOARD OVERVIEW
// // ==========================================

// const OverviewPage = () => {
//   const router = useRouter();
//   const [stats, setStats] = useState({
//     totalExams: 0,
//     totalQuestions: 0,
//     totalPoints: 0,
//     averageDuration: 0
//   });

//   // Load stats from localStorage (test mode)
//   useEffect(() => {
//     try {
//       const savedExams = localStorage.getItem('saved_exams');
//       if (savedExams) {
//         const exams = JSON.parse(savedExams);
//         const totalQuestions = exams.reduce((sum: number, exam: any) => sum + (exam.totalQuestions || 0), 0);
//         const totalPoints = exams.reduce((sum: number, exam: any) => sum + (exam.totalPoints || 0), 0);
//         const averageDuration = exams.length > 0 
//           ? Math.round(exams.reduce((sum: number, exam: any) => sum + (exam.duration || 0), 0) / exams.length)
//           : 0;

//         setStats({
//           totalExams: exams.length,
//           totalQuestions,
//           totalPoints,
//           averageDuration
//         });
//       }
//     } catch (error) {
//       console.error('Error loading stats:', error);
//     }
//   }, []);

//   const quickActions = [
//     {
//       title: 'إنشاء امتحان جديد',
//       description: 'ابدأ بإنشاء امتحان جديد مع أنواع مختلفة من الأسئلة',
//       icon: Plus,
//       color: 'bg-blue-500',
//       href: '/dashboard/data-entry'
//     },
//     {
//       title: 'عرض الامتحانات',
//       description: 'عرض وإدارة جميع الامتحانات المحفوظة',
//       icon: FileText,
//       color: 'bg-green-500',
//       href: '/dashboard/data-entry/exams'
//     },
//     {
//       title: 'تحليل الأداء',
//       description: 'عرض إحصائيات وتقارير الأداء (قريباً)',
//       icon: BarChart3,
//       color: 'bg-purple-500',
//       href: '#'
//     },
//     {
//       title: 'إدارة الطلاب',
//       description: 'إدارة قوائم الطلاب والمجموعات (قريباً)',
//       icon: Users,
//       color: 'bg-orange-500',
//       href: '#'
//     }
//   ];

//   const features = [
//     {
//       icon: FileText,
//       title: 'أسئلة متعددة الخيارات',
//       description: 'إنشاء أسئلة اختيار من متعدد مع إجابات متعددة'
//     },
//     {
//       icon: BookOpen,
//       title: 'أسئلة مقالية',
//       description: 'أسئلة تتطلب إجابة نصية مفصلة من الطالب'
//     },
//     {
//       icon: BarChart3,
//       title: 'أسئلة بيانية',
//       description: 'أسئلة تعتمد على الرسوم البيانية والتحليل البصري'
//     },
//     {
//       icon: Target,
//       title: 'تسجيل صوتي',
//       description: 'أسئلة تتطلب إجابة صوتية مسجلة من الطالب'
//     }
//   ];

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100" dir="rtl">
//       {/* Header */}
//       <header className="bg-white shadow-sm border-b border-gray-200">
//         <div className="max-w-7xl mx-auto px-6 py-4">
//           <div className="flex items-center justify-between">
//             <div>
//               <h1 className="text-3xl font-bold text-gray-900">لوحة تحكم إدارة البيانات</h1>
//               <p className="text-gray-600 mt-1">مرحباً بك في نظام إدارة الامتحانات الإلكترونية</p>
//             </div>
            
//             <button
//               onClick={() => router.push('/dashboard/data-entry')}
//               className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center"
//             >
//               <Plus className="ml-2" size={20} />
//               إنشاء امتحان جديد
//             </button>
//           </div>
//         </div>
//       </header>

//       <main className="max-w-7xl mx-auto px-6 py-8">
//         {/* Stats Cards */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
//           <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
//             <div className="flex items-center">
//               <div className="p-3 bg-blue-100 rounded-lg">
//                 <FileText className="text-blue-600" size={24} />
//               </div>
//               <div className="mr-4">
//                 <p className="text-sm font-medium text-gray-600">إجمالي الامتحانات</p>
//                 <p className="text-2xl font-bold text-gray-900">{stats.totalExams}</p>
//               </div>
//             </div>
//           </div>

//           <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
//             <div className="flex items-center">
//               <div className="p-3 bg-green-100 rounded-lg">
//                 <BookOpen className="text-green-600" size={24} />
//               </div>
//               <div className="mr-4">
//                 <p className="text-sm font-medium text-gray-600">إجمالي الأسئلة</p>
//                 <p className="text-2xl font-bold text-gray-900">{stats.totalQuestions}</p>
//               </div>
//             </div>
//           </div>

//           <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
//             <div className="flex items-center">
//               <div className="p-3 bg-purple-100 rounded-lg">
//                 <Target className="text-purple-600" size={24} />
//               </div>
//               <div className="mr-4">
//                 <p className="text-sm font-medium text-gray-600">إجمالي النقاط</p>
//                 <p className="text-2xl font-bold text-gray-900">{stats.totalPoints}</p>
//               </div>
//             </div>
//           </div>

//           <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
//             <div className="flex items-center">
//               <div className="p-3 bg-orange-100 rounded-lg">
//                 <Clock className="text-orange-600" size={24} />
//               </div>
//               <div className="mr-4">
//                 <p className="text-sm font-medium text-gray-600">متوسط المدة</p>
//                 <p className="text-2xl font-bold text-gray-900">{stats.averageDuration} دقيقة</p>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Quick Actions */}
//         <div className="mb-8">
//           <h2 className="text-xl font-semibold text-gray-900 mb-6">الإجراءات السريعة</h2>
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//             {quickActions.map((action, index) => {
//               const Icon = action.icon;
//               return (
//                 <button
//                   key={index}
//                   onClick={() => router.push(action.href)}
//                   className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow text-right group"
//                 >
//                   <div className={`w-12 h-12 ${action.color} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
//                     <Icon className="text-white" size={24} />
//                   </div>
//                   <h3 className="font-semibold text-gray-900 mb-2">{action.title}</h3>
//                   <p className="text-sm text-gray-600">{action.description}</p>
//                 </button>
//               );
//             })}
//           </div>
//         </div>

//         {/* Features */}
//         <div className="mb-8">
//           <h2 className="text-xl font-semibold text-gray-900 mb-6">الميزات المتاحة</h2>
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//             {features.map((feature, index) => {
//               const Icon = feature.icon;
//               return (
//                 <div key={index} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
//                   <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mb-4">
//                     <Icon className="text-gray-600" size={24} />
//                   </div>
//                   <h3 className="font-semibold text-gray-900 mb-2">{feature.title}</h3>
//                   <p className="text-sm text-gray-600">{feature.description}</p>
//                 </div>
//               );
//             })}
//           </div>
//         </div>

//         {/* API Implementation Notice */}
//         <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6">
//           <div className="flex items-start">
//             <div className="flex-shrink-0">
//               <AlertCircle className="text-yellow-600" size={24} />
//             </div>
//             <div className="mr-3">
//               <h4 className="text-yellow-800 font-semibold mb-2">وضع الاختبار الحالي</h4>
//               <p className="text-yellow-700 text-sm mb-3">
//                 النظام يعمل حالياً في وضع الاختبار باستخدام localStorage. 
//                 جميع البيانات محفوظة محلياً في المتصفح.
//               </p>
//               <div className="text-yellow-700 text-sm">
//                 <p className="font-medium mb-2">عند إعداد API الخاص بك، ستحتاج إلى:</p>
//                 <ul className="space-y-1 mr-4">
//                   <li>• استبدال localStorage بـ API calls في جميع المكونات</li>
//                   <li>• إضافة نظام authentication</li>
//                   <li>• إعداد قاعدة البيانات</li>
//                   <li>• إضافة error handling محسن</li>
//                   <li>• إضافة real-time updates</li>
//                 </ul>
//               </div>
//             </div>
//           </div>
//         </div>
//       </main>
//     </div>
//   );
// };

// export default OverviewPage;
