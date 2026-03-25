import { Controller, Get, Post, Body, Param, UseGuards, Req } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { GroupsService } from './groups.service';
import { CreateGroupDto } from './dto/create-group.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('groups')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('groups')
export class GroupsController {
  constructor(private readonly groupsService: GroupsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new group' })
  create(@Req() req, @Body() createGroupDto: CreateGroupDto) {
    return this.groupsService.create(req.user.id, createGroupDto);
  }

  @Post('join')
  @ApiOperation({ summary: 'Join a group via invite code' })
  join(@Req() req, @Body('inviteCode') inviteCode: string) {
    return this.groupsService.join(req.user.id, inviteCode);
  }

  @Get()
  @ApiOperation({ summary: 'Get all groups user is a member of' })
  findAll(@Req() req) {
    return this.groupsService.findAll(req.user.id);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get group details' })
  findOne(@Req() req, @Param('id') id: string) {
    return this.groupsService.findOne(id, req.user.id);
  }
}
