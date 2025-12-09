import {
  Controller,
  Post,
  Get,
  Put,
  Body,
  Param,
  Res,
  HttpStatus,
} from '@nestjs/common';
import { Response } from 'express';

import { CreatePublisherService } from '../services/publishers/createPublisher.service';
import { GetAllPublishersService } from '../services/publishers/getAllPublishers.service';
import { UpdatePublisherService } from '../services/publishers/updatePublisher.service';
import { PublisherRepository } from '../model/publishers/publisher.repository';

@Controller('publishers')
export class PublisherController {
  constructor(
    private readonly createPublisherService: CreatePublisherService,
    private readonly getAllPublishersService: GetAllPublishersService,
    private readonly updatePublisherService: UpdatePublisherService,
    private readonly publisherRepository: PublisherRepository,
  ) {}

  @Post()
  async create(@Body() body: any, @Res() res: Response) {
    try {
      if (!this.createPublisherService.validPayload(body)) {
        return res
          .status(HttpStatus.BAD_REQUEST)
          .json({ message: 'Payload inválido' });
      }

      const newPublisher = await this.createPublisherService.create(body);
      return res.json({
        message: 'Publisher criado com sucesso',
        publisher: newPublisher,
      });
    } catch (error) {
      console.error(error);
      return res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json({ message: 'Erro interno' });
    }
  }

  @Get()
  async getAllPublishers(@Res() res: Response) {
    try {
      const publishers = await this.getAllPublishersService.getPublishers();
      return res.json(publishers);
    } catch (error) {
      console.error(error);
      return res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json({ message: 'Erro interno' });
    }
  }

  @Get(':reference')
  async getPublisher(@Param('reference') reference: string, @Res() res: Response) {
    try {
      const publisher = await this.publisherRepository.findByReference(reference);

      if (!publisher) {
        return res
          .status(HttpStatus.NOT_FOUND)
          .json({ message: 'Publisher não encontrado' });
      }

      return res.json(publisher);
    } catch (error) {
      console.error(error);
      return res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json({ message: 'Erro interno' });
    }
  }

  @Put(':id')
  async updatePublisher(@Param('id') id: string, @Body() body: any, @Res() res: Response) {
    try {
      const updated = await this.updatePublisherService.update(body, Number(id));

      if (!updated) {
        return res
          .status(HttpStatus.NOT_FOUND)
          .json({ message: 'Publisher não encontrado' });
      }

      return res.json({ message: 'Publisher atualizado com sucesso' });
    } catch (error) {
      console.error(error);
      return res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json({ message: 'Erro interno' });
    }
  }

  @Post('notify')
  async notify(@Body() body: any, @Res() res: Response) {
    try {
      console.log('Notificação recebida:', body);
      return res.json({ message: 'Notificação processada com sucesso' });
    } catch (error) {
      console.error(error);
      return res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json({ message: 'Erro interno' });
    }
  }
}