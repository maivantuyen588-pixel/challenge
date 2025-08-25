import { Request, Response } from 'express';
import { BookController } from './BookController';
import { IBookService } from '../interfaces/Book';

const mockBookService: jest.Mocked<IBookService> = {
    findAll: jest.fn(),
    findById: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
};

const bookController = new BookController(mockBookService);

describe('BookController', () => {

    let mockRequest: Partial<Request>;
    let mockResponse: Partial<Response>;

    beforeEach(() => {
        mockResponse = {
            json: jest.fn(), 
            status: jest.fn(() => mockResponse as Response), 
        };
        mockRequest = {
            body: {},
            params: {},
        };
        jest.clearAllMocks();
    });

    describe('getAll', () => {
        it('should call findAll from service and return list in JSON format', async () => {
            const mockBooks = [{ id: 1, title: 'Mock Book', author: 'Mock Author' }];
            mockBookService.findAll.mockResolvedValue(mockBooks);

            await bookController.getAll(mockRequest as Request, mockResponse as Response);

            expect(mockBookService.findAll).toHaveBeenCalledTimes(1);
            expect(mockResponse.json).toHaveBeenCalledWith(mockBooks);
        });
    });

    describe('getOne', () => {
        it('should call findById with correct ID and return a book in JSON format', async () => {
            const mockBook = { id: 1, title: 'Mock Book', author: 'Mock Author' };
            mockRequest.params = { id: '1' };
            mockBookService.findById.mockResolvedValue(mockBook);

            await bookController.getOne(mockRequest as Request, mockResponse as Response);

            expect(mockBookService.findById).toHaveBeenCalledWith(1);
            expect(mockResponse.json).toHaveBeenCalledWith(mockBook);
        });
    });

    describe('create', () => {
        it('should call create with correct data and return a book in JSON format', async () => {
            const mockBookRequest = { title: 'New Book', author: 'New Author', publishedDate: new Date() };
            const mockCreatedBook = { id: 2, ...mockBookRequest };
            mockRequest.body = mockBookRequest;
            mockBookService.create.mockResolvedValue(mockCreatedBook);

            await bookController.create(mockRequest as Request, mockResponse as Response);

            expect(mockBookService.create).toHaveBeenCalledWith(mockBookRequest);
            expect(mockResponse.json).toHaveBeenCalledWith(mockCreatedBook);
        });
    });

    describe('update', () => {
        it('should call update with ID and correct data and return updated book', async () => {
            mockRequest.params = { id: '1' };
            mockRequest.body = { title: 'Updated Book', author: 'Updated Author' };
            mockBookService.update.mockResolvedValue(undefined);

            await bookController.update(mockRequest as Request, mockResponse as Response);

            expect(mockBookService.update).toHaveBeenCalledWith({ id: '1', title: 'Updated Book', author: 'Updated Author' });
            expect(mockResponse.json).toHaveBeenCalledWith(undefined);
        });
    });

    describe('delete', () => {
        it('should call delete with correct ID and return', async () => {
            const mockResult = 1;
            mockRequest.params = { id: '1' };
            mockBookService.delete.mockResolvedValue(mockResult);

            await bookController.delete(mockRequest as Request, mockResponse as Response);

            expect(mockBookService.delete).toHaveBeenCalledWith(1);
            expect(mockResponse.json).toHaveBeenCalledWith(mockResult);
        });
    });

});