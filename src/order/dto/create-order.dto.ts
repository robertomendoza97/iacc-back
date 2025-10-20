import {
  ArrayNotEmpty,
  IsDateString,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator';
import { CreateOrderDetailsDTO } from './create-order-details.dto';
import { Type } from 'class-transformer';

export class CreateOrderDto {
  @IsDateString()
  orderDate: string;

  @IsOptional()
  @IsDateString()
  receiptDate: string;

  @IsString()
  provider: string;

  state: 'pending' | 'received' | 'canceled';

  @ValidateNested()
  @ArrayNotEmpty()
  @Type(() => CreateOrderDetailsDTO)
  products: CreateOrderDetailsDTO[];
}
