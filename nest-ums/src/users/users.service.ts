import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';

@Injectable()
export class UsersService {

    constructor(@InjectRepository(User) private readonly usersRepository: Repository<User>) {}

    async findAll(): Promise<User[]> {  //findAll() è solo una convenzione standard molto diffusa per indicare la rotta o la funzione che recupera una lista di elementi.
        
        return this.usersRepository.find();  //find è un metodo nativo di TypeORM per eseguire una query SELECT * sulla tabella utenti

    }


}
