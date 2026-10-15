import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { ConfigModule } from '@nestjs/config'; //<---- per leggere le variabili d'amb in file .env
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from './users/users.module';
import { User } from './users/entities/user.entity';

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
      entities: [User], //Devo elencare io a mano le classi dell'array delle Entities, se un modulo non c'è, Entity lo ignorerà
      //autoLoadEntities: true, //Non elenco qui a mano ma cerca lui nei vari TypeOrmModule.forFeature([...]) le entità.
      synchronize: true, //l'interruttore principale che fa la magia di aggiornare il database in automatico all'avvio dell'app
    }),
    UsersModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
