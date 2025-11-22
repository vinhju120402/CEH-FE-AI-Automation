import { LucideIcon } from 'lucide-react';

export type Language = 'en' | 'vi';

export interface UserProfile {
  username: string;
  fullName: string;
  email: string;
  phone: string;
}

export interface ModuleItem {
  id: string;
  label: string;
  icon: LucideIcon;
  description?: string;
}

export interface ModuleCategory {
  id: string;
  title: string;
  items: ModuleItem[];
}