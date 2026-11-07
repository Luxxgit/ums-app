import { Body, Controller, Post, Res } from '@nestjs/common';
import express from 'express'; // <-- ECCOLO QUI! Mancava questo import
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { ConfigService } from '@nestjs/config';

@Controller('auth')
export class AuthController {

    constructor(private readonly authService: AuthService, private config: ConfigService) { }
    //RICORDA DI AGGIORNARE MAIN.TS PER IL cors {credentials:true}
    getCookieConf() {
        const secure = this.config.get<string>('SECURE_COOKIE');
        const ttl = this.config.get<number>('TTL_COOKIE') ?? 3600000;
        const result = {
            httpOnly: true,
            //controllo di seguito perchè la variabile da .env me la prende come stringa! 
            secure: secure === 'false' || secure === '0' ? false : true,
            maxAge: +ttl,
        };
        console.log(result);
        return result;
    }

    // Risponderà a POST /auth/register
    @Post('register')
    async register(@Body() registerDto: RegisterDto, @Res() res: express.Response) {
        const result = await this.authService.registerServ(registerDto);
        res.cookie('jwt', result.access_token, this.getCookieConf());
        return res.send(result);
    }
    // Risponderà a POST /auth/login
    @Post('login')
    async login(@Body() loginDto: LoginDto, @Res() res: express.Response) {
        const result = await this.authService.loginServ(loginDto);
        res.cookie('jwt', result.access_token, this.getCookieConf());
        return res.send(result);
        //Intanto faccio come nel corso: mando sia in body l'oggetto JwtToken che il cookie, per verificare nei test entrambi.
        //ATTENTA!! SE LASCI RES NON PUOI SCRIVERE SOLO RETURN DEVI USARE RES.SEN O RES.JSON!!

        
        /*questo modo corretto SOLO TOKEN const result = await this.authService.loginServ(loginDto);
        res.send(result)*/
        //return this.authService.loginServ(loginDto);// lo posso usare se tolgo Res
        /**se scrivo solo questo return, 
        *Mando tutto nel Body della risposta in formato JSON.
        Lato Frontend (Angular): Deve estrarre il token dal JSON e salvarlo manualmente nel localStorage del browser.
        Per le richieste successive: Il frontend deve rimettere quel token a mano dentro l'header Authorization: Bearer <token>.
        */
        /*//// MODO CORRETTO SE VOGLIO USERE I COOKIE PER LA SICUREZZZA, NON SALVANDO TOKEN NEL LOCALSTORAGE, IL TOKEN NON DEVE TROVARSI NEL BODY DELLA RISPOSTA:
        //se voglio tornare il token in un COOKIE e non cosi avere il  token lato client da immagazzinare in localStorage,
        //non faccciamo subito return + inietto response. INSTALLARE COOKIE PARSER. IMPORTARE *****IN MAIN.TS***** IL COOKIE PARSER, vedi il file.
        //parsifica i cookie per noi e li mette in array di cookie (cookieParser, vedi main.ts)
        const result = await this.authService.loginServ(loginDto);
        // 1. Metti il token al sicuro nel cookie HTTP-only (invisibile a JS)
        res.cookie('jwt', result.access_token, {
            httpOnly: true,
            secure: this.config.get<boolean>('SECURE_COOKIE'),
            maxAge: this.config.get<number>('TTL_COOKIE'),
           //secure: false //********** true in produzione con HTTPS, false se siamo in fase di test in HTTP ********
        });
        // 2. Nel body mandi SOLO i dati dell'utente, ESCLUDENDO il token!
        return res.send({
           message: "Login effettuato con successo",
           user: result.user // Metti qui nome, email, ecc. (ma NON result.access_token)
        });
        */
    }
}
/* NOTA: Quel @Body() registerDto: RegisterDto scritto esattamente lì dentro 
non è solo un "promemoria" per te o per TypeScript, ma è un ORDINE DIRETTO che dai al framework.
stai dicendo a NestJS: "Prendi il JSON grezzo che arriva dalla richiesta HTTP e trasformalo in un'istanza di questa classe specifica".
Questo attraverso il ValidationPipe.

A COSA SERVE IL COOKIE-PARSER: 
I cookie non viaggiano "magicamente" nel server: fisicamente, viaggiano dentro gli header della richiesta HTTP in entrata,
dentro un header specifico chiamato proprio Cookie (es. Cookie: jwt=eyJhbGci...).
Tuttavia, c'è un piccolo problema di base in Node.js/Express: quando arriva quell'header Cookie, Express lo legge come una lunghissima stringa grezza e confusa.

È qui che entra in gioco cookie-parser che hai messo nel main.ts: quel pacchetto intercetta la richiesta, prende quella stringa grezza dall'header,
la "spacchetta" e la trasforma in un comodo oggetto JavaScript chiamato request.cookies.
Di conseguenza, quando scrivi request.cookies.jwt, stai dicendo: "Prendi l'oggetto dei cookie (che il parser ha estratto dall'header della richiesta)
e dammi il valore di quello che si chiama jwt".
*/