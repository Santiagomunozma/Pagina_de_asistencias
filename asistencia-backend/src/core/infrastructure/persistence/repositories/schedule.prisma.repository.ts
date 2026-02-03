import { Injectable } from "@nestjs/common";
import { Prisma } from "@prisma/client";
import { Schedule } from "src/core/domain/entities/schedule.entity";
import {
  IScheduleRepository,
  SCHEDULE_REPOSITORY,
} from "src/core/domain/interfaces/schedule.repository.interface";
import { PrismaService } from "../prisma/prisma.service";

@Injectable()
export class SchedulePrismaRepository implements IScheduleRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: {
    groupId: string;
    dayOfWeek: number;
    startTime: string;
    endTime: string;
  }): Promise<Schedule> {
    return this.prisma.schedule.create({ data });
  }

  async findAll(): Promise<Schedule[]> {
    return this.prisma.schedule.findMany({ orderBy: [{ dayOfWeek: "asc" }, { startTime: "asc" }] });
  }

  async findById(id: string): Promise<Schedule | null> {
    return this.prisma.schedule.findUnique({ where: { id } });
  }

  async findByGroup(groupId: string): Promise<Schedule[]> {
    return this.prisma.schedule.findMany({
      where: { groupId },
      orderBy: [{ dayOfWeek: "asc" }, { startTime: "asc" }],
    });
  }

  async update(id: string, data: Partial<Schedule>): Promise<Schedule | null> {
    try {
      return await this.prisma.schedule.update({ where: { id }, data });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") {
        return null;
      }
      throw error;
    }
  }

  async delete(id: string): Promise<boolean> {
    try {
      await this.prisma.schedule.delete({ where: { id } });
      return true;
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") {
        return false;
      }
      throw error;
    }
  }
}
