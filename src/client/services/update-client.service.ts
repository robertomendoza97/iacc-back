import { Repository } from 'typeorm';
import { Client } from '../entities/client.entity';
import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { UpdateClientDto } from '../dto/update-client.dto';
import { GetClientsService } from './get-clients.service';
import { ERROR_CODE, ERROR_MESSAGES } from 'src/utils/constants';

@Injectable()
export class UpdateClientService {
  constructor(
    @InjectRepository(Client)
    private readonly clientRepository: Repository<Client>,
    private readonly getOneClientService: GetClientsService,
  ) {}

  async execute(id: string, updateClientDTO: UpdateClientDto) {
    try {
      updateClientDTO.guarantor = !!updateClientDTO.guarantor
        ? updateClientDTO.guarantor
        : null;

      await this.getOneClientService.getOneClient(id);

      await this.clientRepository.save({ id, ...updateClientDTO });
      return { success: true };
    } catch (error) {
      if (error.code === ERROR_CODE.ALREADY_EXISTS) {
        throw new BadRequestException(ERROR_MESSAGES.ALREADY_EXIST.EMAIL);
      }

      throw new InternalServerErrorException(
        ERROR_MESSAGES.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
