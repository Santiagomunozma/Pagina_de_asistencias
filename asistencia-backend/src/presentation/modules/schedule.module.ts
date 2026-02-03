import { Module } from "@nestjs/common";
import { ApplicationModule } from "src/core/appication/application.module";
import { ScheduleController } from "../controllers/schedule.controller";

@Module({
  imports: [ApplicationModule],
  controllers: [ScheduleController],
})
export class ScheduleModule {}
