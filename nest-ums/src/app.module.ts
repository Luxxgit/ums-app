import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { ConfigModule, ConfigService } from '@nestjs/config'; //<---- per leggere le variabili d'amb in file .env
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from './users/users.module';
import { User } from './users/entities/user.entity';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    // Di seguito tolgo dati diretti qui e li prendo da FILE .ENV CON VARIABILI D'AMBIENTE.
    /*TypeOrmModule.forRoot ({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: 'my28sql',
      database: 'ums',
      entities: [User]
    }),*/
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'mysql',
        host: configService.get<string>('DATABASE_HOST'),
        port: configService.get<number>('DATABASE_PORT'),
        username: configService.get<string>('DATABASE_USER'),
        password: configService.get<string>('DATABASE_PASSWORD'),
        database: configService.get<string>('DATABASE_NAME'),
        entities: [User],
        //synchronize: true,
      }),
    }),
    UsersModule,
    AuthModule,
    ConfigModule.forRoot({
      isGlobal: true, // Prima di tutto dire se è globale il modulo - Fondamentale per renderlo disponibile ovunque
      // Poi possiamo definire un file d'ambiente -- vince la variabile d'ambiente rispetto a quella del file.
      // ES. metto in .env le variabili JWT_SECRET e JWT_EXPIRES_IN e quindi NON SERVE PIU' METTERLE NELL'AUTH.MODULE esplicite con register({}), ma in maniera diversa.
      envFilePath: '.env',

    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
