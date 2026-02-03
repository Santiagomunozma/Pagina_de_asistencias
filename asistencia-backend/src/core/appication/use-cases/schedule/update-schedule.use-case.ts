import { Inject, Injectable } from "@nestjs/common";
import { Schedule } from "src/core/domain/entities/schedule.entity";
import {
  IScheduleRepository,
  SCHEDULE_REPOSITORY,
} from "src/core/domain/interfaces/schedule.repository.interface";

@Injectable()
export class UpdateScheduleUseCase {
  constructor(
    @Inject(SCHEDULE_REPOSITORY)
    private readonly scheduleRepository: IScheduleRepository
  ) {}

  async execute(id: string, data: Partial<Schedule>): Promise<Schedule | null> {
    return this.scheduleRepository.update(id, data);
  }
}
