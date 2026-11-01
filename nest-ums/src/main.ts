import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config'; // 1. Importa il ConfigService

async function bootstrap() {
  const app = await NestFactory.create(AppModule , { 
    //cors: true;
    cors: {
      origin: 'http://localhost:4200',
      methods: ['GET', 'PATCH' , 'PUT', 'POST', 'DELETE']
    }
  
  }); 
  //abilito il corse se no per motivi di sicurezza non mi fa il delete da localhost4200 con server su 3001

  // 2. Recupera il servizio di configurazione dal container di NestJS
  const configService = app.get(ConfigService);
  
  // 3. Leggi la variabile PORT dal file .env (se non la trova, usa 3000 come riserva)
  const port = configService.get<number>('PORT') ?? 3000;


  await app.listen(port);
}
void bootstrap();
