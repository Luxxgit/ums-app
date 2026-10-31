import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { UserDto } from './dto/user.dto';
import { CreateUserDto } from './dto/create-user.dto';
import { UserMapper } from './dto/UserMappper';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {

    constructor(@InjectRepository(User) private readonly usersRepository: Repository<User>) {}

    async findAll(): Promise<UserDto[]> {  //dopo Dto, non più <User[]> 
        //return this.usersRepository.find();       //find è il metodo nativo di TypeORM selezionare tutta  lista utenti con query del tipo SELECT*
        const users = await this.usersRepository.find();
        return users.map((user) => UserMapper.mapUserToUserDto(user));
    }

    async findOneUser(id:number):  Promise<User | null> {
        return this.usersRepository.findOne({     //findeOne() è un metodo nativo di TypeORM per selezionare un utente indicato 
            where: {id: id}                       //devo dire attraverso cosa seleziono l'utente, id es.
        });
    }

    async removeUser(id:number): Promise<boolean> {
        const res = await this.usersRepository.delete(id);  //delete()
        //console.log(res); 
        return Boolean(res.affected);             //perchè da terminal ritornerà  se metto console.log(res) ===>  DeleteResult { raw: [], affected: 0 o 1 a seconda }
    }

    async postUser(user: CreateUserDto): Promise<UserDto> { //metto <user> (e non <UserDto> SE VOGLIO RESTITUIRE L'UTENTE DEL DB COSI COME È.
        // Eventualmente manipoli qui i dati prima di crearli
        // user.email = user.email.toLowerCase();
        const newUser = this.usersRepository.create(user); 
        const created = await this.usersRepository.save(newUser);
        //return created;// Ora il tipo torna perfettamente!

        /*Se vuoi assolutamente restituire un UserDto:
        Allora devi mappare i dati con il new UserDto()), oppure usare una classe di risposta dedicata,
        prendendo i dati da created e mettendoli dentro il DTO.*/

        /// METTIAMO CHE CI SIA LA PASSWORD NELL'UTENTE E NOI NON VOGLIAMO TORNARE LA PASSWORD: NON RITORNO USER MA UN DATA TRANSFERT OBJECT COI CAMPI CHE VOGLIAMO.
        /////////  QUINDI CRAIAMO UserMapper.ts e la parte qui sotto la mettiamo nel mapper!!!! /////////////
        /*const userDto = new UserDto();
        userDto.email = created.email.toLocaleLowerCase();
        userDto.name = created.name;io 
        userDto.lastName = created.lastName.toUpperCase();
        userDto.province = created.province;
        return userDto;*/
        return UserMapper.mapUserToUserDto(created);
    }
    async upUser(id:number, userDto: UpdateUserDto): Promise<UserDto> {
        let user = await this.findOneUser(id);
        if (!user) {
            throw new NotFoundException(`User with id ${id} not found`);
        }
        user = UserMapper.updateUserEntity(user, userDto);
        user = await this.usersRepository.save(user);
        return UserMapper.mapUserToUserDto(user);

    }
}
// NOTA nell' upUser: Invece di riscrivere ogni volta nel Service la riga di TypeORM per cercare un utente (this.usersRepository.findOne({ where: { id } })), 
// crei un solo metodo di servizio (es. findOneUser(id)) che fa quel lavoro.

// NOTA BENE: Nel mondo reale e nelle applicazioni professionali, la mappatura con i DTO si usa assolutamente anche per le funzioni di GET
// (e per tutte le altre risposte), perchè Se nel metodo del GET restituisci l'entità del database così com'è, un utente (o un hacker)
// potrebbe teoricamente vedere dati sensibili (come la password o il codice fiscale) semplicemente facendo una chiamata GET

/* ////////////////////////////// NOTA IMPORTANTE DIFFERENZA TRA CREATE() E SAVE() ////////////////////////////////////////
1. this.usersRepository.create(user) (Sincrono)
Cosa fa: Prende i dati grezzi del DTO e si limita a "istanziare" un oggetto in memoria basato sulla classe Entity 
(cioè crea un oggetto JavaScript locale che rispetta la struttura di User, aggiungendo magari eventuali valori di default).

Perché niente await: Non sta facendo nessuna chiamata di rete o query al database MySQL. È un'operazione che avviene istantaneamente nella memoria RAM del server. 
Di conseguenza, restituisce direttamente l'oggetto User (e non una Promise).

2. this.usersRepository.save(newUser) (Asincrono)
Cosa fa: Prende quell'oggetto preparato in memoria e va fisicamente a scrivere sul database MySQL (eseguendo un comando INSERT).

Perché c'è l'await: Interagire con un database esterno richiede tempo (operazione I/O asincrona). Per questo motivo save() restituisce una Promise,
 e il professore ha giustamente messo await per fermare l'esecuzione 
quel millisecondo necessario finché il database non risponde confermando l'avvenuto salvataggio.*/