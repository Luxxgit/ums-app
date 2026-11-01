import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Put } from '@nestjs/common'; 
import { User } from './entities/user.entity';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UserDto } from './dto/user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

// Dice a NestJS: "Tutti i metodi all'interno di questa classe risponderanno a indirizzi che iniziano con /users
// IN NETS.JS è DIVERSO DA ANGULAR, DEVO INDICARE CHE VOGLIO INIETTARE QUELLA PROPRIETA'

////Stai dicendo a NestJS la rotta (il prefisso dell'URL) per tutte le richieste gestite da questo controller, 
//per raggiungere quell'endpoint e vedere il file JSON, dovrai più digitare http://localhost:3001/users, se mettessi 'users-link' dovrei digitare /users-link es.
@Controller('users') 
export class UsersController {
    constructor(private readonly userService: UsersService) {}

    @Get() // per visualizzare lista in 3001 lista utenti
        async getUsers(): Promise<UserDto[]>{ // non più <User[]> dopo il Dto                       
        return this.userService.findAll();                                                                          
    }
    
    @Get(':id') // per visualizzare in 3001 un utente specifico
    /// ParseIntPipe in automatico fa il parse del numero e genera errori se quello che passo nell'url non è un numero.
        async getSingleUser(@Param('id', ParseIntPipe) id:number): Promise<User | null> {
        return this.userService.findOneUser(id);  
    }

    @Post() // per caricare nuovo utente
        async createUser(@Body() user: CreateUserDto): Promise<UserDto>{ // ricevo un oggetto di tipo CreateUserDto
        //return user;   // avendo tipizzato user con il tipo CreateUserDto ho poi l'autocomplete 
         return this.userService.postUser(user);
    }
    
    @Put(':id') // per aggiornare utente specifico // avevo messo Patch ma uso Put perchè in Angular avevo messo Put come tipo di modifica
        async updateUser(@Param('id', ParseIntPipe) id:number, @Body() userDto: UpdateUserDto): Promise<UserDto>{
        
        return this.userService.upUser(id, userDto);
    } 

    @Delete(':id') // per cancellare utente specifico
        async deleteUser(@Param('id', ParseIntPipe) id:number): Promise<boolean> {
        return this.userService.removeUser(id);  
    }
}

