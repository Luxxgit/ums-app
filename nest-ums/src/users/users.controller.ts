import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Put, UseGuards } from '@nestjs/common'; 
import { User } from './entities/user.entity';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UserDto } from './dto/user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

//Dopo aver impostato IL FILE DI AUTH-GUARD--> AUTH-->jwt.auth.guard.ts, qui USO DECORATORE per USARE LE GUARDS: @UserGuards, con la nostra GUARD:classe JwtAuthGuard.
//RICORDARSI DI IMPORTARE in users.module.ts, tra i providers, AuthService!! + mettere anceh JwtService (se no non li posso iniettare!)
@Controller('users')
@UseGuards(JwtAuthGuard) //BASTA QUESTO: se non passo il token o il token è invalido, dalla jwt-auth-guard ricevo un FALSE, che non mi sblocca le rotte.
export class UsersController {
    constructor(private readonly userService: UsersService) {}
    
    @Get() 
        async getUsers(): Promise<UserDto[]>{ // non più <User[]> dopo il Dto                       
        return this.userService.findAll();                                                                          
    }
    
    @Get(':id')
        async getSingleUser(@Param('id', ParseIntPipe) id:number): Promise<User | null> {
        return this.userService.findOneUser(id);  
    }

    @Post() 
        async createUser(@Body() user: CreateUserDto): Promise<UserDto>{ 
         return this.userService.postUser(user);
    }
    
    @Post('bulk') 
    async createUserss(@Body() users: CreateUserDto[]): Promise<UserDto[]>{ 
        return this.userService.postUserBulk(users);
    }

    @Put(':id') 
        async updateUser(@Param('id', ParseIntPipe) id:number, @Body() userDto: UpdateUserDto): Promise<UserDto>{
        
        return this.userService.upUser(id, userDto);
    } 

    @Delete(':id') 
        async deleteUser(@Param('id', ParseIntPipe) id:number): Promise<boolean> {
        return this.userService.removeUser(id);  
    }
}

