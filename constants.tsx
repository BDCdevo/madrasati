
import React from 'react';
import { Stakeholder, Feature } from './types';

export const STAKEHOLDERS: Stakeholder[] = [
  {
    id: 'student',
    title: 'الطالب',
    description: 'واجهة ذكية لمتابعة الدروس، الواجبات، الدرجات والجدول الدراسي في مكان واحد.',
    icon: 'GraduationCap'
  },
  {
    id: 'teacher',
    title: 'المعلم',
    description: 'أدوات متطورة لتحضير الدروس، رصد الحضور، وتقييم أداء الطلاب بضغطة زر.',
    icon: 'Presentation'
  },
  {
    id: 'admin',
    title: 'إدارة المدرسة',
    description: 'نظام تحكم شامل لإدارة شؤون المدرسة والمالية واستخراج التقارير الدقيقة.',
    icon: 'Building'
  },
  {
    id: 'staff',
    title: 'الموظفون',
    description: 'تنظيم المهام الإدارية، شؤون الموظفين، والتواصل الداخلي الفعال.',
    icon: 'Briefcase'
  },
  {
    id: 'driver',
    title: 'السائقون',
    description: 'تتبع لحظي للحافلات المدرسي لضمان سلامة الطلاب وطمأنينة أولياء الأمور.',
    icon: 'Bus'
  }
];

export const FEATURES: Feature[] = [
  { id: '1', title: 'تواصل فوري', description: 'رسائل مباشرة وتنبيهات فورية لجميع الأطراف.' },
  { id: '2', title: 'تقارير ذكية', description: 'تحليلات بيانية دقيقة لأداء الطلاب والمدرسة.' },
  { id: '3', title: 'أمان البيانات', description: 'تشفير عالي المستوى لحماية خصوصية كافة المستخدمين.' },
  { id: '4', title: 'واجهة عصرية', description: 'تجربة مستخدم سهلة وبسيطة على كافة الأجهزة.' }
];

export const ICONS: Record<string, React.ReactNode> = {
  GraduationCap: (
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.599 9.084a1 1 0 0 0-.01 1.838l8.571 3.911a2 2 0 0 0 1.66 0l8.6-3.911Z"/><path d="M4.5 12.103V16.5a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-4.397"/><path d="M12 14v4"/><path d="M12 21v2"/><path d="m18 21 2 2"/><path d="m6 21-2 2"/></svg>
  ),
  Presentation: (
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
  ),
  Building: (
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M8 10h.01"/><path d="M16 10h.01"/><path d="M8 14h.01"/><path d="M16 14h.01"/></svg>
  ),
  Briefcase: (
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
  ),
  Bus: (
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 6v6"/><path d="M15 6v6"/><path d="M2 12h19.6"/><path d="M18 18h3s1-1 1-4V7a3 3 0 0 0-3-3H5a3 3 0 0 0-3 3v7c0 3 1 4 1 4h3"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></svg>
  )
};
