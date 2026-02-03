import { Inject, Injectable } from "@nestjs/common";
import {
  IStudentRepository,
  STUDENT_REPOSITORY,
} from "src/core/domain/interfaces/student.repository.interface";

@Injectable()
export class DeleteStudentUseCase {
  constructor(
    @Inject(STUDENT_REPOSITORY)
    private readonly studentRepository: IStudentRepository
  ) {}

  async execute(id: string): Promise<boolean> {
    return this.studentRepository.delete(id);
  }
}
