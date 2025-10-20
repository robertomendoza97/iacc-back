import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { catchError } from 'rxjs/operators';
import { Observable, throwError } from 'rxjs';

@Injectable()
export class ErrorLoggingInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    return next.handle().pipe(
      catchError((err) => {
        const request = context.switchToHttp().getRequest();
        const method = request.method;
        const url = request.url;

        console.error(`🚨 Error occurred:
        Method: ${method}
        URL: ${url}
        Message: ${err.message}
        Stack: ${err.stack}`);

        return throwError(() => err);
      }),
    );
  }
}
