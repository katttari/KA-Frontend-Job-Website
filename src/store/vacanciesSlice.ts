import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { getVacancies } from "./getVacanciesThunk";
import type { RootState } from "./store";
import {
  DEFAULT_SKILLS,
  type Pagination,
  type Vacancy,
  type VacancyById,
  type VacancyFilters,
} from "../types/vacancy";
import { getVacancyById } from "./getVacancyByIdThunk";

interface VacancyState {
  pagination: Pagination | null;
  vacancies: Vacancy[];
  filters: VacancyFilters;
  isLoading: boolean;
  error: string | null;

  selectedVacancy: VacancyById | null;
  isVacancyLoading: boolean;
  vacancyError: string | null;
}

const initialState: VacancyState = {
  pagination: null,
  vacancies: [],
  filters: {
    page: 1,
    search: "",
    city: "",
    skills: DEFAULT_SKILLS,
  },
  isLoading: false,
  error: null,

  selectedVacancy: null,
  isVacancyLoading: false,
  vacancyError: null,
};

const vacancySlice = createSlice({
  name: "vacancies",
  initialState,
  reducers: {
    setFilters(state, action: PayloadAction<VacancyFilters>) {
      state.filters = action.payload;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(getVacancies.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })

      .addCase(getVacancies.fulfilled, (state, action) => {
        state.isLoading = false;
        state.pagination = action.payload.pagination;
        state.vacancies = action.payload.jobs;
      })

      .addCase(getVacancies.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload ?? "Ошибка запроса данных";
      })

      .addCase(getVacancyById.pending, (state) => {
        state.isVacancyLoading = true;
        state.selectedVacancy = null;
        state.vacancyError = null;
      })

      .addCase(getVacancyById.fulfilled, (state, action) => {
        state.isVacancyLoading = false;
        state.selectedVacancy = action.payload;
      })

      .addCase(getVacancyById.rejected, (state, action) => {
        state.isVacancyLoading = false;
        state.vacancyError = action.payload ?? "Ошибка запроса данных";
      });
  },
});

export const { setFilters } = vacancySlice.actions;

export const selectVacancies = (state: RootState) =>
  state.vacanciesData.vacancies;

export const selectPagination = (state: RootState) =>
  state.vacanciesData.pagination;

export const selectIsLoading = (state: RootState) =>
  state.vacanciesData.isLoading;

export const selectError = (state: RootState) => state.vacanciesData.error;

export const selectSkills = (state: RootState) =>
  state.vacanciesData.filters.skills;

export const selectCity = (state: RootState) =>
  state.vacanciesData.filters.city;

export const selectSelectedVacancy = (state: RootState) =>
  state.vacanciesData.selectedVacancy;

export const selectIsVacancyLoading = (state: RootState) =>
  state.vacanciesData.isVacancyLoading;

export const selectVacancyError = (state: RootState) =>
  state.vacanciesData.vacancyError;

export default vacancySlice.reducer;
