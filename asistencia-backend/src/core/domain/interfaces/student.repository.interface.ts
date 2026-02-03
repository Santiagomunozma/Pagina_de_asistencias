import { Student } from "../entities/student.entity";

export const STUDENT_REPOSITORY = "STUDENT_REPOSITORY";

export interface IStudentRepository {
  create(data: {
    name: string;
    lastName: string;
    groupId?: string | null;
  }): Promise<Student>;
  findAll(): Promise<Student[]>;
  findById(id: string): Promise<Student | null>;
  update(id: string, data: Partial<Student>): Promise<Student | null>;
  delete(id: string): Promise<boolean>;
}
