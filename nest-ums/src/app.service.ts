import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): Array<string> {
    return ['Hello World!', 'Ciao Mondo!', 'Bonjour le monde!'];
  }
}
