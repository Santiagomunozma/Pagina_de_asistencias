import { Inject, Injectable } from "@nestjs/common";
import { Group } from "src/core/domain/entities/group.entity";
import {
  IGroupRepository,
  GROUP_REPOSITORY,
} from "src/core/domain/interfaces/group.repository.interface";

@Injectable()
export class GetGroupByIdUseCase {
  constructor(
    @Inject(GROUP_REPOSITORY)
    private readonly groupRepository: IGroupRepository
  ) {}

  async execute(id: string): Promise<Group | null> {
    return this.groupRepository.findById(id);
  }
}
