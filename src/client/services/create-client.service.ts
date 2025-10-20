import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { CreateClientDto } from '../dto/create-client.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Client } from '../entities/client.entity';
import { Repository } from 'typeorm';
import { ERROR_CODE, ERROR_MESSAGES } from 'src/utils/constants';

@Injectable()
export class ClientService {
  constructor(
    @InjectRepository(Client)
    private readonly clientRepository: Repository<Client>,
  ) {}

  async create(createClientDto: CreateClientDto) {
    try {
      const client = this.clientRepository.create({
        ...createClientDto,
        guarantor: !!createClientDto.guarantor
          ? createClientDto.guarantor
          : null,
      });

      await this.clientRepository.save(client);
      return client;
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
