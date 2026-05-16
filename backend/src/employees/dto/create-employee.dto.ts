import {
  IsNotEmpty,
  IsString,
  IsEmail,
  IsPhoneNumber,
  Length,
  IsNumber,
  IsArray,
  ArrayNotEmpty,
} from 'class-validator';
export class CreateEmployeeDto {
  @IsNotEmpty({ message: 'Fornavn er påkrævet' })
  @IsString()
  @Length(2, 60, { message: 'Fornavn skal være mellem 2 og 60 tegn' })
  first_name: string;

  @IsNotEmpty({ message: 'Efternavn er påkrævet' })
  @IsString()
  @Length(2, 60, { message: 'Efternavn skal være mellem 2 og 60 tegn' })
  last_name: string;

  @IsNotEmpty({ message: 'Email er påkrævet' })
  @IsEmail({}, { message: 'Email skal være gyldig' })
  @Length(1, 100, { message: 'Email skal være mellem 1 og 100 tegn' })
  email: string;

  @IsNotEmpty({ message: 'Telefonnummer er påkrævet' })
  @IsString()
  @Length(11, 11)
  @IsPhoneNumber('DK', {
    message: 'Telefonnummer skal være et gyldigt dansk nummer',
  })
  tlf: string;

  @ArrayNotEmpty()
  @IsNumber({}, { each: true })
  @IsArray()
  service_ids: number[];
}
