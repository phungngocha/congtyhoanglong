export type PageId = 'home' | 'services' | 'projects_careers';

export type Language = 'vi' | 'en';

export interface InquiryFormData {
  fullName: string;
  phoneNumber: string;
  email: string;
  content: string;
}

export interface CareerApplication {
  jobId: string;
  jobTitle: string;
  fullName: string;
  phoneNumber: string;
  email: string;
  resumeUrl?: string;
  message?: string;
}

export interface StrategicPillar {
  id: string;
  titleVi: string;
  titleEn: string;
  descriptionVi: string;
  descriptionEn: string;
  icon: string;
  bulletsVi?: string[];
  bulletsEn?: string[];
}

export interface MetricCard {
  titleVi: string;
  titleEn: string;
  value: string;
  descriptionVi: string;
  descriptionEn: string;
  icon: string;
}

export interface FactoryDetails {
  id: string;
  nameVi: string;
  nameEn: string;
  image: string;
  tag: string;
  specsVi: string;
  specsEn: string;
  descriptionVi: string;
  descriptionEn: string;
}

export interface CareerJob {
  id: string;
  titleVi: string;
  titleEn: string;
  tagVi: string;
  tagEn: string;
  tagStyle: string;
  descriptionVi: string;
  descriptionEn: string;
  icon: string;
}
