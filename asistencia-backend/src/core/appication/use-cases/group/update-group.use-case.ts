import { Inject, Injectable } from "@nestjs/common";
import { Group } from "src/core/domain/entities/group.entity";
import {
  IGroupRepository,
  GROUP_REPOSITORY,
} from "src/core/domain/interfaces/group.repository.interface";

@Injectable()
export class UpdateGroupUseCase {
  constructor(
    @Inject(GROUP_REPOSITORY)
    private readonly groupRepository: IGroupRepository
  ) {}

  async execute(id: string, data: Partial<Group>): Promise<Group | null> {
    return this.groupRepository.update(id, data);
  }
}
