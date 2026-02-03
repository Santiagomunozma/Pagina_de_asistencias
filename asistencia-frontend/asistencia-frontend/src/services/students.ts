import { api } from "./api";
import type { CreateStudentDto, Student, UpdateStudentDto } from "../types";

export const studentsService = {
  list: () => api.get<Student[]>("/students"),
  get: (id: string) => api.get<Student>(`/students/${id}`),
  create: (payload: CreateStudentDto) =>
    api.post<Student, CreateStudentDto>("/students", payload),
  update: (id: string, payload: UpdateStudentDto) =>
    api.patch<Student, UpdateStudentDto>(`/students/${id}`, payload),
  remove: (id: string) => api.delete<{ success: boolean }>(`/students/${id}`),
};
