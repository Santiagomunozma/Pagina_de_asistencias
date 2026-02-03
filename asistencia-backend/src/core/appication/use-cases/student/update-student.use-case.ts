import { Inject, Injectable } from "@nestjs/common";
import { Student } from "src/core/domain/entities/student.entity";
import {
  IStudentRepository,
  STUDENT_REPOSITORY,
} from "src/core/domain/interfaces/student.repository.interface";

@Injectable()
export class UpdateStudentUseCase {
  constructor(
    @Inject(STUDENT_REPOSITORY)
    private readonly studentRepository: IStudentRepository
  ) {}

  async execute(id: string, data: Partial<Student>): Promise<Student | null> {
    return this.studentRepository.update(id, data);
  }
}
