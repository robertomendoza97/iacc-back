import { Type } from 'class-transformer';
import {
  IsAlphanumeric,
  IsArray,
  IsBoolean,
  IsIn,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
  ValidateNested,
} from 'class-validator';

export class Properties {
  @IsString()
  key: string;

  @IsString()
  value: string;

  @IsString()
  name: string;

  @IsBoolean()
  @IsOptional()
  compare: boolean;

  @IsBoolean()
  @IsOptional()
  index: boolean;
}

export class CreateProductDto {
  @IsString()
  name: string;

  @IsString()
  description: string;

  @IsNumber()
  fkSubcategory: number;

  @IsIn(['new', 'second_hand'])
  state: string;

  @IsString({ each: true })
  @IsArray()
  tags: string[];

  @IsAlphanumeric()
  @IsOptional()
  barCode: string;

  @IsNumber()
  @IsPositive()
  costPrice: number;

  @IsNumber()
  quantity: number;

  @IsIn(['USD', 'EUR', 'COP'])
  @IsOptional()
  currency: string;

  @IsNumber()
  @IsPositive()
  retailPrice: number;

  @IsArray()
  @ValidateNested()
  @Type(() => Properties)
  properties: Properties[];

  @IsString({ each: true })
  @IsArray()
  images: string[];
}
