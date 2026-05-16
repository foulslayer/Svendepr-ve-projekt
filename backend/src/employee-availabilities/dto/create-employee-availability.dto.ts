import { IsDateString, IsNotEmpty, IsString, IsNumber } from 'class-validator';
export class CreateEmployeeAvailabilityDto {
  @IsString()
  @IsNotEmpty()
  start_time: string;

  @IsString()
  @IsNotEmpty()
  end_time: string;

  @IsDateString()
  @IsNotEmpty()
  date: Date;

  @IsNumber()
  @IsNotEmpty()
  employee_id: number;
}
