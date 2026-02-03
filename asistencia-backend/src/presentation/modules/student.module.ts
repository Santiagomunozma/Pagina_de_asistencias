import { Module } from "@nestjs/common";
import { ApplicationModule } from "src/core/appication/application.module";
import { StudentController } from "../controllers/student.controller";

@Module({
  imports: [ApplicationModule],
  controllers: [StudentController],
})
export class StudentModule {}
