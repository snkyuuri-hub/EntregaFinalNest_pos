import {
  Controller,
  Post,
  Get,
  Put,
  Delete,
  Body,
  Param,
  Res,
  Req,
  HttpStatus,
} from '@nestjs/common';
import { Response, Request } from 'express';
import * as bcrypt from 'bcryptjs';
import * as jwt from 'jsonwebtoken';
import { ADMIN_EMAIL } from '../constants/admin';
import { UserRepository } from '../model/user/userRepository';

interface AuthenticatedRequest extends Request {
  user?: {
    id: number;
    name: string;
    email: string;
    token: string;
  };
}

@Controller('users')
export class UserController {
  constructor(private readonly userRepository: UserRepository) {}

  @Post()
  async createUser(@Body() body: any, @Res() res: Response) {
    try {
      const { name, email, password } = body;

      if (!name || !email || !password) {
        return res
          .status(HttpStatus.BAD_REQUEST)
          .json({ message: 'Email, password and name is required' });
      }

      const userExist = await this.userRepository.findByEmail(email);
      if (userExist) {
        return res
          .status(HttpStatus.BAD_REQUEST)
          .json({ message: 'Email já existe' });
      }

      const hashedPassword = await bcrypt.hash(password, 10);

      const newUser = await this.userRepository.create({
        name,
        email,
        password: hashedPassword,
        status: 'active',
        reference: Date.now().toString(),
      });

      if (!newUser) {
        return res
          .status(HttpStatus.INTERNAL_SERVER_ERROR)
          .json({ message: 'Não foi possível criar' });
      }

      return res.json({ message: 'Usuário criado com sucesso' });
    } catch (error) {
      return res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json({ message: 'Ocorreu um erro, tente novamente mais tarde' });
    }
  }

  @Post('auth')
  async authUser(@Body() body: any, @Res() res: Response) {
    try {
      const { email, password } = body;

      if (!email || !password) {
        return res
          .status(HttpStatus.BAD_REQUEST)
          .json({ message: 'Email and password is required' });
      }

      const user = await this.userRepository.findByEmail(email);
      if (!user) {
        return res
          .status(HttpStatus.BAD_REQUEST)
          .json({ message: 'Email ou senha inválidos' });
      }

      const isPasswordValid = await bcrypt.compare(password, user.password);
      if (!isPasswordValid) {
        return res
          .status(HttpStatus.BAD_REQUEST)
          .json({ message: 'Email ou senha inválidos' });
      }

      const token = jwt.sign(
        { id: user.id, email: user.email },
        process.env.JWT_SECRET || 'default_secret',
        { expiresIn: '1h' },
      );

      const isAdmin = user.email === ADMIN_EMAIL;

      return res.json({
        token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          token: user.token,
        },
        isAdmin,
      });
    } catch (error) {
      return res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json({ message: 'Ocorreu um erro, tente novamente mais tarde' });
    }
  }

  @Get('me')
  async getUser(@Req() req: AuthenticatedRequest, @Res() res: Response) {
    if (!req.user) {
      return res
        .status(HttpStatus.UNAUTHORIZED)
        .json({ message: 'Usuário não autenticado' });
    }

    return res.json({ user: req.user });
  }

  @Delete()
  async destroyUser(@Req() req: AuthenticatedRequest, @Res() res: Response) {
    try {
      if (!req.user) {
        return res
          .status(HttpStatus.UNAUTHORIZED)
          .json({ message: 'Usuário não autenticado' });
      }

      const destroyed = await this.userRepository.destroy(req.user.id);
      if (!destroyed) {
        return res
          .status(HttpStatus.BAD_REQUEST)
          .json({ message: 'Não foi possível deletar o usuário' });
      }

      return res.json({ message: 'Usuário deletado com sucesso' });
    } catch (error) {
      return res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json({ message: 'Ocorreu um erro, tente novamente mais tarde' });
    }
  }

  @Put()
  async updateUser(@Req() req: AuthenticatedRequest, @Body() body: any, @Res() res: Response) {
    try {
      if (!req.user) {
        return res
          .status(HttpStatus.UNAUTHORIZED)
          .json({ message: 'Usuário não autenticado' });
      }

      const updated = await this.userRepository.update(body, req.user.id);
      if (!updated) {
        return res
          .status(HttpStatus.BAD_REQUEST)
          .json({ message: 'Não foi possível atualizar o usuário' });
      }

      return res.json({ message: 'Usuário atualizado com sucesso' });
    } catch (error) {
      return res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json({ message: 'Ocorreu um erro, tente novamente mais tarde' });
    }
  }

  @Get()
  async getUsers(@Res() res: Response) {
    try {
      const users = await this.userRepository.findAll();
      return res.json({ total: users.length, users });
    } catch (error) {
      return res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json({ message: 'Houve um erro interno' });
    }
  }

  @Get('admin/:email')
  async getUserAdmin(@Param('email') email: string, @Res() res: Response) {
    try {
      const user = await this.userRepository.findByEmail(email);
      return res.json({ user });
    } catch (error) {
      return res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json({ message: 'Houve um erro interno' });
    }
  }
}