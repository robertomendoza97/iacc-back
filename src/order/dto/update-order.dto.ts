import { Type } from 'class-transformer';
import {
  IsArray,
  IsInt,
  IsNumber,
  IsPositive,
  IsUUID,
  ValidateNested,
} from 'class-validator';

export class OrderDetailToUpdate {
  @IsNumber()
  @IsPositive()
  id: number;

  @IsNumber()
  @IsPositive()
  quantity: number;

  @IsNumber()
  @IsPositive()
  costPrice: number;
}

export class OrderDetailToAdd {
  @IsUUID()
  productId: string;

  @IsNumber()
  @IsPositive()
  quantity: number;

  @IsNumber()
  @IsPositive()
  costPrice: number;
}

export class UpdateOrderDto {
  @ValidateNested()
  @Type(() => OrderDetailToUpdate)
  @IsArray()
  orderDetailsToUpdate: OrderDetailToUpdate[];

  @IsArray()
  @IsInt({ each: true })
  @IsPositive({ each: true })
  orderDetailsToDelete: number[];

  @ValidateNested()
  @Type(() => OrderDetailToAdd)
  @IsArray()
  orderDetailsToAdd: OrderDetailToAdd[];
}
