import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Sale } from '../entities/sale.entity';
import { Repository } from 'typeorm';
import { ERROR_MESSAGES } from 'src/utils/constants';
import { getRestOfDept } from 'src/utils/get-rest-of-debt';

@Injectable()
export class GetSalesService {
  constructor(
    @InjectRepository(Sale)
    private readonly saleRepository: Repository<Sale>,
  ) {}

  async getAllSales() {
    const sales = await this.saleRepository.find();

    const objToSend = sales.map(
      ({
        id,
        createdAt,
        createdBy,
        client,
        state,
        total_amount,
        saleCollections,
        frequency,
      }) => {
        const restOfDebt = getRestOfDept({
          quotes: saleCollections,
        });

        const initialQuote = saleCollections.find((q) => q.type === 'initial');
        const fullQuote = saleCollections.find((q) => q.type === 'full');

        return {
          id,
          createdAt,
          createdBy,
          client,
          state,
          frequency,
          total_amount,
          rest: restOfDebt,
          quotes: saleCollections.filter((sc) => sc.type === 'quote').length,
          initial: fullQuote?.amount || initialQuote.amount,
        };
      },
    );

    return { data: objToSend };
  }

  async getOneSale(id: string) {
    const sale = await this.saleRepository.findOneBy({ id });

    if (!sale) throw new NotFoundException(ERROR_MESSAGES.NOT_FOUND);

    return sale;
  }
}
