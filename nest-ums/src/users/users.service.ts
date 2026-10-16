import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';

@Injectable()
export class UsersService {
   
    constructor(@InjectRepository(User) private readonly usersRepository: Repository<User>) {}

    async findAll(): Promise<User[]> {  
        return this.usersRepository.find();       //find è il metodo nativo di TypeORM selezionare tutta  lista utenti con query del tipo SELECT*
    }

    async findOneUser(id:number):  Promise<User | null> {
        return this.usersRepository.findOne({     //findeOne() è un metodo nativo di TypeORM per selezionare un utente indicato 
            where: {id: id}
        });
    }
    async removeUser(id:number): Promise<boolean> {
        const res = await this.usersRepository.delete(id);
        console.log(res); //DeleteResult { raw: [], affected: 1 }
        return Boolean(res.affected); //0 è false vuol dire che non avrà fatto nulla, se no true perchè uguale a 1 o >1 e vuol dire che ha eliminato il record
        
    }
}
