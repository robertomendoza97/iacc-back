import { Injectable, NotFoundException } from '@nestjs/common';
import { Client } from '../entities/client.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { ERROR_MESSAGES } from 'src/utils/constants';

@Injectable()
export class GetClientsService {
  constructor(
    @InjectRepository(Client)
    private readonly clientRepository: Repository<Client>,
  ) {}

  async getAllClient() {
    const clients = await this.clientRepository.find();

    return { data: clients };
  }
  async getOneClient(id: string) {
    const client = await this.clientRepository.findOneBy({ id });
    if (!client) throw new NotFoundException(ERROR_MESSAGES.NOT_FOUND);

    return client;
  }
}
