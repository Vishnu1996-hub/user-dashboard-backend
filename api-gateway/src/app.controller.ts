import { Body, Controller, Get, Inject, Post } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

@Controller()
export class AppController {
  constructor(
    @Inject('AUTH_SERVICE')
    private readonly authClient: ClientProxy,

    @Inject('USER_SERVICE')
    private readonly userClient: ClientProxy,
  ) {}

  @Post('login')
  async login(@Body() body: any): Promise<any> {
    return await firstValueFrom(this.authClient.send('login', body));
  }

  @Get('profile')
  async getProfile(): Promise<any> {
    return await firstValueFrom(
      this.userClient.send('get_profile', { email: 'admin@test.com' }),
    );
  }
}
