import {
  Body,
  Controller,
  Delete,
  Get,
  NotFoundException,
  Param,
  Patch,
  Post,
  Query,
} from "@nestjs/common";
import { CreateAttendanceDto } from "src/core/appication/dtos/create-attendance.dto";
import { UpdateAttendanceDto } from "src/core/appication/dtos/update-attendance.dto";
import { CreateAttendanceUseCase } from "src/core/appication/use-cases/attendance/create-attendance.use-case";
import { DeleteAttendanceUseCase } from "src/core/appication/use-cases/attendance/delete-attendance.use-case";
import { GetAllAttendancesUseCase } from "src/core/appication/use-cases/attendance/get-attendances.use-case";
import { GetAttendanceByIdUseCase } from "src/core/appication/use-cases/attendance/get-attendance-by-id.use-case";
import { GetAttendancesByScheduleDateUseCase } from "src/core/appication/use-cases/attendance/get-attendances-by-schedule-date.use-case";
import { UpdateAttendanceUseCase } from "src/core/appication/use-cases/attendance/update-attendance.use-case";

@Controller("attendances")
export class AttendanceController {
  constructor(
    private readonly createAttendance: CreateAttendanceUseCase,
    private readonly getAllAttendances: GetAllAttendancesUseCase,
    private readonly getAttendanceById: GetAttendanceByIdUseCase,
    private readonly getAttendancesByScheduleDate: GetAttendancesByScheduleDateUseCase,
    private readonly updateAttendance: UpdateAttendanceUseCase,
    private readonly deleteAttendance: DeleteAttendanceUseCase
  ) {}

  @Post()
  create(@Body() dto: CreateAttendanceDto) {
    return this.createAttendance.execute(dto);
  }

  @Get()
  findAll(@Query("scheduleId") scheduleId?: string, @Query("date") date?: string) {
    if (scheduleId && date) {
      return this.getAttendancesByScheduleDate.execute(scheduleId, new Date(date));
    }
    return this.getAllAttendances.execute();
  }

  @Get(":id")
  async findOne(@Param("id") id: string) {
    const attendance = await this.getAttendanceById.execute(id);
    if (!attendance) {
      throw new NotFoundException("Attendance not found");
    }
    return attendance;
  }

  @Patch(":id")
  async update(@Param("id") id: string, @Body() dto: UpdateAttendanceDto) {
    const updated = await this.updateAttendance.execute(id, dto);
    if (!updated) {
      throw new NotFoundException("Attendance not found");
    }
    return updated;
  }

  @Delete(":id")
  async remove(@Param("id") id: string) {
    const removed = await this.deleteAttendance.execute(id);
    if (!removed) {
      throw new NotFoundException("Attendance not found");
    }
    return { success: true };
  }
}
