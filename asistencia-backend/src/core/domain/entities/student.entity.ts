export class Student {
  id!: string;
  name!: string;
  lastName!: string;
  groupId!: string | null;
  createdAt!: Date;
  updatedAt!: Date;

  constructor(partial: Partial<Student>) {
    Object.assign(this, partial);
  }
}
