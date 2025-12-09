import { Injectable } from '@nestjs/common';
import { BookRepository } from '../../model/book/book.repository';
import BookModelInterface from '../../model/book/interface/book-model.interface';

@Injectable()
export class GetBookService {
  constructor(private readonly bookRepository: BookRepository) {}

  async execute(reference: string): Promise<BookModelInterface | null> {
    try {
      const book = await this.bookRepository.findByReference(reference);
      return book;
    } catch (error: any) {
      throw new Error(error);
    }
  }
}