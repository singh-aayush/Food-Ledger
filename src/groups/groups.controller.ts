import { Controller, Get, Post, Body, Param, Patch, Delete, UseGuards, Req, UseInterceptors, UploadedFile, ParseFilePipe, MaxFileSizeValidator, FileTypeValidator } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiConsumes, ApiBody } from '@nestjs/swagger';
import { FileInterceptor } from '@nestjs/platform-express';
import { GroupsService } from './groups.service';
import { CreateGroupDto } from './dto/create-group.dto';
import { UpdateGroupDto } from './dto/update-group.dto';
import { CreateDebtDto } from './dto/create-debt.dto';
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
  @ApiOperation({ summary: 'Get group details including member contributions and active debts' })
  findOne(@Req() req, @Param('id') id: string) {
    return this.groupsService.findOne(id, req.user.id);
  }

  @Patch(':id')
  @UseInterceptors(FileInterceptor('file'))
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        name: { type: 'string' },
        description: { type: 'string' },
        file: { type: 'string', format: 'binary' },
      },
    },
  })
  @ApiOperation({ summary: 'Update group details and/or Avatar (Admin only, Max 5MB)' })
  update(
    @Req() req,
    @Param('id') id: string,
    @Body() updateGroupDto: UpdateGroupDto,
    @UploadedFile(
      new ParseFilePipe({
        validators: [
          new MaxFileSizeValidator({ maxSize: 5 * 1024 * 1024 }), // 5MB
          new FileTypeValidator({ fileType: '.(png|jpeg|jpg|webp)' }),
        ],
        fileIsRequired: false,
      }),
    )
    file?: Express.Multer.File,
  ) {
    return this.groupsService.updateGroup(id, req.user.id, updateGroupDto, file);
  }

  @Patch(':id/refresh-invite')
  @ApiOperation({ summary: 'Generate a new invite code (Admin only)' })
  refreshInvite(@Req() req, @Param('id') id: string) {
    return this.groupsService.refreshInviteCode(id, req.user.id);
  }

  @Post(':id/debts')
  @ApiOperation({ summary: 'Record a "paid on behalf" entry (Debt)' })
  addDebt(@Req() req, @Param('id') id: string, @Body() createDebtDto: CreateDebtDto) {
    return this.groupsService.addDebt(id, req.user.id, createDebtDto);
  }

  @Get(':id/members/:userId/debts')
  @ApiOperation({ summary: 'Get full debt history for a specific member' })
  getMemberDebts(@Param('id') id: string, @Param('userId') userId: string) {
    return this.groupsService.getMemberDebtHistory(id, userId);
  }

  @Patch(':id/debts/:debtId/settle')
  @ApiOperation({ summary: 'Mark a debt as settled (Admin or Payer only)' })
  settleDebt(@Req() req, @Param('id') id: string, @Param('debtId') debtId: string) {
    return this.groupsService.settleDebt(id, req.user.id, debtId);
  }

  @Delete(':id/members/:userId')
  @ApiOperation({ summary: 'Remove a member and their group expenses (Admin only)' })
  removeMember(@Req() req, @Param('id') id: string, @Param('userId') userId: string) {
    return this.groupsService.removeMember(id, req.user.id, userId);
  }

  @Patch(':id/members/:userId/role')
  @ApiOperation({ summary: 'Update a members role (Admin only)' })
  updateMemberRole(@Req() req, @Param('id') id: string, @Param('userId') userId: string, @Body('role') role: string) {
    return this.groupsService.updateMemberRole(id, req.user.id, userId, role);
  }
}
