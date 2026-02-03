import { Injectable } from "@nestjs/common";
import { Group } from "src/core/domain/entities/group.entity";
import {
  GROUP_REPOSITORY,
  IGroupRepository,
} from "src/core/domain/interfaces/group.repository.interface";
import { PrismaService } from "../prisma/prisma.service";
import { Prisma } from "@prisma/client";

@Injectable()
export class GroupPrismaRepository implements IGroupRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: { name: string; room?: string }): Promise<Group> {
    return this.prisma.group.create({ data });
  }

  async findAll(): Promise<Group[]> {
    return this.prisma.group.findMany({ orderBy: { name: "asc" } });
  }

  async findById(id: string): Promise<Group | null> {
    return this.prisma.group.findUnique({ where: { id } });
  }

  async update(id: string, data: Partial<Group>): Promise<Group | null> {
    try {
      return await this.prisma.group.update({ where: { id }, data });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") {
        return null;
      }
      throw error;
    }
  }

  async delete(id: string): Promise<boolean> {
    try {
      // Cascade: delete attendances for students in this group, then students, schedules and finally the group
      const studentsInGroup = await this.prisma.student.findMany({ where: { groupId: id }, select: { id: true } });
      const studentIds = studentsInGroup.map((s) => s.id);

      await this.prisma.$transaction([
        this.prisma.attendance.deleteMany({ where: { studentId: { in: studentIds } } }),
        this.prisma.attendance.deleteMany({ where: { schedule: { groupId: id } } }),
        this.prisma.student.deleteMany({ where: { groupId: id } }),
        this.prisma.schedule.deleteMany({ where: { groupId: id } }),
        this.prisma.group.delete({ where: { id } }),
      ]);
      return true;
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") {
        return false;
      }
      throw error;
    }
  }
}
