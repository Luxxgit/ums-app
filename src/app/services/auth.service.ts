import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of, switchMap } from 'rxjs';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';

export interface UserData {
    email: string;
    name: string;
    userName: string;
}
export interface JwtToken {
    access_token:string;
    expires_in: number,
    user: UserData;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
    private  token = '1234assssssss';
    ///AGGIUNTE VARIABILI D'AMBIENTE PER COLLEGAMENTO A http://localhost:3001/auth/ + inject HttpClient  nel constructor
    ///così poi trasformiamo la chiamata signIn che semplicemente aggiunge un dato in localStorage in una chiamata al Server
    private AUTH_URL = environment.API_AUTH_URL;

    private isLoggedInSubject: BehaviorSubject<boolean>; ///// USIAMO PER GESTIRE PARTE INTERNA
    public isLoggedIn$: Observable<boolean>;///USIAMO PER GESTIRE ALL'ESTERNO -- dollaro perchè è un observable!!

    constructor(private http: HttpClient){
        this.isLoggedInSubject = new BehaviorSubject<boolean>(this.hasToken()); 
        this.isLoggedIn$ = this.isLoggedInSubject.asObservable(); // castiamo ad observable
    }
    //rendiamo signIn una chiamata al server (di tipo post: indirizzo è quello che uso anche per test EchoDB: http://localhost:3001/auth/login, payload, ev.headers
    signIn(email: string, password: string):Observable<UserData> {
        // 1. Fa la richiesta POST al backend NestJS (es. http://localhost:3001/auth/login)
        return this.http.post<JwtToken>(this.AUTH_URL + 'login', {email, password})
        // 2. Intercetta la risposta del server (che contiene il token e i dati utente)
        .pipe(switchMap(response => {
            // 3. Salva il token JWT nel localStorage del browser
            localStorage.setItem('jwt', response.access_token); 
            // 4. Salva i dati dell'utente convertendoli in stringa JSON
            localStorage.setItem('user', JSON.stringify(response.user)); 
            // 5. Avvisa l'app che adesso l'utente è loggato (passa a true)
            this.isLoggedInSubject.next(true);
            // 6. Restituisce i dati utente sotto forma di Observable al componente
            return of(response.user);
            
        })); //chiamiamo ora questo metodo al componente login
        /*localStorage.setItem('jwt', this.token ); 
        this.isLoggedInSubject.next(true);*/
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
    //Metodo pubblico per prendere il token
    public getToken(): string | null {
        return window.localStorage.getItem('jwt') ?? null;
    }
}