import { BadRequestException, ConflictException, InternalServerErrorException } from '@nestjs/common';
import { QueryFailedError } from 'typeorm';

interface DriverErrorShape {
  code?: string;
}

export interface ApiErrorPayload {
  statusCode: number;
  code: string;
  message: string;
}

export function createBadRequest(code: string, message: string): BadRequestException {
  return new BadRequestException({ statusCode: 400, code, message });
}

export function createConflict(code: string, message: string): ConflictException {
  return new ConflictException({ statusCode: 409, code, message });
}

export function createInternalError(code: string, message: string): InternalServerErrorException {
  return new InternalServerErrorException({ statusCode: 500, code, message });
}

export function mapTypeOrmError(
  err: unknown,
  options: {
    duplicateCode?: string;
    duplicateMessage?: string;
    fkNotFoundCode?: string;
    fkNotFoundMessage?: string;
    fkReferencedCode?: string;
    fkReferencedMessage?: string;
    defaultCode?: string;
    defaultMessage?: string;
  } = {},
): Error {
  if (err instanceof BadRequestException || err instanceof ConflictException) {
    return err;
  }

  if (err instanceof QueryFailedError) {
    const driverError = (err as QueryFailedError & { driverError?: DriverErrorShape }).driverError;
    const dbCode = driverError?.code;

    if (dbCode === 'ER_DUP_ENTRY') {
      return createConflict(
        options.duplicateCode ?? 'DUPLICATE_ENTRY',
        options.duplicateMessage ?? 'Ya existe un registro con esos datos.',
      );
    }

    if (dbCode === 'ER_NO_REFERENCED_ROW_2' || dbCode === 'ER_NO_REFERENCED_ROW') {
      return createBadRequest(
        options.fkNotFoundCode ?? 'REFERENCE_NOT_FOUND',
        options.fkNotFoundMessage ?? 'El registro relacionado indicado no existe.',
      );
    }

    if (dbCode === 'ER_ROW_IS_REFERENCED_2' || dbCode === 'ER_ROW_IS_REFERENCED') {
      return createBadRequest(
        options.fkReferencedCode ?? 'RECORD_IN_USE',
        options.fkReferencedMessage ?? 'No se puede eliminar el registro porque tiene elementos relacionados.',
      );
    }
  }

  return createBadRequest(
    options.defaultCode ?? 'OPERATION_FAILED',
    options.defaultMessage ?? 'No se pudo completar la operación.',
  );
}
