import {
  Controller,
  Post,
  Get,
  Put,
  Delete,
  Body,
  Param,
  Res,
  HttpStatus,
  Inject,
} from '@nestjs/common';
import { Response } from 'express';
import crypto from 'crypto';
import { Preference, Payment, MercadoPagoConfig } from 'mercadopago';

import { CreateBookService } from '../services/book/createBook.service';
import { GetBooksService } from '../services/book/getBooks.service';
import { GetBookService } from '../services/book/getBook.service';
import { UpdateBookService } from '../services/book/updateBook.service';
import { DestroyBookService } from '../services/book/destroyBook.service';
import { BookRepository } from '../model/book/bookRepository';

@Controller('books')
export class BookController {
  constructor(
    private readonly createBookService: CreateBookService,
    private readonly getBooksService: GetBooksService,
    private readonly getBookService: GetBookService,
    private readonly updateBookService: UpdateBookService,
    private readonly destroyBookService: DestroyBookService,
    private readonly bookRepository: BookRepository,
    @Inject('MERCADO_PAGO_CLIENT')
    private readonly mpClient: MercadoPagoConfig,
  ) {}

  @Post()
  async create(@Body() body: any, @Res() res: Response) {
    try {
      if (!this.createBookService.validPayload(body)) {
        return res
          .status(HttpStatus.BAD_REQUEST)
          .json({ message: 'Você precisa enviar título e autor' });
      }

      const reference = crypto.randomUUID();

      const bookCreated = await this.createBookService.create({
        ...body,
        reference,
        status: 'pending',
      });

      if (!bookCreated) {
        return res
          .status(HttpStatus.INTERNAL_SERVER_ERROR)
          .json({ message: 'Não foi possível criar o livro' });
      }

      const preference = new Preference(this.mpClient);
      const result = await preference.create({
        body: {
          items: [
            {
              id: reference,
              title: body.title,
              quantity: 1,
              unit_price: body.price || 50,
            },
          ],
          external_reference: reference,
          back_urls: {
            success: 'http://localhost:3000/success',
            failure: 'http://localhost:3000/failure',
            pending: 'http://localhost:3000/pending',
          },
        },
      });

      return res.json({
        message: 'Livro criado com checkout simulado',
        reference,
        linkCheckout: result.init_point,
      });
    } catch (error) {
      console.error(error);
      return res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json({ message: 'Erro interno' });
    }
  }

  @Post('notify')
  async notify(@Body() body: any, @Res() res: Response) {
    const externalReference = body?.data?.external_reference;
    const status = body?.data?.status;

    if (!externalReference || !status) {
      return res
        .status(HttpStatus.BAD_REQUEST)
        .json({ message: 'Payload inválido' });
    }

    const book = await this.bookRepository.findByReference(externalReference);

    if (!book) {
      return res
        .status(HttpStatus.BAD_REQUEST)
        .json({ message: 'Livro não existe' });
    }

    const updated = await this.bookRepository.update({ status }, book.id);

    if (!updated) {
      return res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json({ message: 'Não foi possível atualizar o status' });
    }

    return res.json({
      message: 'Status atualizado com sucesso',
      reference: externalReference,
      status,
    });
  }

  @Get()
  async list(@Res() res: Response) {
    try {
      const books = await this.getBooksService.execute();
      return res.json({ total: books.length, books });
    } catch (error) {
      console.error(error);
      return res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json({ message: 'Erro interno' });
    }
  }

  @Get(':reference')
  async get(@Param('reference') reference: string, @Res() res: Response) {
    try {
      const payment = new Payment(this.mpClient);
      const bookMercadoPago = await payment.search({
        options: { external_reference: reference },
      });

      const book = await this.getBookService.execute(reference);

      return res.json({ book, bookMercadoPago });
    } catch (error) {
      console.error(error);
      return res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json({ message: 'Erro interno' });
    }
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() body: any, @Res() res: Response) {
    try {
      const ok = await this.updateBookService.execute(Number(id), body);

      if (!ok) {
        return res
          .status(HttpStatus.NOT_FOUND)
          .json({ message: 'Livro não encontrado' });
      }

      return res.json({ message: 'Livro atualizado com sucesso' });
    } catch (error) {
      console.error(error);
      return res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json({ message: 'Erro interno' });
    }
  }

  @Delete(':id')
  async destroy(@Param('id') id: string, @Res() res: Response) {
    try {
      const ok = await this.destroyBookService.execute(Number(id));

      if (!ok) {
        return res
          .status(HttpStatus.NOT_FOUND)
          .json({ message: 'Livro não encontrado' });
      }

      return res.json({ message: 'Livro removido com sucesso' });
    } catch (error) {
      console.error(error);
      return res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json({ message: 'Erro interno' });
    }
  }
}