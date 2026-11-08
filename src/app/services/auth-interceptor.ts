import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { AuthService } from '../services/auth.service';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';

//NOTA: Da Angular 15+ non si usa più una classe e costruttore etc, ma una funzione, come di seguito.
//Quindi no proprietà dentro ma const + inject() e non next.handle(req) bensì next(req).
//INOLTRE BISOGNA REGISTRARE L'INTERCEPTOR IN ANGULAR! --> nel mio caso nei providers in app.module.ts

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const authToken = authService.getToken();
  let authRequ = req;
  //clono la richiesta e rimpiazzo l'header originale con il clone dell'header, aggiornato con l'authorization.
  //In Angular moderno, gli oggetti req (Request) sono immutabili (non puoi modificarli direttamente scrivendo req.headers = ...).

  if (authToken) {
    authRequ = req.clone({
      headers: req.headers.set('Authorization', 'Bearer ' + authToken)
    });
  }
  //catchError è un operatore di RxJS che intercetta tutte le risposte che siano risposte diverse da 200!!
  //riceverà l'errore e posso gestire cosa fare con error, una volta gestito, posso ritornare comunque l'errore già in un altro modo, es. verificando il tipo
  //o ritornando un messaggio.
  return next(authRequ).pipe(
    //attenta, quell'error lo posso chiamare anche response o pippo o sim, 
    //è comunque la risposta di errore error, un oggetto JSON CHE CONTIENE  ( VEDI FACENDO  in catchError il console.error(error))
    /*{
      "statusCode": 409,
      "message": "User email already taken.",
      "error": "Conflict"
    }*/
    catchError((error: HttpErrorResponse) => {

      console.error(error);
      
      return throwError(() => error.error ?? error.message) //error.error come oggetto JSON QUI SU, LO LANCIO AL COMPONENTE SIGNUP.COMPONENTE
      //!!!!!!!!!!!! !NOTA: MENTRE SVILUPPO QUI SISTEMO ANCHE SINGUP.COMPONENTS.TS PER AGGIUNGERE A SUBSCRIBE LA GESTIONE DEGLI ERRORI!!!!!!!
     
    })
  );
};
/*-- fatto così prima di gestire gli errori http in maniera centralizzata:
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
  return next(authRequ)*/