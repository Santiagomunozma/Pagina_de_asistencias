import { Injectable } from "@nestjs/common";
import { Prisma } from "@prisma/client";
import { Attendance } from "src/core/domain/entities/attendance.entity";
import {
  ATTENDANCE_REPOSITORY,
  IAttendanceRepository,
} from "src/core/domain/interfaces/attendance.repository.interface";
import { PrismaService } from "../prisma/prisma.service";

@Injectable()
export class AttendancePrismaRepository implements IAttendanceRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: {
    date: Date;
    status: Attendance["status"];
    studentId: string;
    scheduleId: string;
  }): Promise<Attendance> {
    return this.prisma.attendance.create({ data });
  }

  async findAll(): Promise<Attendance[]> {
    return this.prisma.attendance.findMany({
      orderBy: [{ date: "desc" }],
    });
  }

  async findById(id: string): Promise<Attendance | null> {
    return this.prisma.attendance.findUnique({ where: { id } });
  }

  async findByScheduleAndDate(scheduleId: string, date: Date): Promise<Attendance[]> {
    return this.prisma.attendance.findMany({
      where: { scheduleId, date },
      orderBy: [{ createdAt: "asc" }],
    });
  }

  async update(id: string, data: Partial<Attendance>): Promise<Attendance | null> {
    try {
      return await this.prisma.attendance.update({ where: { id }, data });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") {
        return null;
      }
      throw error;
    }
  }

  async delete(id: string): Promise<boolean> {
    try {
      await this.prisma.attendance.delete({ where: { id } });
      return true;
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") {
        return false;
      }
      throw error;
    }
  }
}
