import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';

@Controller('auth')
export class AuthController {

    constructor(private readonly authService: AuthService) {}
    //login() riceverà un body, perchè la richiesta sarà via post // il json inviato sarà loginDto

    // Risponderà a POST /auth/login
    @Post('login')
    async login(@Body() loginDto: LoginDto ) {
        return this.authService.loginServ(loginDto);
    }
// Risponderà a POST /auth/login
    @Post('register')
    async register(@Body() registerDto: RegisterDto) {
        return this.authService.registerServ(registerDto);
    }
}
