import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of, switchMap } from 'rxjs';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { jwtDecode, JwtPayload } from 'jwt-decode'

export interface UserData {
    email: string;
    username: string;
    lastName?: string;
    name?: string;
}
export interface UserAuthData {
    email: string;  //email e password non opzionali perchè ne abbiamo bisogno sia per signIn che per signUp
    name?: string;
    lastName?: string;
    username?: string;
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
    signIn(email: string, password: string): Observable<UserData> {
        // 1. Fa la richiesta POST al backend NestJS (es. http://localhost:3001/auth/login)
        return this.getUserAuth({email, password} , 'login');
    }

    private getUserAuth(user:UserAuthData, url:string): Observable<UserData> {
        return this.http.post<JwtToken>(this.AUTH_URL + url, user) //payload ora è user
            .pipe(switchMap(response => {
                localStorage.setItem('jwt', response.access_token);
                localStorage.setItem('user', JSON.stringify(response.user));
                this.isLoggedInSubject.next(true);
                this.currentUserSubject.next(response.user); 
                return of(response.user);

            }));
    }

    /*signUp(username: string, email: string, password: string): Observable<UserData> {
        // 1. Fa la richiesta POST al backend NestJS (es. http://localhost:3001/auth/login)
        return this.getUserAuth({email, username, password} , 'register');
    }*/
   signUp(credentials: {username: string, email: string, password: string}): Observable<UserData> {
        // 1. Fa la richiesta POST al backend NestJS (es. http://localhost:3001/auth/login)
        return this.getUserAuth(credentials , 'register');
    }

    logOut(): void {
        localStorage.removeItem('jwt');
        localStorage.removeItem('user');
        this.isLoggedInSubject.next(false);
        this.currentUserSubject.next(null);
    }

    isUserLogin(): boolean {
        //return false;
        //return this.hasToken();
        return this.isJwtValid()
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
        if (typeof window === 'undefined') {
        return null;
    }
        return window.localStorage.getItem('jwt') ?? null;//ci prende IL VALORE di jwt
    }
    public getUser(): UserData | null {
        if (typeof window === 'undefined') {
            return null; // Se siamo sul server, diciamo che non c'è nessun token
        }
        const user = window.localStorage.getItem('user') ?? null;
        if(!user) {
            return null;
        }
        return JSON.parse(user);
    }
    /**
     * isValidToken() PUBLIC
     */
    public isValidToken(token: string):boolean {
        if(!token) return false;

        try {
            const decoded:JwtPayload = jwtDecode(token);
            const currTime = Date.now()/1000; //mi da i millisecondi e divido1000 per avere i secondi!!
            if(!decoded.exp) return false;
            return decoded.exp > currTime;
        } catch (error) {return false}
    }
    /**
     * isJwtValid () PUBLIC ************ chiameremo da authService **********+
     */
    public isJwtValid (): boolean {
        const token = this.getToken();
        return token ? this.isValidToken(token) : false; 
    }
    /////////////// POSSO METTERE ORA IN isUserLog() {} già prevista su e ora la popoliamo.
}
/*NOTA: in con jwtDecode ottengo un oggetto cosi 
{
    foo: "bar", qualsiasi dato personalizzato che metto io (es. email, ruolo, ID utente)
    exp:  1393286893, quando scade il token
    iat: 1393286893  quando il server ha generato il token
}
*/
/* JwtPayload è una interface già presente in Jwt Decode*/
/* jwtDecode() se guardo doc metodo, può sollevare un'eccezione, quindi metto un try / catch */