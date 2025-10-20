import {
  Body,
  Controller,
  Param,
  ParseUUIDPipe,
  Patch,
  SetMetadata,
  UseGuards,
} from '@nestjs/common';
import { UpdateClientService } from '../services/update-client.service';
import { AuthGuard } from '@nestjs/passport';
import { UserRoleGuard } from 'src/auth/guards/user-role/user-role.guard';
import { UpdateClientDto } from '../dto/update-client.dto';

@Controller('client')
export class UpdateClientController {
  constructor(private readonly updateClientService: UpdateClientService) {}

  @Patch(':id')
  @SetMetadata('roles', ['seller', 'owner'])
  @UseGuards(AuthGuard(), UserRoleGuard)
  updateClient(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateClientDTO: UpdateClientDto,
  ) {
    return this.updateClientService.execute(id, updateClientDTO);
  }
}
