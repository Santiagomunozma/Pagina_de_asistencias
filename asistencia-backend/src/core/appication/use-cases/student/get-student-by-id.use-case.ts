import { Inject, Injectable } from "@nestjs/common";
import { Student } from "src/core/domain/entities/student.entity";
import {
  IStudentRepository,
  STUDENT_REPOSITORY,
} from "src/core/domain/interfaces/student.repository.interface";

@Injectable()
export class GetStudentByIdUseCase {
  constructor(
    @Inject(STUDENT_REPOSITORY)
    private readonly studentRepository: IStudentRepository
  ) {}

  async execute(id: string): Promise<Student | null> {
    return this.studentRepository.findById(id);
  }
}
