import {
  Body,
  Controller,
  Post,
  Req,
  SetMetadata,
  UseGuards,
} from '@nestjs/common';
import { CreateSaleService } from '../services/create-sale.service';
import { CreateSaleDTO } from '../dto/create-sale.dto';
import { AuthGuard } from '@nestjs/passport';
import { UserRoleGuard } from 'src/auth/guards/user-role/user-role.guard';
import { Request } from 'express';
import { User } from 'src/user/entities/user.entity';

@Controller('sale')
export class CreateSaleController {
  constructor(private readonly createSaleService: CreateSaleService) {}

  @Post()
  @SetMetadata('roles', ['seller', 'owner'])
  @UseGuards(AuthGuard(), UserRoleGuard)
  createSale(@Body() createSaleDTO: CreateSaleDTO, @Req() req: Request) {
    return this.createSaleService.execute(createSaleDTO, req.user as User);
  }
}
