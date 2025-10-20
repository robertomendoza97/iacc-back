import { SaleCollections } from 'src/collections/entities/collection.entity';

interface Args {
  quotes: SaleCollections[];
}

export const getRestOfDept = ({ quotes }: Args) => {
  const fullQuote = quotes.find((q) => q.type === 'full');

  let rest: number;

  if (fullQuote) {
    rest = 0;
  } else {
    const restQuotes = quotes.filter(
      (q) => q.type !== 'initial' || !q.paymentDate,
    );

    rest = restQuotes.reduce((acc, el) => {
      if (!el.paymentDate) {
        return acc + el.amount;
      }
    }, 0);
  }

  return Number(rest.toFixed(2));
};
