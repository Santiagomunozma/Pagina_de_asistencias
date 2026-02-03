import { api } from "./api";
import type { Attendance, CreateAttendanceDto, UpdateAttendanceDto } from "../types";

export const attendancesService = {
  list: (scheduleId?: string, date?: string) => {
    if (scheduleId && date) {
      const params = new URLSearchParams({ scheduleId, date });
      return api.get<Attendance[]>(`/attendances?${params.toString()}`);
    }
    return api.get<Attendance[]>("/attendances");
  },
  get: (id: string) => api.get<Attendance>(`/attendances/${id}`),
  create: (payload: CreateAttendanceDto) =>
    api.post<Attendance, CreateAttendanceDto>("/attendances", payload),
  update: (id: string, payload: UpdateAttendanceDto) =>
    api.patch<Attendance, UpdateAttendanceDto>(`/attendances/${id}`, payload),
  remove: (id: string) => api.delete<{ success: boolean }>(`/attendances/${id}`),
};
