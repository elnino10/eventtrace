import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }

  healthCheck(): { status: string; service: string } {
    return {
      status: 'ok',
      service: 'Eventtrace',
    };
  }
}
