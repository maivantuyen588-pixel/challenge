import { IBookRepository } from "../interfaces/Book";
import { IBookService } from "../interfaces/Book";

import { Book } from "../interfaces/Book";

export class BookService implements IBookService {
  constructor(private bookRepository: IBookRepository) {
    this.bookRepository = bookRepository
  }

  async findAll() {
    const books = await this.bookRepository.findAll();
    if (!books) return []
    return books
  }
  async findById(id: number): Promise<Book | null> {
    const book = await this.bookRepository.findById(id);
    if (!book) return null
    return book
  }
  async create(book: Book): Promise<Book> {
    return await this.bookRepository.create(book);
  }
  async update(book: Book): Promise<void> {
    return await this.bookRepository.update(book);
  }
  async delete(id: number): Promise<number> {
    return await this.bookRepository.delete(id);
  }

}