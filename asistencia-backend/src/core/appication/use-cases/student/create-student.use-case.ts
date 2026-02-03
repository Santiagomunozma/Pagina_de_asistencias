import { Inject, Injectable } from "@nestjs/common";
import { Student } from "src/core/domain/entities/student.entity";
import {
  IStudentRepository,
  STUDENT_REPOSITORY,
} from "src/core/domain/interfaces/student.repository.interface";
import { CreateStudentDto } from "../../dtos/create-student.dto";

@Injectable()
export class CreateStudentUseCase {
  constructor(
    @Inject(STUDENT_REPOSITORY)
    private readonly studentRepository: IStudentRepository
  ) {}

  async execute(dto: CreateStudentDto): Promise<Student> {
    return this.studentRepository.create(dto);
  }
}
