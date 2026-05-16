import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
} from '@nestjs/common';
import { EmployeeAvailabilitysService } from './employee-availabilities.service';
import { CreateEmployeeAvailabilityDto } from './dto/create-employee-availability.dto';
import { UpdateEmployeeAvailabilityDto } from './dto/update-employee-availability.dto';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('employee-availabilities')
export class EmployeeAvailabilitiesController {
  constructor(
    private readonly EmployeeAvailabilitysService: EmployeeAvailabilitysService,
  ) {}

  @Post()
  create(@Body() createEmployeeAvailabilityDto: CreateEmployeeAvailabilityDto) {
    return this.EmployeeAvailabilitysService.createEmployeeAvailability(
      createEmployeeAvailabilityDto,
    );
  }

  @Get()
  findAll() {
    return this.EmployeeAvailabilitysService.getAllEmployeeAvailability();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.EmployeeAvailabilitysService.getEmployeeAvailability(+id);
  }

  @Get(':employeeId/available-times')
  getAvailableTimes(@Param('employeeId') employeeId: string) {
    return this.EmployeeAvailabilitysService.getAvailableTimes(+employeeId);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateEmployeeAvailabilityDto: UpdateEmployeeAvailabilityDto,
  ) {
    return this.EmployeeAvailabilitysService.updateEmployeeAvailability(
      +id,
      updateEmployeeAvailabilityDto,
    );
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.EmployeeAvailabilitysService.deleteEmployeeAvailability(+id);
  }
}
