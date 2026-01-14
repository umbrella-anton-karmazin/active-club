import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

type TelegramLoginPayload = {
  telegram_id: string;
  username?: string;
  first_name?: string;
  last_name?: string;
};

@Injectable()
export class AuthService {
  constructor(private readonly prisma: PrismaService) {}

  async loginWithTelegram(payload: TelegramLoginPayload) {
    const usersCount = await this.prisma.user.count();
    const isFirstUser = usersCount === 0;

    const user = await this.prisma.user.upsert({
      where: { telegram_id: payload.telegram_id },
      update: {
        ...(payload.username !== undefined ? { username: payload.username } : {}),
        ...(payload.first_name !== undefined ? { first_name: payload.first_name } : {}),
        ...(payload.last_name !== undefined ? { last_name: payload.last_name } : {}),
      },
      create: {
        telegram_id: payload.telegram_id,
        ...(payload.username !== undefined ? { username: payload.username } : {}),
        ...(payload.first_name !== undefined ? { first_name: payload.first_name } : {}),
        ...(payload.last_name !== undefined ? { last_name: payload.last_name } : {}),
        access_status: isFirstUser ? 'approved' : 'pending',
        is_admin: isFirstUser,
      },
    });

    return {
      user,
      is_first_user: isFirstUser,
    };
  }

  async getMe(userId: string) {
    return this.prisma.user.findUnique({
      where: { id: userId },
    });
  }
}
