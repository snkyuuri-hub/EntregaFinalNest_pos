import { Injectable } from '@nestjs/common';
import BookModelInterface from '../../model/book/interface/book-model.interface';
import BookValidPayloadInterface from '../../model/book/interface/book-valid-payload.interface';
import { BookRepository } from '../../model/book/book.repository';

@Injectable()
export class CreateBookService {
  constructor(private readonly bookRepository: BookRepository) {}

  validPayload(body: BookValidPayloadInterface): boolean {
    return !!body.title && !!body.author;
  }

  async create(book: Partial<BookModelInterface>): Promise<BookModelInterface | boolean> {
    try {
      const newBook = await this.bookRepository.create({
        title: book.title!,
        author: book.author!,
        year: book.year,
        isbn: book.isbn,
        publisherId: book.publisherId,
        reference: book.reference,
        status: book.status,
      });

      if (!newBook) {
        return false;
      }

      return newBook;
    } catch (error: any) {
      console.error(error);
      return false;
    }
  }
}