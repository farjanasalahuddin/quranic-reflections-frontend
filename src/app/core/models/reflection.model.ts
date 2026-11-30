import { Surah } from "./surah.model";

export interface Reflection {
  id?: string;
  reflection: string;
  surah_id: number;
  ayah_id: number;
  created_by_id: number;
  createdTimestamp?: Date;
  updatedTimestamp?: Date;
  liked_by_me: boolean;
  like_count: number;
  highlight_text: string;
  tags: string[];
  status: string;
  reviewed_by: string;
}

export interface ReflectionWithSurah extends Reflection {
  surah?: Surah;
}

export interface ReflectionResponse {
  items: any[];
  page: number;
  size: number;
  total: number;
}

export interface ReflectionReport {
  reflection_id: string;
  reports: number;
  reasons: string[];
  last_reported_at: string;
  notes: string[];
  reflection: Partial<Reflection> & {
    author?: { id: string; username: string };
  };
  ayah?: {
  surah_name?: string;
  arabic_text?: string;
  eng_translation?: string;
  }
}

export interface ReflectionReportResponse {
  page: number;
  size: number;
  total: number;
  items: ReflectionReport[];
}
