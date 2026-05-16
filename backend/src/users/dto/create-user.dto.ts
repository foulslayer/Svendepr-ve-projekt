import {
  IsNotEmpty,
  IsString,
  IsEmail,
  IsPhoneNumber,
  Length,
  Matches,
  IsInt,
  IsOptional,
} from 'class-validator';
export class CreateUserDto {
  @IsNotEmpty({ message: 'Fornavn er påkrævet' })
  @IsString()
  @Length(2, 60, { message: 'Fornavn skal være mellem 2 og 60 tegn' })
  first_name: string;

  @IsNotEmpty({ message: 'Efternavn er påkrævet' })
  @IsString()
  @Length(2, 60, { message: 'Efternavn skal være mellem 2 og 60 tegn' })
  last_name: string;

  @IsNotEmpty({ message: 'Password er påkrævet' })
  @IsString()
  @Matches(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/, {
    message:
      'adgangskode skal være mindst 8 tegn og indeholde mindst én stort bogstav, én lille bogstav, et tal og et specialtegn (#?!@$%^&*-)',
  })
  password: string;

  @IsNotEmpty({ message: 'Email er påkrævet' })
  @IsEmail({}, { message: 'Email skal være gyldig' })
  @Length(1, 100, { message: 'Email skal være mellem 1 og 100 tegn' })
  email: string;

  @IsNotEmpty({ message: 'Telefonnummer er påkrævet' })
  @IsString()
  @Length(11, 11) // et dansk Telefonnummer er på 8 character + 3 fra lanekode(+45)
  @IsPhoneNumber('DK', {
    message: 'Telefonnummer skal være et gyldigt dansk nummer',
  })
  tlf: string;

  @IsOptional()
  @IsInt()
  role_id: number;
}
