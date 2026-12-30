import { ConflictException, Injectable } from '@nestjs/common';
import type { Book } from './book';
import { CreateBookDto } from './dto/create-book.dto';

@Injectable()
export class BooksService {
  private readonly books: Book[] = [];
  private nextId = 1;

  findAll(): Book[] {
    return this.books;
  }

  create(dto: CreateBookDto): Book {
    const normalizedTitle = dto.title.trim().replace(/\s+/g, ' ');
    const duplicate = this.books.some(
      (book) => book.title.toLowerCase() === normalizedTitle.toLowerCase(),
    );

    if (duplicate) {
      throw new ConflictException('Книга с таким названием уже есть в списке');
    }

    const createdBook: Book = {
      id: this.nextId++,
      title: normalizedTitle,
    };

    this.books.push(createdBook);
    return createdBook;
  }
}
