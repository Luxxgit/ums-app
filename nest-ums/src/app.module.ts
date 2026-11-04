import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { ConfigModule } from '@nestjs/config'; //<---- per leggere le variabili d'amb in file .env
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from './users/users.module';
import { User } from './users/entities/user.entity';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true, // Fondamentale per renderlo disponibile ovunque
    }),
    TypeOrmModule.forRoot ({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: 'my28sql',
      database: 'ums',
      //L'array entities serve a dire a TypeORM: "Quali classi del mio codice rappresentano le tabelle del database?".
      entities: [User], //Devo elencare io a mano le classi dell'array delle Entities, se un modulo non c'è, Entity lo ignorerà
      //autoLoadEntities: true, //Non elenco qui a mano ma cerca lui nei vari TypeOrmModule.forFeature([...]) le entità.
      synchronize: true, //l'interruttore principale che fa la magia di aggiornare il database in automatico all'avvio dell'app
      //Ogni volta che avvii l'applicazione (npm run start:dev), TypeORM legge le tue classi Entity (come User), guarda com'è fatto il database 
      //in quel momento, e modifica automaticamente la struttura delle tabelle (aggiunge colonne, le rimuove, cambia i tipi di dati)
      //per farle coincidere perfettamente con il codice. 
      //⚠️ è VIETATO in Produzione!!!si usano le Migrations di TypeORM per aggiornare il database in modo sicuro e controllato
    }),
    UsersModule,
    AuthModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
