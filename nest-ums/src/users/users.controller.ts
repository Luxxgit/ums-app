import { Controller, Get } from '@nestjs/common'; 
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { UsersService } from './users.service';

// Dice a NestJS: "Tutti i metodi all'interno di questa classe risponderanno a indirizzi che iniziano con /users
// IN NETS.JS è DIVERSO DA ANGULAR, DEVO INDICARE CHE VOGLIO INIETTARE QUELLA PROPRIETA'
@Controller('users')

export class UsersController {
    //constructor(@InjectRepository(User) private readonly usersRepository: Repository<User>) {}
    constructor(private userService: UsersService) {} // se spostiamo operazioni in service, ora il costruttore lo usiamo per iniettare il servizio...
    //Il Decoratore sul metodo fa da "Grilletto": @Get() sopra alla funzione dice a NestJS: 
    //"Se qualcuno fa una richiesta HTTP di tipo GET esattamente su quell'indirizzo (/users), devi far scattare questa specifica funzione".

    @Get()
    async getUsers(): Promise<User[]>{                           // ritorna un elenco di utenti, quindi un array. I METODI DEI REPOSITORY RITORNANO UNA PROMISE.
        return this.userService.findAll();                       // con find trova i dati utente
                                                                 // return ['ciao ragazzo', 'hello boy', 'bonjour garcon'];
    }
    //Il return chiude il cerchio: Appena la funzione viene eseguita, NestJS prende quello che restituisce (nel tuo caso l'array di utenti),
    //lo impacchetta automaticamente in formato JSON e lo rispedisce al client (browser o Postman) con uno stato HTTP 200 OK.
    //quindi in tal caso a localhost:3001/users vedremo array di utenti in formato JSON!!
}
