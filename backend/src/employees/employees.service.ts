import { Injectable } from '@nestjs/common';
import { CreateEmployeeDto } from './dto/create-employee.dto';
import { UpdateEmployeeDto } from './dto/update-employee.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Employee } from './entities/employee.entity';
import { Repository } from 'typeorm';
import { ServicesService } from 'src/services/services.service';

@Injectable()
export class EmployeesService {
  constructor(
    @InjectRepository(Employee)
    private readonly employeesRepo: Repository<Employee>,
    private servicesService: ServicesService,
  ) {}

  async createEmployee(createEmployeeDto: CreateEmployeeDto) {
    const services = await this.servicesService.getServicesByIDs(
      createEmployeeDto.service_ids,
    );

    const newEmployee = this.employeesRepo.create({
      ...createEmployeeDto,
      services,
    });

    return await this.employeesRepo.save(newEmployee);
  }

  getAllEmployee() {
    return this.employeesRepo.find({
      relations: ['services'],
    });
  }

  getEmployee(id: number) {
    return this.employeesRepo.findOne({
      where: { id },
      relations: ['services'],
    });
  }

  async updateEmployee(id: number, updateEmployeeDto: UpdateEmployeeDto) {
    const employee = await this.employeesRepo.findOne({
      where: { id },
      relations: ['services'],
    });

    if (!employee) throw new Error(`Employee with id ${id} not found`);

    if (updateEmployeeDto.service_ids) {
      const services = await this.servicesService.getServicesByIDs(
        updateEmployeeDto.service_ids,
      );
      employee.services = services;
      delete updateEmployeeDto.service_ids;
    }

    Object.assign(employee, updateEmployeeDto);

    return await this.employeesRepo.save(employee);
  }

  deleteEmployee(id: number) {
    this.employeesRepo.delete(id);
  }
}
