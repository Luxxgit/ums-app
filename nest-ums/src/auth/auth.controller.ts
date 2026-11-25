import { Body, Controller, Post, Res } from '@nestjs/common';
import express from 'express'; // <-- ECCOLO QUI! Mancava questo import
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { ConfigService } from '@nestjs/config';

@Controller('auth')
export class AuthController {

    constructor(private readonly authService: AuthService, private config: ConfigService) { }
    //RICORDA DI AGGIORNARE MAIN.TS PER IL cors {credentials:true}
    getCookieConf() {
        const secure = this.config.get<string>('SECURE_COOKIE');
        const ttl = this.config.get<number>('TTL_COOKIE') ?? 3600000;
        const result = {
            httpOnly: true,
            //controllo di seguito perchè la variabile da .env me la prende come stringa! 
            secure: secure === 'false' || secure === '0' ? false : true,
            maxAge: +ttl,
        };
        console.log(result);
        return result;
    }

    // Risponderà a POST /auth/register
    @Post('register')
    async register(@Body() registerDto: RegisterDto, @Res() res: express.Response) {
        const result = await this.authService.registerServ(registerDto);
        res.cookie('jwt', result.access_token, this.getCookieConf());
        return res.send(result);
    }
    // Risponderà a POST /auth/login
    @Post('login')
    async login(@Body() loginDto: LoginDto, @Res() res: express.Response) {
        const result = await this.authService.loginServ(loginDto);
        res.cookie('jwt', result.access_token, this.getCookieConf());
        return res.send(result);

    }
}
