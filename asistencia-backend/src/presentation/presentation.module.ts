import { Module } from "@nestjs/common";
import { GroupModule } from "./modules/group.module";
import { StudentModule } from "./modules/student.module";
import { ScheduleModule } from "./modules/schedule.module";
import { AttendanceModule } from "./modules/attendance.module";

@Module({
  imports: [GroupModule, StudentModule, ScheduleModule, AttendanceModule],
})
export class PresentationModule {}
