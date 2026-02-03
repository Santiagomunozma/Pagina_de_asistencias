import { Injectable } from "@nestjs/common";
import { Prisma } from "@prisma/client";
import { Student } from "src/core/domain/entities/student.entity";
import {
  IStudentRepository,
  STUDENT_REPOSITORY,
} from "src/core/domain/interfaces/student.repository.interface";
import { PrismaService } from "../prisma/prisma.service";

@Injectable()
export class StudentPrismaRepository implements IStudentRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: { name: string; lastName: string; groupId?: string | null }): Promise<Student> {
    return this.prisma.student.create({ data });
  }

  async findAll(): Promise<Student[]> {
    return this.prisma.student.findMany({ orderBy: [{ lastName: "asc" }, { name: "asc" }] });
  }

  async findById(id: string): Promise<Student | null> {
    return this.prisma.student.findUnique({ where: { id } });
  }

  async update(id: string, data: Partial<Student>): Promise<Student | null> {
    try {
      return await this.prisma.student.update({ where: { id }, data });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") {
        return null;
      }
      throw error;
    }
  }

  async delete(id: string): Promise<boolean> {
    try {
      // Cascade: delete all attendances for this student, then the student
      await this.prisma.$transaction([
        this.prisma.attendance.deleteMany({ where: { studentId: id } }),
        this.prisma.student.delete({ where: { id } }),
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
