import { Controller, Delete, Get, Param, ParseIntPipe } from '@nestjs/common'; 
import { DriverPackageNotInstalledError, Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { UsersService } from './users.service';

// Dice a NestJS: "Tutti i metodi all'interno di questa classe risponderanno a indirizzi che iniziano con /users
// IN NETS.JS è DIVERSO DA ANGULAR, DEVO INDICARE CHE VOGLIO INIETTARE QUELLA PROPRIETA'
@Controller('users')

export class UsersController {
    constructor(private readonly userService: UsersService) {}

    @Get()
    async getUsers(): Promise<User[]>{                        
        return this.userService.findAll();                                                                          
    }

    @Get(':id') 
    async getSingleUser(@Param('id', ParseIntPipe) id:number): Promise<User | null> {
        return this.userService.findOneUser(id);  
        //prende l'oggetto resituito dal Service e in automatico, col return, lo trasforma in JSON,
        //lo inserisce nel corpo (body) di una risposta HTTP con codice 200 OK e lo spedice di ritorno al client che aveva fatto la chiamata: LI MI MOSTRA L'UTENTE!
    }

    @Delete(':id') 
    async deleteUser(@Param('id', ParseIntPipe) id:number): Promise<boolean> {
        return this.userService.removeUser(id);  
        //prende l'oggetto resituito dal Service e in automatico, col return, lo trasforma in JSON,
        //lo inserisce nel corpo (body) di una risposta HTTP con codice 200 OK e lo spedice di ritorno al client che aveva fatto la chiamata: LI MI MOSTRA L'UTENTE!
    }

}
//@Param('id'): È il "gancio" che dice: "Prendi il PARAMETRO della rotta :id che si trova nell'URL e assegnalo a questa variabile".
//@Query('id'): ci dice di prendere l'id della QUERY, è diverso, per quello è da specificare @Param
//id: number: È la variabile dove verrà salvato quel valore (se usi le pipe di validazione di NestJS, verrà anche convertito automaticamente da stringa a numero).
// METTO ParseIntPipe: pipe, che fa il parse di un numero integer e genera errori se quello che passiamo nell'url non è un numero!!

/* parseInt()  ---  Nel contesto delle API e del web, quando ricevi un parametro dall'URL (come un ID: /users/5) o da un input di un form, 
arriva sempre sotto forma di stringa (es. "5"), anche se rappresenta un numero.  -----  Pipe di NestJS (come ParseIntPipe) che lo fanno in automatico per te! */

/*il flusso è:
1- L'utente fa una richiesta a /users/5
2- Il @Get(':id') intercetta la rotta
3- Il @Param('id') estrae quel 5 dall'URL
4- Tu lo passi a this.userService.findOneUser(id) per cercarlo nel database!
*/