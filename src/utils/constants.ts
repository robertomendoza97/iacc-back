export const RESPONSE_MESSAGES = {
  PRODUCT_SAVE: 'Product saved successfully',
  DELETED_SUCCESS: 'Resource deleted successfully',
  USER_SAVED_SUCCESSFULLY: 'User saved successfully',
};

export const ERROR_CODE = {
  ALREADY_EXISTS: '23505',
  RELATION_NOT_EXIST: '23503',
  KEY_NOT_PRESENT: '23503',
};

export const ERROR_MESSAGES = {
  AMOUNT_NEEDED: 'El monto es obligatorio en una cuota inicial',
  RELATION_NOT_EXIST:
    'you are trying to create a relationship with an id that not exist',
  INTERNAL_SERVER_ERROR: 'Internal Server Error',
  NOT_FOUND: 'Resource not found',
  WRONG_CREDENTIAL: 'User email or password incorrect',
  SECRET_JWT_MISSING: 'The secret to sign jwt tokens does not exist',
  TOKEN_NOT_VALID: 'Token not valid',
  USER_INACTIVE: 'User is inactive',
  KEY_NOT_PRESENT: 'Key is not present in target table',
  USER_NOT_FOUND: 'User not found (request)',
  ALREADY_EXIST: {
    EMAIL: 'El correo ya existe.',
  },
  INCORRECT_ENTRY: {
    DAMAGED_UNITS: 'Unidades dañadas superan el pedido',
    ALREADY_EXIST: 'El pedido ya fue recibido',
  },
};
