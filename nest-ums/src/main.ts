import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config'; // 1. Importa il ConfigService

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // 2. Recupera il servizio di configurazione dal container di NestJS
  const configService = app.get(ConfigService);
  
  // 3. Leggi la variabile PORT dal file .env (se non la trova, usa 3000 come riserva)
  const port = configService.get<number>('PORT') ?? 3000;


  await app.listen(port);
}
void bootstrap();
