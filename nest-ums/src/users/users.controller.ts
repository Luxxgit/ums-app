import { Controller, Get } from '@nestjs/common'; 

@Controller('users') // Dice a NestJS: "Tutti i metodi all'interno di questa classe risponderanno a indirizzi che iniziano con /users
export class UsersController {
    //Il Decoratore sul metodo fa da "Grilletto": @Get() sopra alla funzione dice a NestJS: 
    //"Se qualcuno fa una richiesta HTTP di tipo GET esattamente su quell'indirizzo (/users), devi far scattare questa specifica funzione".
    @Get()
    getHello(): string[] {
        return ['ciao ragazzo', 'hello boy', 'bonjour garcon'];
    }
    //Il return chiude il cerchio: Appena la funzione viene eseguita, NestJS prende quello che restituisce (nel tuo caso l'array di stringhe),
    //lo impacchetta automaticamente in formato JSON e lo rispedisce al client (browser o Postman) con uno stato HTTP 200 OK.
}
