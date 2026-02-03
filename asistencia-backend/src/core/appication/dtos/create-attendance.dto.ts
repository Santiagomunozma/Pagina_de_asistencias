import { IsDateString, IsEnum, IsNotEmpty, IsUUID } from "class-validator";
import { AttendanceStatus } from "src/core/domain/entities/attendance.entity";

export class CreateAttendanceDto {
  @IsDateString()
  @IsNotEmpty()
  date!: string;

  @IsEnum(AttendanceStatus)
  status!: AttendanceStatus;

  @IsUUID()
  @IsNotEmpty()
  studentId!: string;

  @IsUUID()
  @IsNotEmpty()
  scheduleId!: string;
}
