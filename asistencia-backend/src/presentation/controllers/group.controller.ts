import {
  Body,
  Controller,
  Delete,
  Get,
  NotFoundException,
  Param,
  Patch,
  Post,
} from "@nestjs/common";
import { CreateGroupDto } from "src/core/appication/dtos/create-group.dto";
import { UpdateGroupDto } from "src/core/appication/dtos/update-group.dto";
import { CreateGroupUseCase } from "src/core/appication/use-cases/group/create-group.use-case";
import { DeleteGroupUseCase } from "src/core/appication/use-cases/group/delete-group.use-case";
import { GetAllGroupsUseCase } from "src/core/appication/use-cases/group/get-group.use-case";
import { GetGroupByIdUseCase } from "src/core/appication/use-cases/group/get-group-by-id.use-case";
import { UpdateGroupUseCase } from "src/core/appication/use-cases/group/update-group.use-case";

@Controller("groups")
export class GroupController {
  constructor(
    private readonly createGroup: CreateGroupUseCase,
    private readonly getAllGroups: GetAllGroupsUseCase,
    private readonly getGroupById: GetGroupByIdUseCase,
    private readonly updateGroup: UpdateGroupUseCase,
    private readonly deleteGroup: DeleteGroupUseCase
  ) {}

  @Post()
  create(@Body() dto: CreateGroupDto) {
    return this.createGroup.execute(dto);
  }

  @Get()
  findAll() {
    return this.getAllGroups.execute();
  }

  @Get(":id")
  async findOne(@Param("id") id: string) {
    const group = await this.getGroupById.execute(id);
    if (!group) {
      throw new NotFoundException("Group not found");
    }
    return group;
  }

  @Patch(":id")
  async update(@Param("id") id: string, @Body() dto: UpdateGroupDto) {
    const updated = await this.updateGroup.execute(id, dto);
    if (!updated) {
      throw new NotFoundException("Group not found");
    }
    return updated;
  }

  @Delete(":id")
  async remove(@Param("id") id: string) {
    const removed = await this.deleteGroup.execute(id);
    if (!removed) {
      throw new NotFoundException("Group not found");
    }
    return { success: true };
  }
}
