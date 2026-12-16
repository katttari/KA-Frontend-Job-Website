import { createAsyncThunk } from "@reduxjs/toolkit";
import type { FullDataJobs, Pagination, Vacancy } from "../types/types";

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

export const getVacancies = createAsyncThunk<
  VacanciesResponse,
  GetVacanciesParams | undefined,
  { rejectValue: string }
>("vacancies/getVacancies", async (params = {}, { rejectWithValue }) => {
  try {
    const searchParams = new URLSearchParams();

    if (params?.page) {
      searchParams.set("page", String(params.page));
      console.log('searchParams: "page"', searchParams.get("page"));
    }

    if (params?.search && params.search.trim()) {
      searchParams.set("search", params.search.trim());
      console.log('searchParams: "search"', searchParams.get("search"));
    }

    if (params?.city && params.city !== "all") {
      searchParams.set("city", params.city);
      console.log('searchParams: "city"', searchParams.get("city"));
    }

    if (params?.skills && params.skills.length > 0) {
      searchParams.set("skills", params.skills.join(","));
      console.log('searchParams: "skills"', searchParams.getAll("skills"));
    }

    const queryString = searchParams.toString();
    const url = queryString
      ? `https://kata-jobs.onrender.com/api/jobs?${queryString}`
      : "https://kata-jobs.onrender.com/api/jobs";

    const response = await fetch(url);

    // const response = await fetch("https://kata-jobs.onrender.com/api/jobs");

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
