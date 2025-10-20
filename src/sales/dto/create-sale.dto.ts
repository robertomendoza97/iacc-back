import { Type } from 'class-transformer';
import {
  ArrayNotEmpty,
  IsArray,
  IsDateString,
  IsIn,
  IsNumber,
  IsOptional,
  IsPositive,
  IsUUID,
  ValidateNested,
} from 'class-validator';
import { ValidateQuotes } from '../decorator/validate-quote.decorator';

export class Quote {
  @IsDateString()
  date: string;

  @IsIn(['initial', 'quote', 'full'])
  type: 'initial' | 'quote' | 'full';

  @IsNumber()
  @IsOptional()
  amount: number;
}

export class ProductSold {
  @IsUUID()
  id: string;

  @IsNumber()
  @IsPositive()
  quantity: number;
}

export class CreateSaleDTO {
  @IsArray()
  @ArrayNotEmpty()
  @ValidateNested({ each: true })
  @Type(() => ProductSold)
  products: ProductSold[];

  @IsUUID()
  client: string;

  @IsNumber()
  interestRate: number;

  @IsNumber()
  monthlyInterest: number;

  @IsIn(['USD', 'COL', 'BS'])
  currency: string;

  @IsIn(['weekly', 'biweekly', 'full'])
  frequency: 'weekly' | 'biweekly' | 'full';

  @IsArray()
  @ArrayNotEmpty()
  @ValidateNested({ each: true })
  @Type(() => Quote)
  @ValidateQuotes()
  quotas: Quote[];
}
