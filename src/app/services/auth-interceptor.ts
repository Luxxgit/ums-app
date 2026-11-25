import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { AuthService } from '../services/auth.service';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';

export const authInterceptor: HttpInterceptorFn = (req, next) => {

  const authService = inject(AuthService);
  const authToken = authService.getToken();
  let authRequ = req;

  if (authToken) {
      authRequ = req.clone(
        {
          headers: req.headers.set('Authorization', 'Bearer ' + authToken)
        }
      );
  }
  return next(authRequ).pipe(
    catchError((error: HttpErrorResponse) => {
      //console.error(error);
      return throwError(() => error.error ?? error.message) //error.error come oggetto JSON QUI SU, LO LANCIO AL COMPONENTE SIGNUP.COMPONENTE
    })
  );
};
