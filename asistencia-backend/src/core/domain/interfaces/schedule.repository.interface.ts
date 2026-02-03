import { Schedule } from "../entities/schedule.entity";

export const SCHEDULE_REPOSITORY = "SCHEDULE_REPOSITORY";

export interface IScheduleRepository {
  create(data: {
    groupId: string;
    dayOfWeek: number;
    startTime: string;
    endTime: string;
  }): Promise<Schedule>;
  findAll(): Promise<Schedule[]>;
  findById(id: string): Promise<Schedule | null>;
  findByGroup(groupId: string): Promise<Schedule[]>;
  update(id: string, data: Partial<Schedule>): Promise<Schedule | null>;
  delete(id: string): Promise<boolean>;
}
