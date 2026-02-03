import { Inject, Injectable } from "@nestjs/common";
import { Group } from "src/core/domain/entities/group.entity";
import {
  IGroupRepository,
  GROUP_REPOSITORY,
} from "src/core/domain/interfaces/group.repository.interface";
import { CreateGroupDto } from "../../dtos/create-group.dto";

@Injectable()
export class CreateGroupUseCase {
  constructor(
    @Inject(GROUP_REPOSITORY) // Inyectamos la Interfaz, no la implementación
    private readonly groupRepository: IGroupRepository
  ) {}

  async execute(dto: CreateGroupDto): Promise<Group> {
    // (Aquí podrías añadir lógica, ej. verificar si el nombre ya existe)
    return this.groupRepository.create(dto);
  }
}
