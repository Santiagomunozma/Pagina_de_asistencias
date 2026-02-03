import type { AttendanceStatus as PrismaAttendanceStatus } from "@prisma/client";
export { AttendanceStatus } from "@prisma/client";

export class Attendance {
  id!: string;
  date!: Date;
  status!: PrismaAttendanceStatus;
  studentId!: string;
  scheduleId!: string;
  createdAt!: Date;
  updatedAt!: Date;

  constructor(partial: Partial<Attendance>) {
    Object.assign(this, partial);
  }
}
