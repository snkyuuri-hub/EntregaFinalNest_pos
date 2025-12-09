import {
  Injectable,
  CanActivate,
  ExecutionContext,
  UnauthorizedException,
} from '@nestjs/common';
import { Request } from 'express';
import { User } from '../model/user/user.entityts'; 

interface AuthenticatedUser {
  id: number;
  name: string;
  email: string;
  token: string;
}

@Injectable()
export class AuthGuard implements CanActivate {
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const req: Request = context.switchToHttp().getRequest();
    const xApiKey = req.headers['x-api-key'] as string | undefined;

    if (!xApiKey) {
      throw new UnauthorizedException('Você precisa passar o x-api-key');
    }

    try {
      const user = await User.findOne({ where: { token: xApiKey } });

      if (!user) {
        throw new UnauthorizedException('Você não está autorizado');
      }
      (req as any).user = {
        id: user.id,
        name: user.name,
        email: user.email,
        token: user.token,
      } as AuthenticatedUser;

      return true;
    } catch (error) {
      console.error('Erro no guard de auth:', error);
      throw new UnauthorizedException('Erro interno no servidor');
    }
  }
}