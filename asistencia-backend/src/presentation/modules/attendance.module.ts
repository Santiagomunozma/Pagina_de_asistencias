import { Module } from "@nestjs/common";
import { ApplicationModule } from "src/core/appication/application.module";
import { AttendanceController } from "../controllers/attendance.controller";

@Module({
  imports: [ApplicationModule],
  controllers: [AttendanceController],
})
export class AttendanceModule {}
