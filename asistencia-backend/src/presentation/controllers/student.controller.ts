import {
  Body,
  Controller,
  Delete,
  Get,
  NotFoundException,
  Param,
  Patch,
  Post,
} from "@nestjs/common";
import { CreateStudentDto } from "src/core/appication/dtos/create-student.dto";
import { UpdateStudentDto } from "src/core/appication/dtos/update-student.dto";
import { CreateStudentUseCase } from "src/core/appication/use-cases/student/create-student.use-case";
import { DeleteStudentUseCase } from "src/core/appication/use-cases/student/delete-student.use-case";
import { GetAllStudentsUseCase } from "src/core/appication/use-cases/student/get-students.use-case";
import { GetStudentByIdUseCase } from "src/core/appication/use-cases/student/get-student-by-id.use-case";
import { UpdateStudentUseCase } from "src/core/appication/use-cases/student/update-student.use-case";

@Controller("students")
export class StudentController {
  constructor(
    private readonly createStudent: CreateStudentUseCase,
    private readonly getAllStudents: GetAllStudentsUseCase,
    private readonly getStudentById: GetStudentByIdUseCase,
    private readonly updateStudent: UpdateStudentUseCase,
    private readonly deleteStudent: DeleteStudentUseCase
  ) {}

  @Post()
  create(@Body() dto: CreateStudentDto) {
    return this.createStudent.execute(dto);
  }

  @Get()
  findAll() {
    return this.getAllStudents.execute();
  }

  @Get(":id")
  async findOne(@Param("id") id: string) {
    const student = await this.getStudentById.execute(id);
    if (!student) {
      throw new NotFoundException("Student not found");
    }
    return student;
  }

  @Patch(":id")
  async update(@Param("id") id: string, @Body() dto: UpdateStudentDto) {
    const updated = await this.updateStudent.execute(id, dto);
    if (!updated) {
      throw new NotFoundException("Student not found");
    }
    return updated;
  }

  @Delete(":id")
  async remove(@Param("id") id: string) {
    const removed = await this.deleteStudent.execute(id);
    if (!removed) {
      throw new NotFoundException("Student not found");
    }
    return { success: true };
  }
}
