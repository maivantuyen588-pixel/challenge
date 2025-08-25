export interface Book {
    id?: number,
    title?: string,
    author?: string,
    publishedDate?: Date
}

export interface IBookRepository {
    findAll(): Promise<Book[]>;
    findById(id: number): Promise<Book | null>;
    create(book: Book): Promise<Book>;
    update(book: Book): Promise<void>;
    delete(id: number): Promise<number>;
}

export interface IBookService {
    findAll(): Promise<Book[]>;
    findById(id: number): Promise<Book | null>;
    create(book: Book): Promise<Book>;
    update(book: Book): Promise<void>;
    delete(id: number): Promise<number>;
}
