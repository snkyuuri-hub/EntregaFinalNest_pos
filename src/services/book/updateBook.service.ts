import { Injectable } from '@nestjs/common';
import { BookRepository } from '../../model/book/book.repository';

@Injectable()
export class UpdateBookService {
  constructor(private readonly bookRepository: BookRepository) {}

  async execute(
    id: number,
    data: Partial<{
      title: string;
      author: string;
      year: number;
      isbn: string;
      status: string;
      publisherId: number;
    }>
  ): Promise<boolean> {
    try {
      const updated = await this.bookRepository.update(data, id);
      return updated;
    } catch (error: any) {
      throw new Error(error);
    }
  }
}