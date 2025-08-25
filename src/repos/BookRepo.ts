import { IBookRepository } from "../interfaces/Book";
import { Book } from "../interfaces/Book";
import BookModel from "../models/Book";



export class BookRepository implements IBookRepository {
    
    async findAll(): Promise<Book[]> {
        const books: any = await BookModel.findAll();
        return books
    }
  
    async findById(id: number): Promise<Book | null> {
        const book: any = await BookModel.findByPk(id);
        return book
    }
  
    async create(book: Book): Promise<Book> {
        const newBook = {
            title: book.title,
            author: book.author,
            publishedDate: book.publishedDate
        }
        const result: any = await BookModel.create(newBook);
        return result
        
    }
  
    async update(book: Book): Promise<void> {
        const newBook: Book = {}
        if (book.title) newBook.title = book.title
        if (book.author) newBook.author = book.author
        if (book.publishedDate) newBook.publishedDate = book.publishedDate
        await BookModel.update(
            newBook,
            {
                where: {
                    id: book.id,
                },
            },
        );
    }
  
    async delete(id: number): Promise<number> {
        await BookModel.destroy(
            {
                where: {
                    id
                },
            },
        );
        return id
    }
  }