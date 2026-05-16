import { Injectable } from '@nestjs/common';
import { CreateBookingDto } from './dto/create-booking.dto';
import { UpdateBookingDto } from './dto/update-booking.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Booking } from './entities/booking.entity';
import { Repository } from 'typeorm';
import { UsersService } from 'src/users/users.service';
import { EmployeeAvailabilitysService } from 'src/employee-availabilities/employee-availabilities.service';
import { ServicesService } from 'src/services/services.service';
import { Employee } from 'src/employees/entities/employee.entity';

@Injectable()
export class BookingsService {
  constructor(
    @InjectRepository(Booking)
    private readonly Bookingsrepo: Repository<Booking>,
    private usersService: UsersService,
    private employeeAvailabilitysService: EmployeeAvailabilitysService,
    private serviceService: ServicesService,
  ) {}

  async createBooking(createBookingDto: CreateBookingDto, user_id: number) {
    const employeeAvailability =
      await this.employeeAvailabilitysService.getEmployeeAvailability(
        createBookingDto.employeeAvailability_id,
      );

    if (!employeeAvailability) {
      throw new Error(
        `employeeAvailability id ${createBookingDto.employeeAvailability_id} was not found`,
      );
    }

    const user = await this.usersService.getUser(user_id);

    if (!user) {
      throw new Error(`User id ${user_id} was not found`);
    }

    const service = await this.serviceService.getService(
      createBookingDto.service_id,
    );

    if (!service) {
      throw new Error(
        `service id ${createBookingDto.service_id} was not found`,
      );
    }

    //to check if employee Has Service that user is tryning to book
    const employeeHasService = employeeAvailability.employee.services.some(
      (es) => es.id === service.id,
    );

    if (!employeeHasService) {
      throw new Error(
        `employee id ${employeeAvailability.employee.id} has not service ${employeeAvailability.service} `,
      );
    }

    const booking = this.Bookingsrepo.create({
      user,
      employeeAvailability,
    });

    employeeAvailability.service = service;
    employeeAvailability.booking = booking;
    employeeAvailability.is_available = false;
    employeeAvailability.is_booked = true;

    await this.employeeAvailabilitysService.save(employeeAvailability);
    await this.Bookingsrepo.save(booking);

    return employeeAvailability;
  }

  getAllBooking() {
    return this.Bookingsrepo.find({
      relations: ['user', 'employeeAvailability'],
    });
  }

  async getBooking(id: number) {
    return await this.Bookingsrepo.findOne({
      where: { id },
      relations: ['user', 'employeeAvailability'],
    });
  }

  /* updateBooking(id: number, updateBookingDto: UpdateBookingDto) {
        this.Bookingsrepo.update(id, updateBookingDto);
      }*/

  async unbook(id: number) {
    const booking = await this.Bookingsrepo.findOne({
      where: { id },
      relations: ['employeeAvailability'],
    });

    if (booking?.employeeAvailability) {
      await this.employeeAvailabilitysService.unbookAvailability(
        booking.employeeAvailability.id,
      );
    }

    await this.Bookingsrepo.delete(id);
  }
}
