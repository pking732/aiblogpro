export interface Service {
  id: number;
  title: string;
  description: string;
  price: string;
  features: string[];
  icon?: string;
}

export interface PortfolioItem {
  id: number;
  title: string;
  description: string;
  image?: string;
  category: string;
  results?: string[];
  link?: string;
}

export interface ContactFormData {
  name: string;
  phone: string;
  email: string;
  message?: string;
  service?: string;
}

export interface Review {
  id: number;
  author: string;
  position?: string;
  company?: string;
  text: string;
  rating: number;
  avatar?: string;
}
