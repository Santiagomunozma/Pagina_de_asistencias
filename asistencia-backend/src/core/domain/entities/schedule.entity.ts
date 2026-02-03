export class Schedule {
  id!: string;
  groupId!: string;
  dayOfWeek!: number;
  startTime!: string;
  endTime!: string;
  createdAt!: Date;
  updatedAt!: Date;

  constructor(partial: Partial<Schedule>) {
    Object.assign(this, partial);
  }
}
