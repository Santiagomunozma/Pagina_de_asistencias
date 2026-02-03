import { Inject, Injectable } from "@nestjs/common";
import {
  IGroupRepository,
  GROUP_REPOSITORY,
} from "src/core/domain/interfaces/group.repository.interface";

@Injectable()
export class DeleteGroupUseCase {
  constructor(
    @Inject(GROUP_REPOSITORY)
    private readonly groupRepository: IGroupRepository
  ) {}

  async execute(id: string): Promise<boolean> {
    return this.groupRepository.delete(id);
  }
}
