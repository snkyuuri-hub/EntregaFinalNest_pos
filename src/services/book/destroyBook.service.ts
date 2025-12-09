import { Injectable } from '@nestjs/common';
import { BookRepository } from '../../model/book/book.repository';

@Injectable()
export class DestroyBookService {
  constructor(private readonly bookRepository: BookRepository) {}

  async execute(id: number): Promise<boolean> {
    try {
      const deleted = await this.bookRepository.destroy(id);
      return deleted;
    } catch (error: any) {
      throw new Error(error);
    }
  }
}