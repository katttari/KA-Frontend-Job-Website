import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { getVacancies } from "./getVacanciesThunk";
import type { RootState } from "./store";
import type { Pagination, Vacancy, VacancyFilters } from "../types/vacancy";

interface VacancyState {
  pagination: Pagination | null;
  vacancies: Vacancy[];
  filters: VacancyFilters;
  isLoading: boolean;
  error: string | null;
}

const initialState: VacancyState = {
  pagination: null,
  vacancies: [],
  filters: {
    page: 1,
    search: "",
    city: "",
    skills: ["JavaScript", "React", "Redux", "Python"],
  },
  isLoading: false,
  error: null,
};

const vacancySlice = createSlice({
  name: "vacancies",
  initialState,
  reducers: {
    setPage(state, action: PayloadAction<number>) {
      state.filters.page = action.payload;
    },

    setSearch(state, action: PayloadAction<string>) {
      state.filters.search = action.payload;
      state.filters.page = 1;
    },

    setCity(state, action: PayloadAction<string>) {
      state.filters.city = action.payload;
      state.filters.page = 1;
    },

    setSkill(state, action: PayloadAction<string>) {
      const trimmed = action.payload.trim();
      if (!trimmed) return;

      const skill = trimmed[0].toUpperCase() + trimmed.slice(1);

      if (!state.filters.skills.includes(skill)) {
        state.filters.skills.push(skill);
        state.filters.page = 1;
      }
    },

    removeSkill(state, action: PayloadAction<string>) {
      state.filters.skills = state.filters.skills.filter(
        (item) => item !== action.payload,
      );
      state.filters.page = 1;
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
      });
  },
});

export const { setPage, setSearch, setCity, setSkill, removeSkill } =
  vacancySlice.actions;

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

export const selectFilters = (state: RootState) => state.vacanciesData.filters;

export default vacancySlice.reducer;
