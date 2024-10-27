import { ErrorCodes, ErrorMessages } from './ErrorCodes';

export default class CustomError extends Error {
  code: ErrorCodes;

  constructor(code: ErrorCodes, message?: string) {
    super(message || ErrorMessages[code]);
    this.name = 'CustomError';
    this.code = code;
  }
}
