import {
  ArrayNotEmpty,
  IsArray,
  IsBoolean,
  IsDateString,
  IsEmail,
  IsEnum,
  IsIn,
  IsNumberString,
  IsOptional,
  IsString,
  IsStrongPassword,
  MinLength,
} from 'class-validator';

export enum Role {
  ADMIN = 'admin',
  USER = 'user',
  SELLER = 'seller',
  OWNER = 'owner',
}

export class CreateUserDto {
  @IsString()
  name: string;

  @IsString()
  last_name: string;

  @IsNumberString()
  @MinLength(9)
  phone: string;

  @IsDateString()
  birthdate: string;

  @IsIn(['male', 'female'])
  gender: string;

  @IsString()
  identityCard: string;

  @IsStrongPassword({
    minLength: 8,
    minUppercase: 1,
    minNumbers: 1,
    minSymbols: 0,
  })
  password: string;

  @IsEmail()
  email: string;

  @IsNumberString()
  countryCode: string;

  @IsArray()
  @ArrayNotEmpty()
  @IsEnum(Role, { each: true })
  role: string[];

  @IsBoolean()
  @IsOptional()
  isActive: boolean;
}
