import { Inject, Injectable } from "@nestjs/common";
import { Attendance } from "src/core/domain/entities/attendance.entity";
import {
  IAttendanceRepository,
  ATTENDANCE_REPOSITORY,
} from "src/core/domain/interfaces/attendance.repository.interface";
import { UpdateAttendanceDto } from "../../dtos/update-attendance.dto";

@Injectable()
export class UpdateAttendanceUseCase {
  constructor(
    @Inject(ATTENDANCE_REPOSITORY)
    private readonly attendanceRepository: IAttendanceRepository
  ) {}

  async execute(id: string, data: UpdateAttendanceDto): Promise<Attendance | null> {
    const payload: Partial<Attendance> = {};
    if (data.date) {
      payload.date = new Date(data.date);
    }
    if (data.status) {
      payload.status = data.status;
    }
    if (data.studentId) {
      payload.studentId = data.studentId;
    }
    if (data.scheduleId) {
      payload.scheduleId = data.scheduleId;
    }
    return this.attendanceRepository.update(id, payload);
  }
}
