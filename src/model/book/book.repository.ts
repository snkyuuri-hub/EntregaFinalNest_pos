import { Injectable } from '@nestjs/common';
import Book from './book.module'; 
import BookModelInterface from './interface/BookModelInterface';

@Injectable()
export class BookRepository {
  async create(book: Partial<BookModelInterface>): Promise<BookModelInterface> {
    try {
      const newBook = await Book.create(book);
      return newBook;
    } catch (error: any) {
      throw new Error(error);
    }
  }

  async destroy(id: number): Promise<boolean> {
    try {
      const deleted = await Book.destroy({ where: { id } });
      return deleted > 0;
    } catch (error: any) {
      throw new Error(error);
    }
  }

  async update(book: Partial<BookModelInterface>, id: number): Promise<boolean> {
    try {
      const [affectedRows] = await Book.update(book, { where: { id } });
      return affectedRows > 0;
    } catch (error: any) {
      throw new Error(error);
    }
  }

  async findAll(where: object = {}): Promise<BookModelInterface[]> {
    try {
      const books = await Book.findAll({ where: { ...where } });
      return books;
    } catch (error: any) {
      throw new Error(error);
    }
  }

  async findByReference(reference: string): Promise<BookModelInterface | null> {
    try {
      const book = await Book.findOne({ where: { reference } });
      return book;
    } catch (error: any) {
      throw new Error(error);
    }
  }
}