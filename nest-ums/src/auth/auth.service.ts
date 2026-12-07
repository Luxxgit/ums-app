import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UserDto } from '../users/dto/user.dto';

//metto interfaccia che poi uso qui e importo in JWT-AUTH.GUARDS.TS
interface JwtUserData {
    email: string;
    name: string;
    lastName: string;
}
export interface JwtToken {
    access_token:string;
    expires_in: number,
    user: JwtUserData;
}
@Injectable()
export class AuthService {
    constructor(
        private readonly usersService: UsersService,
        private readonly jwtService: JwtService) { }

    async registerServ(registerDto: RegisterDto): Promise<JwtToken> {
        if (!registerDto.email) {
            throw new ConflictException('Wrong email');
        }
        //return []; //Prima cosa per registrazione effettiva è verificare se l'utente esiste già // creiamo metodo per cercare user tramite email.
        const userExists = await this.usersService.findOneByEmail(registerDto.email);
        if (userExists) {
            throw new ConflictException('User email already taken.');
        }
        if (!registerDto.password) {
            throw new ConflictException('Wrong password');
        }
        const hashedPassword = await bcrypt.hash(registerDto.password, 12);
        const newUser = await this.usersService.postUser({
            ...registerDto,
            name: registerDto.username ?? registerDto.name,
            password: hashedPassword,
        });
        const { access_token, exp } = this.generateToken(newUser);

        const returnPayload = this.generatePayload(access_token, exp, newUser);
        return returnPayload;
    }
    private generateToken(newUser: UserDto) {
        const payload = { email: newUser.email, sub: newUser.id };
        const access_token = this.jwtService.sign(payload);
        const tokenData = this.jwtService.decode(access_token);
        console.log(tokenData);
        const exp = tokenData['exp'] * 1000 - new Date().getTime();
        return { access_token, exp };
    }
    private generatePayload(access_token: string, exp: number, user: UserDto): JwtToken  {
        return {
            access_token,
            expires_in: exp,
            user: {
                email: user.email,
                name: user.name,
                lastName: user.lastName
            }
        }
    }

    async loginServ(loginDto: LoginDto): Promise<JwtToken> {
        
        const user = await this.usersService.findOneByEmail(loginDto.email);

        if (!user) {
            throw new UnauthorizedException('Invalid credentials - wrong email!');
        }

        const isMatch = await bcrypt.compare(loginDto.password, user.password)

        if (!isMatch) {
            throw new UnauthorizedException('Invalid credentials - wrong password!');
        }
        
        const { access_token, exp } = this.generateToken(user);
        const returnPayload = this.generatePayload(access_token, exp, user);
        return returnPayload;
    }
}