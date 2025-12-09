import { Module } from '@nestjs/common';
import { BookController } from './book.controller';
import { BookRepository } from './book.repository';

import { CreateBookService } from '../services/book/createBook.service';
import { GetBooksService } from '../services/book/getBooks.service';
import { GetBookService } from '../services/book/getBook.service';
import { UpdateBookService } from '../services/book/updateBook.service';
import { DestroyBookService } from '../services/book/destroyBook.service';

@Module({
  controllers: [BookController],
  providers: [
    BookRepository,
    CreateBookService,
    GetBooksService,
    GetBookService,
    UpdateBookService,
    DestroyBookService,
  ],
  exports: [BookRepository],
})
export class BookModule {}