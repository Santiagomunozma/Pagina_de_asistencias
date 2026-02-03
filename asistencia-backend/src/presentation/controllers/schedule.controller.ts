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
import { CreateScheduleDto } from "src/core/appication/dtos/create-schedule.dto";
import { UpdateScheduleDto } from "src/core/appication/dtos/update-schedule.dto";
import { CreateScheduleUseCase } from "src/core/appication/use-cases/schedule/create-schedule.use-case";
import { DeleteScheduleUseCase } from "src/core/appication/use-cases/schedule/delete-schedule.use-case";
import { GetAllSchedulesUseCase } from "src/core/appication/use-cases/schedule/get-schedules.use-case";
import { GetScheduleByIdUseCase } from "src/core/appication/use-cases/schedule/get-schedule-by-id.use-case";
import { GetSchedulesByGroupUseCase } from "src/core/appication/use-cases/schedule/get-schedules-by-group.use-case";
import { UpdateScheduleUseCase } from "src/core/appication/use-cases/schedule/update-schedule.use-case";

@Controller("schedules")
export class ScheduleController {
  constructor(
    private readonly createSchedule: CreateScheduleUseCase,
    private readonly getAllSchedules: GetAllSchedulesUseCase,
    private readonly getScheduleById: GetScheduleByIdUseCase,
    private readonly getSchedulesByGroup: GetSchedulesByGroupUseCase,
    private readonly updateSchedule: UpdateScheduleUseCase,
    private readonly deleteSchedule: DeleteScheduleUseCase
  ) {}

  @Post()
  create(@Body() dto: CreateScheduleDto) {
    return this.createSchedule.execute(dto);
  }

  @Get()
  findAll(@Query("groupId") groupId?: string) {
    if (groupId) {
      return this.getSchedulesByGroup.execute(groupId);
    }
    return this.getAllSchedules.execute();
  }

  @Get(":id")
  async findOne(@Param("id") id: string) {
    const schedule = await this.getScheduleById.execute(id);
    if (!schedule) {
      throw new NotFoundException("Schedule not found");
    }
    return schedule;
  }

  @Patch(":id")
  async update(@Param("id") id: string, @Body() dto: UpdateScheduleDto) {
    const updated = await this.updateSchedule.execute(id, dto);
    if (!updated) {
      throw new NotFoundException("Schedule not found");
    }
    return updated;
  }

  @Delete(":id")
  async remove(@Param("id") id: string) {
    const removed = await this.deleteSchedule.execute(id);
    if (!removed) {
      throw new NotFoundException("Schedule not found");
    }
    return { success: true };
  }
}
