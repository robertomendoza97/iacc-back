import { Type } from 'class-transformer';
import {
  IsArray,
  IsEmail,
  IsIn,
  IsNotEmpty,
  IsNumberString,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator';

export class ClientImages {
  @IsString()
  name: string;

  @IsIn(['client', 'idCard'])
  type: string;

  @IsString()
  url: string;
}

export class CreateClientDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  lastName: string;

  @IsString()
  @IsNotEmpty()
  phoneNumber1: string;

  @IsString()
  @IsNotEmpty()
  countryCode1: string;

  @IsString()
  @IsNotEmpty()
  phoneNumber2: string;

  @IsString()
  @IsNotEmpty()
  countryCode2: string;

  @IsNumberString()
  idCard: string;

  @IsString()
  @IsNotEmpty()
  @IsEmail()
  email: string;

  @IsString()
  @IsNotEmpty()
  homeDirection: string;

  @IsString()
  @IsNotEmpty()
  profession: string;

  @IsString()
  @IsNotEmpty()
  workDirection: string;

  @IsString()
  @IsOptional()
  guarantor: string;

  @IsArray()
  @ValidateNested()
  @Type(() => ClientImages)
  images: ClientImages[];
}
