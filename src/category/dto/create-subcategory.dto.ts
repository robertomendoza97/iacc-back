import {
  IsArray,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
} from 'class-validator';

export class CreateSubcategoryDTO {
  @IsString()
  name: string;

  @IsNumber()
  @IsPositive()
  fkCategory: number;

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  groups: string[];
}
