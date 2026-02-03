import { Attendance } from "../entities/attendance.entity";

export const ATTENDANCE_REPOSITORY = "ATTENDANCE_REPOSITORY";

export interface IAttendanceRepository {
  create(data: {
    date: Date;
    status: Attendance["status"];
    studentId: string;
    scheduleId: string;
  }): Promise<Attendance>;
  findAll(): Promise<Attendance[]>;
  findById(id: string): Promise<Attendance | null>;
  findByScheduleAndDate(scheduleId: string, date: Date): Promise<Attendance[]>;
  update(id: string, data: Partial<Attendance>): Promise<Attendance | null>;
  delete(id: string): Promise<boolean>;
}
