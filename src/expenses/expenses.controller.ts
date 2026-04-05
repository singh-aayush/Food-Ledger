import { Controller, Get, Post, Body, Param, Delete, Query, UseGuards, Req } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { ExpensesService } from './expenses.service';
import { CreateExpenseDto } from './dto/create-expense.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('expenses')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('expenses')
export class ExpensesController {
  constructor(private readonly expensesService: ExpensesService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new expense' })
  create(@Req() req, @Body() createExpenseDto: CreateExpenseDto) {
    return this.expensesService.create(req.user.id, createExpenseDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all expenses with filters' })
  findAll(@Req() req, @Query() query) {
    return this.expensesService.findAll(req.user.id, query);
  }

  @Get('recent')
  @ApiOperation({ summary: 'Get last 5 expenses and total spend summary' })
  findRecent(@Req() req) {
    return this.expensesService.findRecent(req.user.id);
  }

  @Get('group/:groupId')
  @ApiOperation({ summary: 'Get all expenses within a specific group' })
  findByGroup(@Req() req, @Param('groupId') groupId: string) {
    return this.expensesService.findByGroup(groupId, req.user.id);
  }

  @Get('personal')
  @ApiOperation({ summary: 'Get personal expense history (non-group)' })
  findPersonal(@Req() req, @Query() query) {
    return this.expensesService.findPersonal(req.user.id, query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a single expense' })
  findOne(@Req() req, @Param('id') id: string) {
    return this.expensesService.findOne(id, req.user.id);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete an expense' })
  remove(@Req() req, @Param('id') id: string) {
    return this.expensesService.remove(id, req.user.id);
  }
}
