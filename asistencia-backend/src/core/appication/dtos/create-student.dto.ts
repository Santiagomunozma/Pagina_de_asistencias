import { IsNotEmpty, IsOptional, IsString, MaxLength, IsUUID } from "class-validator";

export class CreateStudentDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  name!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  lastName!: string;

  @IsUUID()
  @IsOptional()
  groupId?: string | null;
}
