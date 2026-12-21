import { Catch, HttpException, Logger } from '@nestjs/common';
import type { ArgumentsHost, ExceptionFilter } from '@nestjs/common';
import type { Request, Response } from 'express';

interface ErrorBody {
  message?: string | string[];
}

// value is ErrorBody Es el Type Predicate. Le comunica a TypeScript que, si la función devuelve true, puede tratar value como ErrorBody.
function isErrorBody(value: unknown): value is ErrorBody {
  return (
    typeof value === 'object' &&
    value !== null &&
    'message' in value &&
    (typeof value.message === 'string' || Array.isArray(value.message) && value.message.every(item => typeof item === 'string'))
  );
}

@Catch()
export class FiltroErrores implements ExceptionFilter {
  private readonly logger = new Logger(FiltroErrores.name);

  // este método recibe y coordina. Es el punto de entrada y Nestjs lo ejecuta cuando se produce una excepción capturada por @Catch()
  catch(exception: unknown, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const request = ctx.getRequest<Request>();
    const response = ctx.getResponse<Response>();

    let status = 500;
    let message = 'Error interno del servidor.';
    let details: string[] = [];

    if (exception instanceof HttpException) {
      const error = this.getHttpError(exception);
      status = error.status;
      message = error.message;
      details = error.details;
    } else {
      this.logger.error(
        'Error inesperado en el servidor.',
        exception instanceof Error ? exception.stack : String(exception),
      );
    }

    response.status(status).json({
      estado: status,
      mensaje: message,
      detalles: details,
      ruta: request.originalUrl,
      fecha: new Date().toISOString(),
    });
  }

  private getHttpError(exception: HttpException) {
    const status = exception.getStatus();
    const errorResponse = exception.getResponse();

    if (typeof errorResponse === 'string') {
      return {
        status,
        message: errorResponse,
        details: [],
      };
    }

    if (isErrorBody(errorResponse)) {
      const details = Array.isArray(errorResponse.message)
        ? errorResponse.message
        : [];
      const message =
        typeof errorResponse.message === 'string'
          ? errorResponse.message
          : 'Error en la solicitud';
      return {
        status,
        message,
        details,
      };
    }

    return {
      status,
      message: 'Error en la solicitud.',
      details: [],
    };
  }
}
