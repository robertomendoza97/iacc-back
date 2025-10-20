import { Controller, Post, Body, SetMetadata, UseGuards } from '@nestjs/common';
import { ClientService } from '../services/create-client.service';
import { CreateClientDto } from '../dto/create-client.dto';
import { AuthGuard } from '@nestjs/passport';
import { UserRoleGuard } from 'src/auth/guards/user-role/user-role.guard';

@Controller('client')
export class ClientController {
  constructor(private readonly clientService: ClientService) {}

  @Post()
  @SetMetadata('roles', ['seller', 'owner'])
  @UseGuards(AuthGuard(), UserRoleGuard)
  create(@Body() createClientDto: CreateClientDto) {
    return this.clientService.create(createClientDto);
  }
}
