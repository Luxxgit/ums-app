import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { UserDto } from './dto/user.dto';
import { CreateUserDto } from './dto/create-user.dto';
import { UserMapper } from './dto/UserMappper';
import { UpdateUserDto } from './dto/update-user.dto';
import { RegisterDto } from '../auth/dto/register.dto';

@Injectable()
export class UsersService {
    constructor(@InjectRepository(User) private readonly usersRepository: Repository<User>) {}

    async findAll(): Promise<UserDto[]> { 
        const users = await this.usersRepository.find();
        return users.map((user) => UserMapper.mapUserToUserDto(user));
    }

    async findOneUser(id:number):  Promise<User | null> {
        return this.usersRepository.findOne({ //findeOne() è un metodo nativo di TypeORM per selezionare un utente indicato 
            where: {id: id}                      
        });
    }

    async findOneByEmail(email: string): Promise<User | null> { //creato da auth.controller per controllo REGISTER() se utente già presente o meno.
        return this.usersRepository.findOneBy({ //findeOneBy() è un metodo nativo di TypeORM per selezionare es. email:email
              email,                   
        });
    }

    async removeUser(id:number): Promise<boolean> {
        const res = await this.usersRepository.delete(id);  //delete()
        //console.log(res); 
        return Boolean(res.affected);
    }

    async postUser(user: CreateUserDto | RegisterDto): Promise<UserDto> { 
        const newUser = this.usersRepository.create(user); 
        const created = await this.usersRepository.save(newUser);

        return UserMapper.mapUserToUserDto(created);
    }

    async postUserBulk(users: CreateUserDto[]): Promise<UserDto[]> { 
    const newUsers = this.usersRepository.create(users); 
    const createds = await this.usersRepository.save(newUsers);

    return UserMapper.mapUsersToUserDtos(createds);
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

/* NOTA: Quando scrivi this.usersRepository.findOneBy(...), TypeORM traduce quella chiamata in una vera query SQL
 (sotto il cofano parte una richiesta simile a SELECT * FROM user WHERE email = ?). Il server deve uscire, 
 parlare con il database (che magari è su un altro server o su disco) e aspettare che risponda.*/