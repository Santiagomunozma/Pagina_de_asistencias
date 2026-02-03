import { Module } from "@nestjs/common";
import { InfrastructureModule } from "../infrastructure/infraestructure.module";
import { CreateGroupUseCase } from "./use-cases/group/create-group.use-case";
import { GetAllGroupsUseCase } from "./use-cases/group/get-group.use-case";
import { GetGroupByIdUseCase } from "./use-cases/group/get-group-by-id.use-case";
import { UpdateGroupUseCase } from "./use-cases/group/update-group.use-case";
import { DeleteGroupUseCase } from "./use-cases/group/delete-group.use-case";
import { CreateStudentUseCase } from "./use-cases/student/create-student.use-case";
import { GetAllStudentsUseCase } from "./use-cases/student/get-students.use-case";
import { GetStudentByIdUseCase } from "./use-cases/student/get-student-by-id.use-case";
import { UpdateStudentUseCase } from "./use-cases/student/update-student.use-case";
import { DeleteStudentUseCase } from "./use-cases/student/delete-student.use-case";
import { CreateScheduleUseCase } from "./use-cases/schedule/create-schedule.use-case";
import { GetAllSchedulesUseCase } from "./use-cases/schedule/get-schedules.use-case";
import { GetScheduleByIdUseCase } from "./use-cases/schedule/get-schedule-by-id.use-case";
import { GetSchedulesByGroupUseCase } from "./use-cases/schedule/get-schedules-by-group.use-case";
import { UpdateScheduleUseCase } from "./use-cases/schedule/update-schedule.use-case";
import { DeleteScheduleUseCase } from "./use-cases/schedule/delete-schedule.use-case";
import { CreateAttendanceUseCase } from "./use-cases/attendance/create-attendance.use-case";
import { GetAllAttendancesUseCase } from "./use-cases/attendance/get-attendances.use-case";
import { GetAttendanceByIdUseCase } from "./use-cases/attendance/get-attendance-by-id.use-case";
import { GetAttendancesByScheduleDateUseCase } from "./use-cases/attendance/get-attendances-by-schedule-date.use-case";
import { UpdateAttendanceUseCase } from "./use-cases/attendance/update-attendance.use-case";
import { DeleteAttendanceUseCase } from "./use-cases/attendance/delete-attendance.use-case";

@Module({
  imports: [InfrastructureModule],
  providers: [
    CreateGroupUseCase,
    GetAllGroupsUseCase,
    GetGroupByIdUseCase,
    UpdateGroupUseCase,
    DeleteGroupUseCase,
    CreateStudentUseCase,
    GetAllStudentsUseCase,
    GetStudentByIdUseCase,
    UpdateStudentUseCase,
    DeleteStudentUseCase,
    CreateScheduleUseCase,
    GetAllSchedulesUseCase,
    GetScheduleByIdUseCase,
    GetSchedulesByGroupUseCase,
    UpdateScheduleUseCase,
    DeleteScheduleUseCase,
    CreateAttendanceUseCase,
    GetAllAttendancesUseCase,
    GetAttendanceByIdUseCase,
    GetAttendancesByScheduleDateUseCase,
    UpdateAttendanceUseCase,
    DeleteAttendanceUseCase,
  ],
  exports: [
    CreateGroupUseCase,
    GetAllGroupsUseCase,
    GetGroupByIdUseCase,
    UpdateGroupUseCase,
    DeleteGroupUseCase,
    CreateStudentUseCase,
    GetAllStudentsUseCase,
    GetStudentByIdUseCase,
    UpdateStudentUseCase,
    DeleteStudentUseCase,
    CreateScheduleUseCase,
    GetAllSchedulesUseCase,
    GetScheduleByIdUseCase,
    GetSchedulesByGroupUseCase,
    UpdateScheduleUseCase,
    DeleteScheduleUseCase,
    CreateAttendanceUseCase,
    GetAllAttendancesUseCase,
    GetAttendanceByIdUseCase,
    GetAttendancesByScheduleDateUseCase,
    UpdateAttendanceUseCase,
    DeleteAttendanceUseCase,
  ],
})
export class ApplicationModule {}
