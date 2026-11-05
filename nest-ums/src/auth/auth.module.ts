import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { JwtModule } from '@nestjs/jwt';
import { UsersModule } from '../users/users.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '../users/entities/user.entity';
import { ConfigModule, ConfigService } from '@nestjs/config';

//register accetta un oggetto di configurazione: uno è la Secret, ad ora in linea, poi da Config * signOptions e passo oggetto expiresIn: 
//Dato che il componente deve interagire con il db tramite un'entità(User), il modulo deve consocere quell'entità!!
//Questo TypeOrm qui dice: "Crea il repository per l'entità User utilizzabile in questo contesto".
@Module({
  imports: [
    TypeOrmModule.forFeature([User]), 
    UsersModule, // <-- Importi il modulo intero (che si porta dietro il database configurato bene)
    JwtModule.registerAsync({
      imports: [ConfigModule],
      useFactory: (config: ConfigService) => ({
        secret: config.get<string>('JWT_SECRET') as string,
        signOptions: {expiresIn: config.get<string>('JWT_EXPIRES_IN') as any},
      }),
      inject: [ConfigService]
      /*JwtModule.register({ ///// Usando le variabili d'ambiente, non uso piu register etc etc ma come di seguito.
      secret: 'obladioblada',
      signOptions: {expiresIn: '1h'}
    }),*/// Di serguito useremo una Factory per usare i dati qui su invece che scriverli direttamente!!!
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService] //NON mettere qui UsersService, basta import in imports[] qui sopra!! Qui dentro metti SOLO i servizi di Auth!
})
export class AuthModule {}

/*/////// NOTA
Quello che entra (il parametro che passi dentro le parentesi tonde, ad esempio 'JWT_SECRET') è già una stringa,
ed è semplicemente il nome della chiave che vuoi andare a cercare nel file .env.
Quello che metti tra le parentesi angolari <string> (il cosiddetto tipo generico) specifica invece cosa esce,
ovvero il tipo del valore associato a quella chiave che il metodo ti restituisce.

NOTA2 Le parentesi angolari <number> (i Generics): Si possono usare solo su funzioni o metodi che sono stati programmati 
appositamente per accettare un tipo generico (come il config.get<T>() di NestJS, che è fatto apposta per adattarsi al tipo che gli chiedi).
La funzione nativa Number non è una funzione generica di quel tipo, quindi non accetta le parentesi angolari.*////////