import { Inject, Injectable } from "@nestjs/common";
import {
  IAttendanceRepository,
  ATTENDANCE_REPOSITORY,
} from "src/core/domain/interfaces/attendance.repository.interface";

@Injectable()
export class DeleteAttendanceUseCase {
  constructor(
    @Inject(ATTENDANCE_REPOSITORY)
    private readonly attendanceRepository: IAttendanceRepository
  ) {}

  async execute(id: string): Promise<boolean> {
    return this.attendanceRepository.delete(id);
  }
}
