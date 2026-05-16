import { IsNotEmpty, IsString, Length } from 'class-validator';
export class CreateServiceDto {
  @Length(2, 60)
  @IsNotEmpty()
  @IsString()
  name: string;
}
