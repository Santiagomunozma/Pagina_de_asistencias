import { api } from "./api";
import type { CreateScheduleDto, Schedule, UpdateScheduleDto } from "../types";

export const schedulesService = {
  list: (groupId?: string) =>
    api.get<Schedule[]>(groupId ? `/schedules?groupId=${groupId}` : "/schedules"),
  get: (id: string) => api.get<Schedule>(`/schedules/${id}`),
  create: (payload: CreateScheduleDto) =>
    api.post<Schedule, CreateScheduleDto>("/schedules", payload),
  update: (id: string, payload: UpdateScheduleDto) =>
    api.patch<Schedule, UpdateScheduleDto>(`/schedules/${id}`, payload),
  remove: (id: string) => api.delete<{ success: boolean }>(`/schedules/${id}`),
};
