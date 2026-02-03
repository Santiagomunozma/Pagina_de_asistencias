export type AttendanceStatus = "PRESENT" | "ABSENT" | "LATE";

export interface Group {
  id: string;
  name: string;
  room: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface Student {
  id: string;
  name: string;
  lastName: string;
  groupId: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface Schedule {
  id: string;
  groupId: string;
  dayOfWeek: number;
  startTime: string;
  endTime: string;
  createdAt: string;
  updatedAt: string;
}

export interface Attendance {
  id: string;
  date: string;
  status: AttendanceStatus;
  studentId: string;
  scheduleId: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateGroupDto {
  name: string;
  room?: string;
}

export interface UpdateGroupDto {
  name?: string;
  room?: string;
}

export interface CreateStudentDto {
  name: string;
  lastName: string;
  groupId?: string | null;
}

export interface UpdateStudentDto {
  name?: string;
  lastName?: string;
  groupId?: string | null;
}

export interface CreateScheduleDto {
  groupId: string;
  dayOfWeek: number;
  startTime: string;
  endTime: string;
}

export interface UpdateScheduleDto {
  groupId?: string;
  dayOfWeek?: number;
  startTime?: string;
  endTime?: string;
}

export interface CreateAttendanceDto {
  date: string;
  status: AttendanceStatus;
  studentId: string;
  scheduleId: string;
}

export interface UpdateAttendanceDto {
  date?: string;
  status?: AttendanceStatus;
  studentId?: string;
  scheduleId?: string;
}
