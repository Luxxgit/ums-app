import { HttpInterceptorFn } from '@angular/common/http';
import { AuthService } from '../services/auth.service';
import { inject } from '@angular/core';

//NOTA: Da Angular 15+ non si usa più una classe e costruttore etc, ma una funzione, come di seguito.
//Quindi no proprietà dentro ma const + inject() e non next.handle(req) bensì next(req).
//INOLTRE BISOGNA REGISTRARE L'INTERCEPTOR IN ANGULAR! --> nel mio caso nei providers in app.module.ts

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const authToken = authService.getToken();
  //clono la richiesta e rimpiazzo l'header originale con il clone dell'header, aggiornato con l'authorization.
  //In Angular moderno, gli oggetti req (Request) sono immutabili (non puoi modificarli direttamente scrivendo req.headers = ...).

  // 1. Se non c'è il token, passiamo la richiesta originale così com'è
  if(!authToken){
    return next(req);
  }
  // 2. Se il token c'è, cloniamo la richiesta e aggiungiamo l'header Authorization
  const authRequ = req.clone({
    headers: req.headers.set('Authorization', 'Bearer ' + authToken)
  });
  // 3. Mandiamo avanti la richiesta CLONATA (con il token dentro!)
  return next(authRequ)
};
