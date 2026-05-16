import { IsNumber, IsNotEmpty } from 'class-validator';
export class CreateBookingDto {
  @IsNumber()
  @IsNotEmpty()
  employeeAvailability_id: number;

  @IsNumber()
  @IsNotEmpty()
  service_id: number;
}
