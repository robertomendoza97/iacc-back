import { Type } from 'class-transformer';
import {
  IsArray,
  IsDateString,
  IsNumber,
  IsOptional,
  IsPositive,
  ValidateNested,
} from 'class-validator';

export class ReceiveOrderDTO {
  @IsDateString()
  receiptDate: string;

  @ValidateNested()
  @IsArray()
  @IsOptional()
  @Type(() => ReceiveOrderDetail)
  orderDetails: ReceiveOrderDetail[];
}

class ReceiveOrderDetail {
  @IsNumber()
  @IsPositive()
  id: number;

  @IsNumber()
  @IsPositive()
  damagedUnits: number;
}
