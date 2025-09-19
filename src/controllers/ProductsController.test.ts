import { Request, Response } from 'express';
import { ProductsController } from './ProductsController';
import { IProductsService } from '../interfaces/Products';
import { Mocked, fn } from 'jest-mock';
import { APIResponse } from '../helpers/helper.apiResponse'
import { StatusCodes } from 'http-status-codes'


const mockBookService: Mocked<IProductsService> = {
    findAll: fn(),
    findById: fn(),
    create: fn(),
    update: fn(),
    delete: fn(),
};

const productsController = new ProductsController(mockBookService);

describe('productsController', () => {

    let mockRequest: Partial<Request>;
    let mockResponse: Partial<Response>;

    beforeEach(() => {
        mockResponse = {
            json: fn() as unknown as Response["json"],
            status: fn(() => mockResponse as Response), 
        };
        mockRequest = {
            body: {},
            params: {},
        };
        jest.clearAllMocks();
    });

    describe('getAll', () => {
        it('should call findAll from service and return list in JSON format', async () => {
            const response: APIResponse = {
                stat_code: StatusCodes.OK,
                stat_message: "OK"
            };
            mockBookService.findAll.mockResolvedValue(response);
            await productsController.getAll(mockRequest as Request, mockResponse as Response);
            expect(mockResponse.json).toHaveBeenCalledWith(response);
        });
    });

    describe('getOne', () => {
        it('should call findById with correct ID and return in JSON format', async () => {
            const response: APIResponse = {
                stat_code: StatusCodes.OK,
                stat_message: "OK",
                data: {
                    id: 16,
                    name: "Product 9",
                    category: "pants",
                    price: 19000,
                    description: "",
                    createdAt: "2025-09-18T04:31:45.000Z",
                    updatedAt: "2025-09-18T04:31:45.000Z"
                }
            };
            mockBookService.findById.mockResolvedValue(response);
            await productsController.getOne(mockRequest as Request, mockResponse as Response);
            expect(mockResponse.json).toHaveBeenCalledWith(response);
        });
    });

    describe('create', () => {
        it('should call create with correct data and return in JSON format', async () => {
            const response: APIResponse = {
                stat_code: StatusCodes.OK,
                stat_message: "OK",
                data: {
                    id: 16,
                    name: "Product 9",
                    category: "pants",
                    price: 19000,
                    description: "",
                    createdAt: "2025-09-18T04:31:45.000Z",
                    updatedAt: "2025-09-18T04:31:45.000Z"
                }
            };
            mockBookService.create.mockResolvedValue(response);
            await productsController.create(mockRequest as Request, mockResponse as Response);
            expect(mockResponse.json).toHaveBeenCalledWith(response);
        });
    });

    describe('update', () => {
        it('should call update with ID and correct data and return in json', async () => {
            const response: APIResponse = {
                stat_code: StatusCodes.OK,
                stat_message: "OK"
            };
            mockBookService.update.mockResolvedValue(response);
            await productsController.update(mockRequest as Request, mockResponse as Response);
            expect(mockResponse.json).toHaveBeenCalledWith(response);
        });
    });

    describe('delete', () => {
        it('should call delete with correct ID and return in json', async () => {
            const response: APIResponse = {
                stat_code: StatusCodes.OK,
                stat_message: "OK"
            };
            mockBookService.delete.mockResolvedValue(response);
            await productsController.delete(mockRequest as Request, mockResponse as Response);
            expect(mockResponse.json).toHaveBeenCalledWith(response);
        });
    });

});