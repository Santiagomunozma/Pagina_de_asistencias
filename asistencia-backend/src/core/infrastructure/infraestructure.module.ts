import { Module } from "@nestjs/common";
import { PrismaService } from "./persistence/prisma/prisma.service";
import { GroupPrismaRepository } from "./persistence/repositories/group.prisma.repository";
import { StudentPrismaRepository } from "./persistence/repositories/student.prisma.repository";
import { SchedulePrismaRepository } from "./persistence/repositories/schedule.prisma.repository";
import { AttendancePrismaRepository } from "./persistence/repositories/attendance.prisma.repository";
import { GROUP_REPOSITORY } from "../domain/interfaces/group.repository.interface";
import { STUDENT_REPOSITORY } from "../domain/interfaces/student.repository.interface";
import { SCHEDULE_REPOSITORY } from "../domain/interfaces/schedule.repository.interface";
import { ATTENDANCE_REPOSITORY } from "../domain/interfaces/attendance.repository.interface";

@Module({
  providers: [
    PrismaService,
    { provide: GROUP_REPOSITORY, useClass: GroupPrismaRepository },
    { provide: STUDENT_REPOSITORY, useClass: StudentPrismaRepository },
    { provide: SCHEDULE_REPOSITORY, useClass: SchedulePrismaRepository },
    { provide: ATTENDANCE_REPOSITORY, useClass: AttendancePrismaRepository },
  ],
  exports: [
    PrismaService,
    GROUP_REPOSITORY,
    STUDENT_REPOSITORY,
    SCHEDULE_REPOSITORY,
    ATTENDANCE_REPOSITORY,
  ],
})
export class InfrastructureModule {}
