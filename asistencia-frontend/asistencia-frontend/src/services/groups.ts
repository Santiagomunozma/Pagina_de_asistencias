import { api } from "./api";
import type { CreateGroupDto, Group, UpdateGroupDto } from "../types";

export const groupsService = {
  list: () => api.get<Group[]>("/groups"),
  get: (id: string) => api.get<Group>(`/groups/${id}`),
  create: (payload: CreateGroupDto) => api.post<Group, CreateGroupDto>("/groups", payload),
  update: (id: string, payload: UpdateGroupDto) =>
    api.patch<Group, UpdateGroupDto>(`/groups/${id}`, payload),
  remove: (id: string) => api.delete<{ success: boolean }>(`/groups/${id}`),
};
