import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config'; // 1. Importa il ConfigService
import cookieParser from 'cookie-parser'; // Devo importare cookie parser per parsificare i cookie, vedi auth.controller.ts
// per CORS invece di usare configService uso process.env, perchè process.env è nativo, velocissimo, non ha bisogno di dipendenze
// ed è l'unico utilizzabile prima che NestJS sia completamente avviato.
async function bootstrap() {
  /*OLD METHOD
   const app = await NestFactory.create(AppModule , { 
  abilito il cors se no per motivi di sicurezza non mi fa il delete da localhost4200 con server su 3001
  cors: true;
  cors: {
    credentials: true, //posso inviare anche cookie nella cross-origin-resource-shering (cors) dove di regola non potremmo mandare cookie che non appartengono a dominio, porta, protocollo.
    origin: process.env.CORS_ORIGIN || 'http://localhost:4200',
    methods: process.env.CORS_METHODS || ['GET', 'PATCH' , 'PUT', 'POST', 'DELETE'],
  },
  */
  const corsOrigins = process.env.CORS_ORIGIN ? process.env.CORS_ORIGIN.split(',').map((url) => url.trim()).filter(Boolean)
    : 'http://localhost:4200';

  const app = await NestFactory.create(AppModule, {
    //abilito il corse se no per motivi di sicurezza non mi fa il delete da localhost4200 con server su 3001
    //cors: true;
    cors: {
      credentials: true, //posso inviare anche cookie nella cross-origin-resource-shering (cors) dove di regola non potremmo mandare cookie che non appartengono a dominio, porta, protocollo.
      origin: corsOrigins,
      methods: process.env.CORS_METHODS || ['GET', 'PATCH', 'PUT', 'POST', 'DELETE'],
    },

  });
  // 2. Recupera il servizio di configurazione dal container di NestJS
  const configService = app.get(ConfigService);
  // 3. Leggi la variabile PORT dal file .env (se non la trova, usa 3000 come riserva)
  const port = configService.get<number>('PORT') ?? 3000;
  app.use(cookieParser());
  await app.listen(port);
  // Se vorrò uniformare con env.process, tolgo: const port = configService.get<number>('PORT') ?? 3000; e aggiorno:await app.listen(process.env.PORT ?? 3001);
}
bootstrap();

