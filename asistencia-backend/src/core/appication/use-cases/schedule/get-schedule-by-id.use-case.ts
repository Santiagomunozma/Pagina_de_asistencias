import { Inject, Injectable } from "@nestjs/common";
import { Schedule } from "src/core/domain/entities/schedule.entity";
import {
  IScheduleRepository,
  SCHEDULE_REPOSITORY,
} from "src/core/domain/interfaces/schedule.repository.interface";

@Injectable()
export class GetScheduleByIdUseCase {
  constructor(
    @Inject(SCHEDULE_REPOSITORY)
    private readonly scheduleRepository: IScheduleRepository
  ) {}

  async execute(id: string): Promise<Schedule | null> {
    return this.scheduleRepository.findById(id);
  }
}
