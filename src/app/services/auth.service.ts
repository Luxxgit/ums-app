import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
    //private isLoggedInSubject: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(this.hasToken()); 
    //vedi funzione scritta giu vero o falso -- decido di fare codice piu pulito e metto in costruttore la seconda parte new etc etc
    private  token = '1234assssssss';
    private isLoggedInSubject: BehaviorSubject<boolean>; ///// USIAMO PER GESTIRE PARTE INTERNA
    //*****
    public isLoggedIn$: Observable<boolean>;  ///// USIAMO PER GESTIRE ALL'ESTERNO -- dollaro perchè è un observable!!

    constructor(){
        this.isLoggedInSubject = new BehaviorSubject<boolean>(this.hasToken()); 
        this.isLoggedIn$ = this.isLoggedInSubject.asObservable(); // castiamo ad observable
    }

    signIn(email: string, password: string):void {
        //console.log(email, password);
        //salviamo un token finto per usare la funzione poi hadToken. // setItem è un metodo della localStorage
        //per ora mettiamo cosi ma ci sarebbe chiamata al db per avere il token e this.token sarebbe il token ritornato dal db, per ora ok cosi.
        localStorage.setItem('jwt', this.token ); //poi in logout mettiamo il token a null, o lo eliminiamo con removeItem()
        //ora dobbiao emettere un evento che sia asoltato nella navbar - FACCIAMO UN OBSERVABLE SOLO PER IL MONDO ESTERNO, QUINDI PUBLIC *****
        this.isLoggedInSubject.next(true);
    }

    signUp(username: string, email: string, password: string):void {
        //per ora mettiamo cosi ma ci sarebbe chiamata al db per avere il token e this.token sarebbe il token ritornato dal db, per ora ok cosi.
        localStorage.setItem('jwt', this.token );
        this.isLoggedInSubject.next(true);
    }

    logOut():void {
        localStorage.removeItem('jwt');
        this.isLoggedInSubject.next(false);
    }
    
    isUserLogin():boolean {
    //return false;
    return this.hasToken();
    }

    private hasToken(): boolean {
        // Controlliamo se siamo nel browser prima di usare localStorage
        if (typeof window === 'undefined') {
            return false; // Se siamo sul server, diciamo che non c'è nessun token
        }
        return Boolean(localStorage.getItem('jwt'));
    }
}