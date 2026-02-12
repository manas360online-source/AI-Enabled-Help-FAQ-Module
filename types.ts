
export interface FAQ {
  q: string;
  a: string;
}

export interface KBCategory {
  id: string;
  name: string;
  icon: string;
  faqs: FAQ[];
}

export interface KnowledgeBase {
  version: string;
  last_updated: string;
  categories: KBCategory[];
}

export type Role = 'user' | 'assistant';

export interface Message {
  role: Role;
  content: string;
  isError?: boolean;
  feedback?: boolean;
}

export interface QuickTopic {
  icon: string;
  label: string;
  query: string;
}

export interface Review {
  id: string;
  user: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Therapist {
  id: string;
  name: string;
  title: string;
  photo: string;
  specializations: string[];
  experience: number;
  languages: string[];
  fees: number;
  rating: number;
  reviewCount: number;
  isVerified: boolean;
  reviews: Review[];
  gender: 'Male' | 'Female' | 'Other';
}

export interface MoodLog {
  id: string;
  date: string;
  mood: 'Awful' | 'Sad' | 'Okay' | 'Good' | 'Great';
  note: string;
}

export interface SoundTrack {
  id: string;
  name: string;
  icon: string;
  description: string;
  duration: string;
  category: 'Nature' | 'Meditation' | 'Focus';
  url: string;
}
