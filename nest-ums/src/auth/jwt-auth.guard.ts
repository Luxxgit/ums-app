import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt"; 
import {JwtToken} from './auth.service' // importata interfaccia per usarla anche qui.
import { ConfigService } from "@nestjs/config";

@Injectable()
export class JwtAuthGuard implements CanActivate {

    constructor(private jwtService: JwtService, private config: ConfigService) {}

    async canActivate(context: ExecutionContext): Promise<boolean> {
        //// !!!!!!!!!!!!!!  Bypass temporaneo per test online: rimuovere o impostare a false dopo i test
        if (this.config.get<string>('DISABLE_AUTH_FOR_TEST') === 'true') {
            const request = context.switchToHttp().getRequest();
            request.user = request.user ?? ({
                id: 1,
                role: 'admin',
            } as unknown as JwtToken['user']);
            return true;
        }
       
        //// !!!!!!!!!!!!!!  Bypass temporaneo per test online: rimuovere o impostare a false dopo i test
        if (this.config.get<string>('DISABLE_AUTH_FOR_TEST') === 'true') {
            const request = context.switchToHttp().getRequest();
            request.user = request.user ?? ({
                id: 1,
                role: 'admin',
            } as unknown as JwtToken['user']);
            return true;
        }

        const request = context.switchToHttp().getRequest();
        const token = this.extractToken(request);
        
        if(!token) {
            throw new UnauthorizedException('Forbidden.')
        }
        try {
        const decoded = await this.jwtService.verifyAsync<JwtToken>(token, {secret: this.config.get<string>('JWT_SECRET')});
        request.user = decoded.user;
        return true;
        } catch(error) {
            throw new UnauthorizedException('Invalid token');
        }
    }
    extractToken(request:any):string | null {
        const header = request.headers.authorization; 
        //se ritornano token in header -->Authorization (impostato in EchoDB in ambiente come Bearer-> ritorna Bearer-sapzio-token)
        if(header) {
            const token = header.split(' ')[1];
            if(token) {
                return token;
            }
        } 
        return request.cookies?.jwt || null;
    }
}
