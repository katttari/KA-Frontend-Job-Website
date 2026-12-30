import { createAsyncThunk } from "@reduxjs/toolkit";
import type { Pagination, Vacancy } from "../types/vacancy";

export interface VacanciesResponse {
  pagination: Pagination;
  jobs: Vacancy[];
}

export interface GetVacanciesParams {
  page?: number;
  search?: string;
  city?: string;
  skills?: string[];
}

export interface FullDataJobs extends VacanciesResponse {
  success: boolean;
}

export const getVacancies = createAsyncThunk<
  VacanciesResponse,
  GetVacanciesParams | undefined,
  { rejectValue: string }
>("vacancies/getVacancies", async (params = {}, { rejectWithValue }) => {
  try {
    const searchParams = new URLSearchParams();

    if (params?.page) {
      searchParams.set("page", String(params.page));
    }

    if (params?.search && params.search.trim()) {
      searchParams.set("search", params.search.trim());
    }

    if (params?.city) {
      searchParams.set("city", params.city);
    }

    if (params?.skills && params.skills.length > 0) {
      searchParams.set("skills", params.skills.join(","));
    }

    const queryString = searchParams.toString();
    const url = queryString
      ? `https://kata-jobs.onrender.com/api/jobs?${queryString}`
      : "https://kata-jobs.onrender.com/api/jobs";

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Ошибка сервера при загрузке данных");
    }

    const fullData: FullDataJobs = await response.json();

    return {
      pagination: fullData.pagination,
      jobs: fullData.jobs,
    };
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Неизвестная ошибка";

    return rejectWithValue(errorMessage);
  }
});
