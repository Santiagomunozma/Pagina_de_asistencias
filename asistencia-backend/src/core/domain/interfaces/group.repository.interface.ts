import { Group } from "../entities/group.entity";

// Este 'Token' lo usaremos para la Inyección de Dependencias
export const GROUP_REPOSITORY = "GROUP_REPOSITORY";

export interface IGroupRepository {
  create(data: { name: string; room?: string }): Promise<Group>;
  findAll(): Promise<Group[]>;
  findById(id: string): Promise<Group | null>;
  update(id: string, data: Partial<Group>): Promise<Group | null>;
  delete(id: string): Promise<boolean>;
}
