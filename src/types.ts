export interface ProjectProps {
  id: string;
  title: string;
  shortDesc: string;
  longDesc: string;
  category: string;
  impactMetrics: string;
  image: string;
  iconName: string;
}

export interface ImpactMetric {
  id: string;
  value: string;
  label: string;
  description: string;
  iconName: string;
}

export interface GalleryItem {
  id: string;
  url: string;
  title: string;
  category: string;
}

export interface VolunteerFormData {
  fullName: string;
  email: string;
  phone: string;
  profession: string;
  interests: string[];
  motivation: string;
}

export interface DonationFormData {
  amount: number;
  customAmount: string;
  fullName: string;
  email: string;
  purpose: string;
  notes: string;
}
