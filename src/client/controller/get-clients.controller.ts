import {
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  SetMetadata,
  UseGuards,
} from '@nestjs/common';
import { GetClientsService } from '../services/get-clients.service';
import { AuthGuard } from '@nestjs/passport';
import { UserRoleGuard } from 'src/auth/guards/user-role/user-role.guard';

@Controller('client')
export class GetClientsController {
  constructor(private readonly getClientsService: GetClientsService) {}

  @Get()
  @SetMetadata('roles', ['user', 'admin', 'owner'])
  @UseGuards(AuthGuard(), UserRoleGuard)
  getAllClients() {
    return this.getClientsService.getAllClient();
  }

  @Get(':id')
  @SetMetadata('roles', ['user', 'admin', 'owner'])
  @UseGuards(AuthGuard(), UserRoleGuard)
  getOneClient(@Param('id', ParseUUIDPipe) id: string) {
    return this.getClientsService.getOneClient(id);
  }
}
