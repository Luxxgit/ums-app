import { ActivatedRouteSnapshot, CanActivateFn, Router, RouterStateSnapshot } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { inject } from '@angular/core';

export const activateUsersFnGuard: CanActivateFn = (route:ActivatedRouteSnapshot, state: RouterStateSnapshot ) => {
  //return true;//return false;
  //iniettiamo il servizio auth-service 
  const auth: AuthService = inject(AuthService);
  //return auth.isUserLogin(); cosi in pratica mi naviga le rotte se in isUserLogin() {} ho solo return true;
  if(auth.isUserLogin()) {
    return true;
  } else {
    /*const router = inject(Router);
    router.navigate(['login']);
    return false;*/ // TODO: riattivare quando auth/NestJS è online
    return true;
  }
};
