import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Request,
  UseGuards,
} from '@nestjs/common';
import { BookingsService } from './bookings.service';
import { CreateBookingDto } from './dto/create-booking.dto';

import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('bookings')
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  create(@Request() req, @Body() createBookingDto: CreateBookingDto) {
    return this.bookingsService.createBooking(createBookingDto, req.user.id);
  }

  @Get()
  findAll() {
    return this.bookingsService.getAllBooking();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.bookingsService.getBooking(+id);
  }

  /* @Patch(':id')
  update(@Param('id') id: string, @Body() updateBookingDto: UpdateBookingDto) {
    return this.bookingsService.updateBooking(+id, updateBookingDto);
  }*/

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.bookingsService.unbook(+id);
  }
}
