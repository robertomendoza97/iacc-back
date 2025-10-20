import { IsNumber, IsOptional, IsPositive, IsUUID } from 'class-validator';

export class CreateOrderDetailsDTO {
  @IsUUID()
  productId: string;

  @IsNumber()
  @IsPositive()
  @IsOptional()
  orderId: number;

  @IsNumber()
  @IsPositive()
  quantity: number;

  @IsNumber()
  @IsPositive()
  costPrice: number;
}
