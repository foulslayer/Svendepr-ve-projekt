import { Module } from '@nestjs/common';
import { BookingsService } from './bookings.service';
import { BookingsController } from './bookings.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Booking } from './entities/booking.entity';
import { EmployeeAvailabilitiesModule } from 'src/employee-availabilities/employee-availabilities.module';
import { ServicesModule } from 'src/services/services.module';
import { UsersModule } from 'src/users/users.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Booking]),
    EmployeeAvailabilitiesModule,
    UsersModule,
    ServicesModule,
  ],
  controllers: [BookingsController],
  providers: [BookingsService],
  exports: [BookingsModule],
})
export class BookingsModule {}
