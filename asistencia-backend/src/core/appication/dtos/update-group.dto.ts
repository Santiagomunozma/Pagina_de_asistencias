import { PartialType } from "@nestjs/mapped-types";
import { CreateGroupDto } from "./create-group.dto";

// PartialType hereda todas las validaciones de CreateGroupDto,
// pero las marca todas como opcionales (@IsOptional())
export class UpdateGroupDto extends PartialType(CreateGroupDto) {}
