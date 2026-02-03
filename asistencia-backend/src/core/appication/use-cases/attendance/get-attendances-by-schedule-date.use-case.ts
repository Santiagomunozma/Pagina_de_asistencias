import { Inject, Injectable } from "@nestjs/common";
import { Attendance } from "src/core/domain/entities/attendance.entity";
import {
  IAttendanceRepository,
  ATTENDANCE_REPOSITORY,
} from "src/core/domain/interfaces/attendance.repository.interface";

@Injectable()
export class GetAttendancesByScheduleDateUseCase {
  constructor(
    @Inject(ATTENDANCE_REPOSITORY)
    private readonly attendanceRepository: IAttendanceRepository
  ) {}

  async execute(scheduleId: string, date: Date): Promise<Attendance[]> {
    return this.attendanceRepository.findByScheduleAndDate(scheduleId, date);
  }
}
