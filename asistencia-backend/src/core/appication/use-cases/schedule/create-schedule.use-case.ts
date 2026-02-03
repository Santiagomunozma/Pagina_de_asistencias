import { Inject, Injectable } from "@nestjs/common";
import { Schedule } from "src/core/domain/entities/schedule.entity";
import {
  IScheduleRepository,
  SCHEDULE_REPOSITORY,
} from "src/core/domain/interfaces/schedule.repository.interface";
import { CreateScheduleDto } from "../../dtos/create-schedule.dto";

@Injectable()
export class CreateScheduleUseCase {
  constructor(
    @Inject(SCHEDULE_REPOSITORY)
    private readonly scheduleRepository: IScheduleRepository
  ) {}

  async execute(dto: CreateScheduleDto): Promise<Schedule> {
    return this.scheduleRepository.create(dto);
  }
}
