import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcryptjs';
import * as crypto from 'crypto';
import User from '../../model/user/user.entity';

interface CreateUserPayload {
  name: string;
  email: string;
  password: string;
}

@Injectable()
export class CreateUserService {
  async execute(user: CreateUserPayload): Promise<User> {
    const hash = await bcrypt.hash(user.password, 10);

    const now = Date.now().toString();
    const token = crypto.createHash('md5').update(now).digest('hex');

    const userCreate = await User.create({
      name: user.name,
      email: user.email,
      password: hash,
      token,
    });

    return userCreate;
  }
}