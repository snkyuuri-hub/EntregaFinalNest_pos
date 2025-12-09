import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcryptjs';
import * as jwt from 'jsonwebtoken';
import User from '../../model/user/user.entity';
import { ADMIN_EMAIL } from '../../constants/admin';

@Injectable()
export class AuthService {
  async validateUser(email: string, password: string): Promise<User | null> {
    const user = await User.findOne({ where: { email } });
    if (!user) return null;

    const match = await bcrypt.compare(password, user.password);
    if (!match) return null;

    return user;
  }

  async login(user: User) {
    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET || 'default_secret',
      { expiresIn: '1h' },
    );

    const isAdmin = user.email === ADMIN_EMAIL;

    return {
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
      isAdmin,
    };
  }
}