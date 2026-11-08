import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of, switchMap } from 'rxjs';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';
//HttpClient è una classe di servizio fornita da Angular che ha il compito di comunicare con il mondo esterno tramite protocollo HTTP.
//E' lo strumento che usi per effettuare le richieste al tuo backend (es. Nestjs nel nostro caso).
export interface UserData {
    email: string;
    name: string;
    lastName: string;
}
export interface UserAuthData {
    email: string;  //email e password non opzionali perchè ne abbiamo bisogno sia per signIn che per signUp
    name?: string;
    lastName?: string;
    password: string;
}
export interface JwtToken {
    access_token: string;
    expires_in: number,
    user: UserData;
}

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    //private token = '1234assssssss';
    ///AGGIUNTE VARIABILI D'AMBIENTE PER COLLEGAMENTO A http://localhost:3001/auth/ + inject HttpClient  nel constructor
    ///così poi trasformiamo la chiamata signIn che semplicemente aggiunge un dato in localStorage in una chiamata al Server
    private AUTH_URL = environment.API_AUTH_URL;

    private isLoggedInSubject: BehaviorSubject<boolean>; ///// USIAMO PER GESTIRE PARTE INTERNA
    public isLoggedIn$: Observable<boolean>;///USIAMO PER GESTIRE ALL'ESTERNO -- dollaro perchè è un observable!! v.navbar
    private currentUserSubject = new BehaviorSubject<UserData | null>(null); // per dati user in navbar --> e garda sotto in  getUserAuth()
    public currentUser$ = this.currentUserSubject.asObservable();// per dati user in navbar

    constructor(private http: HttpClient) {
        this.isLoggedInSubject = new BehaviorSubject<boolean>(this.hasToken());
        this.isLoggedIn$ = this.isLoggedInSubject.asObservable(); // castiamo ad observable -- uso per navbar
        const user = this.getUser();
        if(user) {
            this.currentUserSubject.next(user);
        }
    }
    //rendiamo signIn una chiamata al server (di tipo post: indirizzo è quello che uso anche per test EchoDB: http://localhost:3001/auth/login, payload, ev.headers
    //// NOTA: per signIn e signOut, POSSO FARE, VISTO CHE LOGICA DA RETURN E PIPE ETC UGUALE, UN METODO, CON IL REFACTORING AUTO DI VISUAL STUDIO CODE.
    //// cambiamo solo cosa passiamo, vedi interface su.
    signIn(email: string, password: string): Observable<UserData> {
        // 1. Fa la richiesta POST al backend NestJS (es. http://localhost:3001/auth/login)
        return this.getUserAuth({email, password} , 'login');
    }

    private getUserAuth(user:UserAuthData, url:string): Observable<UserData> {
        return this.http.post<JwtToken>(this.AUTH_URL + url, user) //payload ora è user
            // 2. Intercetta la risposta del server (che contiene il token e i dati utente)
            .pipe(switchMap(response => {
                // 3. Salva il token JWT nel localStorage del browser
                localStorage.setItem('jwt', response.access_token);
                // 4. Salva i dati dell'utente convertendoli in stringa JSON
                localStorage.setItem('user', JSON.stringify(response.user));
                // 5. Avvisa l'app che adesso l'utente è loggato (passa a true)
                this.isLoggedInSubject.next(true);
                this.currentUserSubject.next(response.user); 
                // 6. Restituisce i dati utente sotto forma di Observable al componente
                return of(response.user);

            }));
    }

    signUp(email: string, password: string, name: string): Observable<UserData> {
        // 1. Fa la richiesta POST al backend NestJS (es. http://localhost:3001/auth/login)
        return this.getUserAuth({email, name, password} , 'register');
        //per ora mettiamo cosi ma ci sarebbe chiamata al db per avere il token e this.token sarebbe il token ritornato dal db, per ora ok cosi.
        /*localStorage.setItem('jwt', this.token );
        this.isLoggedInSubject.next(true);*/
    }

    logOut(): void {
        localStorage.removeItem('jwt');
        localStorage.removeItem('user');
        this.isLoggedInSubject.next(false);
        this.currentUserSubject.next(null);
    }

    isUserLogin(): boolean {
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
        //Anche  se getToken() non viene chiamato direttamente nel costruttore, viene chiamato dall'authInterceptor 
        //ogni volta che parte una richiesta HTTP (const authToken = authService.getToken(). Se nella tua applicazione
        //c'è un componente che fa una chiamata HTTP (ad esempio per caricare la lista utenti) durante il rendering della pagina sul server (SSR)
        //il server va in crash immediato con ReferenceError: window is not defined, perché Node.js sul server non sa cosa sia window
        if (typeof window === 'undefined') {
        return null;
    }
        return window.localStorage.getItem('jwt') ?? null;//ci prende IL VALORE di jwt
    }
    public getUser(): UserData | null {
        // SE SIAMO SUL SERVER, window non esiste: usciamo subito restituendo null
        if (typeof window === 'undefined') {
            return null; // Se siamo sul server, diciamo che non c'è nessun token
        }
        // 1. Andiamo a leggere 'user' dal localStorage
        const user = window.localStorage.getItem('user') ?? null;
        // 2. Se non c'è (utente non loggato), restituisce null
        if(!user) {
            return null;
        }
        // 3. Se c'è, lo riconvertiamo da stringa a oggetto JavaScript con JSON.parse
        return JSON.parse(user);
    }
}