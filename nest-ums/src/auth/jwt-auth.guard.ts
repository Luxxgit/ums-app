import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt"; //così con JwtService possiamo verificare se il token è attivo etc etc.
import {JwtToken} from './auth.service' // importata interfaccia per usarla anche qui.
import { ConfigService } from "@nestjs/config";

//NOTA: scrivo export class JwtAuthguard implements una interface che si chiama CanActivate e poi faccio fix per autocompletameto col metodo canActivate.
//e AGGIUNGO SUBTIO SOPRA @Injectable() + per verificare se rotta può attivarsi o no dipende da jwt--> devbbiamo passare nel costruttore il servizio JwtService!!

@Injectable()
export class JwtAuthGuard implements CanActivate {

    constructor(private jwtService: JwtService, private config: ConfigService) {}

    async canActivate(context: ExecutionContext): Promise<boolean> {
        // Prima cosa è avere accesso alla request (con Postman o Browser), devo leggere il token dalla request, da Cookie o Authorization.
        //Serve a mettere le mani sulla richiesta HTTP che è appena arrivata al server, per poterla esaminare.
        const request = context.switchToHttp().getRequest();
        const token = this.extractToken(request);
        //una volta che ho il token devo fare la verifica per capire se è giusto. Prima verifichiamo per sicurezza che il token ci sia.
        if(!token) {
            throw new UnauthorizedException('Forbidden.')
        }
        try {
        const decoded = await this.jwtService.verifyAsync<JwtToken>(token, {secret: this.config.get<string>('JWT_SECRET')}); //ricorda di passare anche la Secret Key se non non funzia!
        request.user = decoded.user;
        return true;
        } catch(error) {
            throw new UnauthorizedException('Invalid token');
        }
    }
    extractToken(request:any):string | null {
        const header = request.headers.authorization; //se ritornano token in header -->Authorization (impostato in EchoDB in ambiente come Bearer-> ritorna Bearer-sapzio-token)
        if(header) {
            const token = header.split(' ')[1];
            if(token) {
                return token;
            }
        } 
        return request.cookies?.jwt || null;
    }
    //Quel request è proprio l'oggetto della richiesta HTTP in arrivo che il client (che sia EchoAPI, Postman o la tua app Angular) ha appena spedito al server.
}
/* ///////// context: quando una richiesta arriva a una Guard, NestJS le passa un oggetto chiamato context (di tipo ExecutionContext). 
Questo oggetto è una specie di  "scatola nera" che sa tutto sull'esecuzione corrente.

///////////  .switchToHttp(): Poiché NestJS non gestisce solo le normali API web (HTTP), ma supporta anche i WebSocket, i Microservizi e GraphQL,
il context è generico e deve poter gestire tutti questi mondi. Dato che la tua applicazione usa le normali chiamate HTTP (le rotte GET, POST, ecc.), 
con questo metodo dici a NestJS: "Ehi, stringi il campo: so che potresti gestire websocket o altro, ma concentrati sul protocollo HTTP".
Questo trasforma il contesto generico in un contesto specifico per il Web.

//////////   .getRequest(): Ora che siamo nel mondo HTTP, questo metodo estrae l'oggetto request vero e proprio 
// (quello gestito da Express, che è il motore  sotto il cofano di NestJS).
L'oggetto request contiene tutto ciò che il client (Angular) ha spedito al server:
I parametri nell'URL (params)
I dati inviati nel corpo (body
)Gli headers (headers) <--------- È qui che ci interessa di più!

-------------------

JavaScript prende quella stringa dell'header e la taglia ogni volta che trova uno spazio, trasformandola in un array di stringhe
:Indice [0] ---->> "Bearer"Indice [1] $ ---->> "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." (il tuo token)

!!!!!!!!!!!!!! UNA VOLTA FATTA LA GUARD, VADO DOVE LA DEVO USARE: OVVERO NEL CONTROLLER---> users.controller !!!!!!!!!!!!!!!!!!!!!
*/