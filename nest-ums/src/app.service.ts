// app.service.ts
import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getStatus() {
    return {
      service: 'ums-api',
      status: 'ok',
    };
  }
}