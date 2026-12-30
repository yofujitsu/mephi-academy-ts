import { Body, Controller, Get, Post } from '@nestjs/common';
import type { Book } from './book';
import { BooksService } from './books.service';
import { CreateBookDto } from './dto/create-book.dto';

@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  @Get()
  findAll(): Book[] {
    return this.booksService.findAll();
  }

  @Post()
  create(@Body() dto: CreateBookDto): Book {
    return this.booksService.create(dto);
  }
}
