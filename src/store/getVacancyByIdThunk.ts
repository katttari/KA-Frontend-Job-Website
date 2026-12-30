import { createAsyncThunk } from "@reduxjs/toolkit";
import type { VacancyById } from "../types/vacancy";

interface VacancySuccessResponse {
  success: true;
  job: VacancyById;
}

interface VacancyErrorResponse {
  success: false;
  error: string;
  message: string;
}

type DataByIdJob = VacancySuccessResponse | VacancyErrorResponse;

export const getVacancyById = createAsyncThunk<
  VacancyById,
  string,
  { rejectValue: string }
>("vacancies/getVacancyById", async (id, { rejectWithValue }) => {
  try {
    const response = await fetch(
      `https://kata-jobs.onrender.com/api/jobs/${id}`,
    );

    const data: DataByIdJob = await response.json();

    if (!data.success) {
      return rejectWithValue(data.error);
    }

    if (!response.ok) {
      throw new Error("Ошибка сервера при загрузке вакансии");
    }

    return data.job;
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Неизвестная ошибка";

    return rejectWithValue(errorMessage);
  }
});
