import { Injectable } from '@nestjs/common';
import { CreateEmployeeAvailabilityDto } from './dto/create-employee-availability.dto';
import { UpdateEmployeeAvailabilityDto } from './dto/update-employee-availability.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { EmployeeAvailability } from './entities/employee-availability.entity';
import { Repository } from 'typeorm';

import { EmployeesService } from 'src/employees/employees.service';

@Injectable()
export class EmployeeAvailabilitysService {
  constructor(
    @InjectRepository(EmployeeAvailability)
    private readonly employeeAvailabilitysrepo: Repository<EmployeeAvailability>,

    private employeesService: EmployeesService,
  ) {}

  async createEmployeeAvailability(
    createEmployeeAvailabilityDto: CreateEmployeeAvailabilityDto,
  ) {
    const employee = await this.employeesService.getEmployee(
      createEmployeeAvailabilityDto.employee_id,
    );

    if (!employee) {
      throw new Error(
        `Employee id ${createEmployeeAvailabilityDto.employee_id} was not found`,
      );
    }

    const newemployeeAvailability = this.employeeAvailabilitysrepo.create({
      start_time: createEmployeeAvailabilityDto.start_time,
      end_time: createEmployeeAvailabilityDto.end_time,
      date: createEmployeeAvailabilityDto.date,
      employee,
    });

    return this.employeeAvailabilitysrepo.save(newemployeeAvailability);
  }

  getAllEmployeeAvailability() {
    return this.employeeAvailabilitysrepo.find();
  }

  async getEmployeeAvailability(id: number) {
    return this.employeeAvailabilitysrepo.findOne({
      where: { id },
      relations: ['employee', 'employee.services'],
    });
  }

  async getAvailableTimes(employeeId: number) {
    return this.employeeAvailabilitysrepo.find({
      where: { employee: { id: employeeId }, is_available: true },
      relations: ['employee', 'employee.services'],
    });
  }

  async updateEmployeeAvailability(
    id: number,
    updateEmployeeAvailabilityDto: UpdateEmployeeAvailabilityDto,
  ) {
    this.employeeAvailabilitysrepo.update(id, updateEmployeeAvailabilityDto);
  }

  deleteEmployeeAvailability(id: number) {
    this.employeeAvailabilitysrepo.delete(id);
  }

  //call from booking unbook fucntion
  async unbookAvailability(id: number) {
    const employeeavailabilities = await this.employeeAvailabilitysrepo.findOne(
      {
        where: { id },
        relations: ['booking', 'service'],
      },
    );

    if (!employeeavailabilities) {
      throw new Error(`booked time was not found`);
    }

    employeeavailabilities.is_available = true;
    employeeavailabilities.is_booked = false;
    employeeavailabilities.service = null;

    return this.employeeAvailabilitysrepo.save(employeeavailabilities);
  }
  async save(
    employeeAvailability: EmployeeAvailability,
  ): Promise<EmployeeAvailability> {
    return this.employeeAvailabilitysrepo.save(employeeAvailability);
  }
}
