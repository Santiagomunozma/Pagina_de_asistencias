import { Module } from "@nestjs/common";
import { ApplicationModule } from "src/core/appication/application.module";
import { GroupController } from "../controllers/group.controller";

@Module({
  imports: [ApplicationModule],
  controllers: [GroupController],
})
export class GroupModule {}
