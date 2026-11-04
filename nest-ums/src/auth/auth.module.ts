import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { JwtModule } from '@nestjs/jwt';
import { UsersModule } from '../users/users.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '../users/entities/user.entity';

//register accetta un oggetto di configurazione: uno è la Secret, ad ora in linea, poi da Config * signOptions e passo oggetto expiresIn: 
//Dato che il componente deve interagire con il db tramite un'entità(User), il modulo deve consocere quell'entità!!
//Questo TypeOrm qui dice: "Crea il repository per l'entità User utilizzabile in questo contesto".
@Module({
  imports: [
    TypeOrmModule.forFeature([User]), 
    UsersModule, // <-- Importi il modulo intero (che si porta dietro il database configurato bene)
    JwtModule.register({
      secret: 'obladioblada',
      signOptions: {expiresIn: '1h'}
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService] //NON mettere qui UsersService, basta import in imports[] qui sopra!! Qui dentro metti SOLO i servizi di Auth!
})
export class AuthModule {}
