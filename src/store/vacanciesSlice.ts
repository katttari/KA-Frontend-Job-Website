import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { getVacancies, type GetVacanciesParams } from "./getVacanciesThunk";
import type { Pagination, Vacancy } from "../types/types";
import type { RootState } from "./store";

interface VacancyState {
  pagination: Pagination | null;
  vacancies: Vacancy[];
  filters: GetVacanciesParams;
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

    setSkills(state, action: PayloadAction<{ value: string }>) {
      if (!state.filters.skills) {
        state.filters.skills = [];
      }

      const skill =
        action.payload.value[0].toUpperCase() + action.payload.value.slice(1);

      if (!state.filters.skills.includes(skill)) {
        state.filters.skills.push(skill);
        state.filters.page = 1;
      }
    },

    removeSkills(state, action: PayloadAction<{ value: string }>) {
      if (!state.filters.skills) {
        state.filters.skills = [];
      }

      state.filters.skills = state.filters.skills.filter(
        (item) => item !== action.payload.value,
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

export const { setPage, setSearch, setCity, setSkills, removeSkills } =
  vacancySlice.actions;

export const selectVacanciesData = (state: RootState) => state.vacanciesData;

export const selectSkills = (state: RootState) =>
  state.vacanciesData.filters.skills;

export const selectCity = (state: RootState) =>
  state.vacanciesData.filters.city;

export default vacancySlice.reducer;
