import { Injectable } from '@angular/core';
import {
  HttpInterceptor,
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpResponse,
  HttpErrorResponse
} from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';

@Injectable()
export class MyHttpInterceptor implements HttpInterceptor {
    Token :any;
    
  intercept(
    request: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {
    // Modify or log the outgoing request
    if("TOKEN" in localStorage){
        this.Token = localStorage.getItem('TOKEN');
    }


    // You can modify the request headers here if needed
    const modifiedRequest = request.clone({
      setHeaders: {
        "Content-Type" : "application/json; charset=utf-8",
        Authorization: 'Bearer '+`${this.Token}`
      }
    });

    // Pass the modified request to the next handler
    return next.handle(modifiedRequest).pipe(
      tap((event: HttpEvent<any>) => {
        // Log successful responses if needed
        if (event instanceof HttpResponse) {
        }
      }),
      catchError((error: HttpErrorResponse) => {
        // Handle errors
        return throwError(error);
      })
    );
  }
}
