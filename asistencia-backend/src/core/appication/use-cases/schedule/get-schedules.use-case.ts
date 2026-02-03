import { Inject, Injectable } from "@nestjs/common";
import { Schedule } from "src/core/domain/entities/schedule.entity";
import {
  IScheduleRepository,
  SCHEDULE_REPOSITORY,
} from "src/core/domain/interfaces/schedule.repository.interface";

@Injectable()
export class GetAllSchedulesUseCase {
  constructor(
    @Inject(SCHEDULE_REPOSITORY)
    private readonly scheduleRepository: IScheduleRepository
  ) {}

  async execute(): Promise<Schedule[]> {
    return this.scheduleRepository.findAll();
  }
}
