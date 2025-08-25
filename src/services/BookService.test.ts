import { BookService } from './BookService';
import { IBookRepository, IBookService, Book } from '../interfaces/Book';

describe('BookService', () => {
  let mockBookRepository: IBookRepository;
  let bookService: IBookService;

  const mockBooks: Book[] = [
    { id: 1, title: 'The Lord of the Rings', author: 'J.R.R. Tolkien', publishedDate: new Date() },
    { id: 2, title: 'The Hitchhiker\'s Guide to the Galaxy', author: 'Douglas Adams', publishedDate: new Date() },
  ];
  
  beforeEach(() => {
    mockBookRepository = {
      findAll: jest.fn(),
      findById: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    };
    bookService = new BookService(mockBookRepository);
  });

  describe('findAll', () => {
    it('should return an array of books when books are found', async () => {
      (mockBookRepository.findAll as jest.Mock).mockResolvedValue(mockBooks);

      const result = await bookService.findAll();

      expect(mockBookRepository.findAll).toHaveBeenCalled();
      expect(result).toEqual(mockBooks);
    });

    it('should return an empty array when no books are found', async () => {
      (mockBookRepository.findAll as jest.Mock).mockResolvedValue(null);

      const result = await bookService.findAll();

      expect(mockBookRepository.findAll).toHaveBeenCalled();
      expect(result).toEqual([]);
    });
  });

  describe('findById', () => {
    it('should return a single book when found', async () => {
      const bookId = 1;
      const foundBook = mockBooks[0];
      (mockBookRepository.findById as jest.Mock).mockResolvedValue(foundBook);

      const result = await bookService.findById(bookId);

      expect(mockBookRepository.findById).toHaveBeenCalledWith(bookId);
      expect(result).toEqual(foundBook);
    });

    it('should return null when a book is not found', async () => {
      const bookId = 99;
      (mockBookRepository.findById as jest.Mock).mockResolvedValue(null);

      const result = await bookService.findById(bookId);

      expect(mockBookRepository.findById).toHaveBeenCalledWith(bookId);
      expect(result).toBeNull();
    });
  });

  describe('create', () => {
    it('should create a new book and return it', async () => {
      const newBook: Book = { id: 3, title: '1984', author: 'George Orwell', publishedDate: new Date() };
      (mockBookRepository.create as jest.Mock).mockResolvedValue(newBook);

      const result = await bookService.create(newBook);

      expect(mockBookRepository.create).toHaveBeenCalledWith(newBook);
      expect(result).toEqual(newBook);
    });
  });

  describe('update', () => {
    it('should update an existing book', async () => {
      const updatedBook: Book = { id: 1, title: 'The Fellowship of the Ring', author: 'J.R.R. Tolkien', publishedDate: new Date() };
      (mockBookRepository.update as jest.Mock).mockResolvedValue(undefined);

      await bookService.update(updatedBook);

      expect(mockBookRepository.update).toHaveBeenCalledWith(updatedBook);
    });
  });

  describe('delete', () => {
    it('should delete a book and return its id', async () => {
      const bookId = 1;
      (mockBookRepository.delete as jest.Mock).mockResolvedValue(bookId);

      const result = await bookService.delete(bookId);

      expect(mockBookRepository.delete).toHaveBeenCalledWith(bookId);
      expect(result).toEqual(bookId);
    });
  });
});
