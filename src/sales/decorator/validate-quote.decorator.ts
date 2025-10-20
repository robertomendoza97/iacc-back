import { registerDecorator, ValidationOptions } from 'class-validator';

export function ValidateQuotes(validationOptions?: ValidationOptions) {
  return function (object: unknown, propertyName: string) {
    registerDecorator({
      name: 'ValidateQuotes',
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      validator: {
        validate(value: any[]) {
          if (!Array.isArray(value)) return false;

          let initialCount = 0;
          let hasFull = false;

          for (const item of value) {
            if (item.type === 'initial') {
              initialCount++;
              // Validar que `amount` esté definido y sea un número positivo
              if (typeof item.amount !== 'number' || item.amount < 0) {
                return false;
              }
            } else if (item.type === 'full') {
              hasFull = true;
            } else {
              // Validar que `amount` no esté presente en otros tipos (como `quote`)
              if ('amount' in item) {
                return false;
              }
            }
          }

          // Validar que solo haya un elemento con `type: 'initial'`
          if (initialCount > 1) {
            return false;
          }

          // Validar que si existe un elemento con `type: 'full'`, no haya otros elementos
          if (hasFull && value.length > 1) {
            return false;
          }

          return true;
        },

        defaultMessage() {
          return "Invalid quotes array: - Only one element can have type 'initial', and it must have a valid 'amount'. - Other types should not include 'amount'. - If an element with type 'full' is present, no other elements are allowed.";
        },
      },
    });
  };
}
