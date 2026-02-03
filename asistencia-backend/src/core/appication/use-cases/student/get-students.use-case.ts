import { Inject, Injectable } from "@nestjs/common";
import { Student } from "src/core/domain/entities/student.entity";
import {
  IStudentRepository,
  STUDENT_REPOSITORY,
} from "src/core/domain/interfaces/student.repository.interface";

@Injectable()
export class GetAllStudentsUseCase {
  constructor(
    @Inject(STUDENT_REPOSITORY)
    private readonly studentRepository: IStudentRepository
  ) {}

  async execute(): Promise<Student[]> {
    return this.studentRepository.findAll();
  }
}
