export interface FullDataJobs {
  success: boolean;
  pagination: Pagination;
  jobs: Vacancy[];
}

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

export interface VacancyFilters {
  page: number;
  search: string;
  city: string;
  skills: string[];
}

export type VacancySpace = "office" | "remote" | "hybrid";
