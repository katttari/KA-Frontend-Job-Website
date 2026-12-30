export interface Pagination {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export interface Vacancy {
  id: number;
  company_name: string;
  name: string;
  city: string;
  salary: string;
  published_at: string;
  short_description: string;
  space: VacancySpace;
  skills: string;
  experience: string;
}

export interface VacancyById extends Vacancy {
  description: string;
  about_company: string;
}

export type VacancySpace = "office" | "remote" | "hybrid";

export interface VacancyFilters {
  page: number;
  search: string;
  city: string;
  skills: string[];
}

export const DEFAULT_SKILLS = ["JavaScript", "React", "Redux", "Python"];
