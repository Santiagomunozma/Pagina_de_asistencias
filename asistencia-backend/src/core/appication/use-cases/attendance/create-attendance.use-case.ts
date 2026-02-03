import { Inject, Injectable } from "@nestjs/common";
import { Attendance } from "src/core/domain/entities/attendance.entity";
import {
  IAttendanceRepository,
  ATTENDANCE_REPOSITORY,
} from "src/core/domain/interfaces/attendance.repository.interface";
import { CreateAttendanceDto } from "../../dtos/create-attendance.dto";

@Injectable()
export class CreateAttendanceUseCase {
  constructor(
    @Inject(ATTENDANCE_REPOSITORY)
    private readonly attendanceRepository: IAttendanceRepository
  ) {}

  async execute(dto: CreateAttendanceDto): Promise<Attendance> {
    return this.attendanceRepository.create({
      ...dto,
      date: new Date(dto.date),
    });
  }
}
