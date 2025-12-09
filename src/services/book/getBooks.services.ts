import { Injectable } from '@nestjs/common';
import { BookRepository } from '../../model/book/book.repository';
import BookModelInterface from '../../model/book/interface/book-model.interface';

@Injectable()
export class GetBooksService {
  constructor(private readonly bookRepository: BookRepository) {}

  async execute(): Promise<BookModelInterface[]> {
    try {
      const books = await this.bookRepository.findAll();
      return books;
    } catch (error: any) {
      throw new Error(error);
    }
  }
}