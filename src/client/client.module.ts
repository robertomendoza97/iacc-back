import { Module } from '@nestjs/common';
import { ClientController } from './controller/create-client.controller';
import { ClientService } from './services/create-client.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Client } from './entities/client.entity';
import { GetClientsService } from './services/get-clients.service';
import { GetClientsController } from './controller/get-clients.controller';
import { AuthModule } from 'src/auth/auth.module';
import { UpdateClientController } from './controller/update-client.controller';
import { UpdateClientService } from './services/update-client.service';

@Module({
  imports: [AuthModule, TypeOrmModule.forFeature([Client])],
  controllers: [ClientController, GetClientsController, UpdateClientController],
  providers: [ClientService, GetClientsService, UpdateClientService],
  exports: [GetClientsService],
})
export class ClientModule {}
