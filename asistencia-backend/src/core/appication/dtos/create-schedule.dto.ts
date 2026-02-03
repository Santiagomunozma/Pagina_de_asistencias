import { IsInt, IsNotEmpty, IsString, Max, Min, Matches, IsUUID } from "class-validator";

export class CreateScheduleDto {
  @IsUUID()
  @IsNotEmpty()
  groupId!: string;

  @IsInt()
  @Min(0)
  @Max(6)
  dayOfWeek!: number;

  @IsString()
  @Matches(/^([01]\d|2[0-3]):([0-5]\d)$/)
  startTime!: string;

  @IsString()
  @Matches(/^([01]\d|2[0-3]):([0-5]\d)$/)
  endTime!: string;
}
