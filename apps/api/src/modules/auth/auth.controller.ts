import { Body, Controller, Get, Headers, Post } from '@nestjs/common';
import { AuthService } from './auth.service';

type TelegramLoginPayload = {
  telegram_id: string;
  username?: string;
  first_name?: string;
  last_name?: string;
};

@Controller()
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('auth/telegram')
  async loginWithTelegram(@Body() body: TelegramLoginPayload) {
    return this.authService.loginWithTelegram(body);
  }

  @Get('me')
  async me(@Headers('x-user-id') userId: string | undefined) {
    if (!userId) {
      return { error: 'UNAUTHENTICATED' };
    }

    return this.authService.getMe(userId);
  }
}
