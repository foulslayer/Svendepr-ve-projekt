import { Module } from '@nestjs/common';
import { EmployeeAvailabilitysService } from './employee-availabilities.service';
import { EmployeeAvailabilitiesController } from './employee-availabilities.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EmployeeAvailability } from './entities/employee-availability.entity';
import { ServicesService } from 'src/services/services.service';
import { EmployeesService } from 'src/employees/employees.service';
import { ServicesModule } from 'src/services/services.module';
import { EmployeesModule } from 'src/employees/employees.module';
import { BookingsModule } from 'src/bookings/bookings.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([EmployeeAvailability]),
    //   ServicesModule,
    EmployeesModule,
    //  BookingsModule,
  ],
  controllers: [EmployeeAvailabilitiesController],
  providers: [EmployeeAvailabilitysService],
  exports: [EmployeeAvailabilitysService],
})
export class EmployeeAvailabilitiesModule {}
