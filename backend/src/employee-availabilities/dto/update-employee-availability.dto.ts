import { PartialType } from '@nestjs/mapped-types';
import { CreateEmployeeAvailabilityDto } from './create-employee-availability.dto';
import { IsString, IsOptional, IsBoolean, IsNumber } from 'class-validator';

export class UpdateEmployeeAvailabilityDto extends PartialType(
  CreateEmployeeAvailabilityDto,
) {
  @IsString()
  @IsOptional()
  description?: string;

  @IsOptional()
  @IsBoolean()
  is_booked: boolean;

  @IsOptional()
  @IsBoolean()
  is_available: boolean;

  @IsOptional()
  @IsNumber()
  service_id: number;

  @IsOptional()
  @IsNumber()
  booking_id: number;

  @IsOptional()
  @IsNumber()
  user_id: number;
}
