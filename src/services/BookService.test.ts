import { ProductsService } from './ProductsService';
import { IProductsRepository, IProductsService } from '../interfaces/Products';
import { DTOCreateProduct, DTOProductByID, DTOAllProduct, DTOUpdateProduct } from '../dto/dto.products'
import { StatusCodes } from 'http-status-codes'



describe('ProductsService', () => {
    let mockProductsRepository: IProductsRepository;
    let productsService: IProductsService;
    
    beforeEach(() => {
        mockProductsRepository = {
            findAll: jest.fn(),
            findById: jest.fn(),
            create: jest.fn(),
            update: jest.fn(),
            delete: jest.fn(),
        };
        productsService = new ProductsService(mockProductsRepository);
    });

    describe('findAll products', () => {
        const dto: DTOAllProduct = {
            page: 1,
            size: 10,
            name: "shirt",
            category: "pants",
            sortPrice: "desc",
        };
        it('should return an array of products when products are found', async () => {
            const mockProducts: any[] = [
                {
                    id: 11,
                    name: "Product 5",
                    category: "shirt",
                    price: 15000,
                    description: "very nice",
                    createdAt: "2025-09-17T15:13:14.000Z",
                    updatedAt: "2025-09-17T15:13:14.000Z"
                },
                {
                    id: 15,
                    name: "Product 7",
                    category: "shirt",
                    price: 17000,
                    description: "beautiful",
                    createdAt: "2025-09-18T02:38:28.000Z",
                    updatedAt: "2025-09-18T04:42:15.000Z"
                }
            ];
            (mockProductsRepository.findAll as jest.Mock).mockResolvedValue(mockProducts);
            const result = await productsService.findAll(dto);

            expect(mockProductsRepository.findAll).toHaveBeenCalledWith(dto);
            expect(result.stat_code).toEqual(StatusCodes.OK);
            expect(result.stat_message).toEqual("OK");
            expect(result.data).toEqual(mockProducts);
            expect(result.pagination.page).toEqual(1);
            expect(result.pagination.size).toEqual(10);
        });

        it('should return an empty array when no product are found', async () => {
            (mockProductsRepository.findAll as jest.Mock).mockResolvedValue([]);

            const result = await productsService.findAll(dto);
            expect(mockProductsRepository.findAll).toHaveBeenCalledWith(dto);
            expect(result.stat_code).toEqual(StatusCodes.OK);
            expect(result.stat_message).toEqual("OK");
            expect(result.data).toEqual([]);
            expect(result.pagination.page).toEqual(1);
            expect(result.pagination.size).toEqual(10);

        });
    });

    describe('find product by id', () => {
        const dto: DTOProductByID = {
            id: 1
        };
        it('should return a single product when found', async () => {
            const mockProduct: Record<string, any> = {
                id: 11,
                name: "Product 5",
                category: "shirt",
                price: 15000,
                description: "very nice",
                createdAt: "2025-09-17T15:13:14.000Z",
                updatedAt: "2025-09-17T15:13:14.000Z"
            };
            (mockProductsRepository.findById as jest.Mock).mockResolvedValue(mockProduct);

            const result = await productsService.findById(dto);
            expect(mockProductsRepository.findById).toHaveBeenCalledWith(dto.id);
            expect(result.stat_code).toEqual(StatusCodes.OK);
            expect(result.stat_message).toEqual("OK");
            expect(result.data).toEqual(mockProduct);
        });

        it('should return null when a product is not found', async () => {
            (mockProductsRepository.findById as jest.Mock).mockResolvedValue(null);

            const result = await productsService.findById(dto);

            expect(mockProductsRepository.findById).toHaveBeenCalledWith(dto.id);
            expect(result.stat_code).toEqual(StatusCodes.BAD_REQUEST);
            expect(result.stat_message).toEqual("Product is not exist");
            expect(result.data).toEqual(undefined);

        });
    });

    describe('create product', () => {
        const dto: DTOCreateProduct = {
            price: 12000,
            name: "shirt",
            category: "pants",
            description: "very nice"
        };
        it('should create a new product and return it', async () => {
            const mockProduct: Record<string, any> = {
                id: 11,
                name: "Product 5",
                category: "shirt",
                price: 15000,
                description: "very nice",
                createdAt: "2025-09-17T15:13:14.000Z",
                updatedAt: "2025-09-17T15:13:14.000Z"
            };
            (mockProductsRepository.create as jest.Mock).mockResolvedValue(mockProduct);

            const result = await productsService.create(dto);

            expect(mockProductsRepository.create).toHaveBeenCalledWith(dto);
            expect(result.stat_code).toEqual(StatusCodes.OK);
            expect(result.stat_message).toEqual("OK");
            expect(result.data).toEqual(mockProduct);
        });
    });

    describe('update product', () => {
        const dto: DTOUpdateProduct = {
            id: 1,
            name: "shirt 5",
            category: "shirt",
            price: 15000,
            description: "very nice"
            
        };
        it('should update an existing product', async () => {
            const mockProduct: number[] = [1];
            (mockProductsRepository.update as jest.Mock).mockResolvedValue(mockProduct);

            const result = await productsService.update(dto);
            expect(mockProductsRepository.update).toHaveBeenCalledWith(dto);
            expect(result.stat_code).toEqual(StatusCodes.OK);
            expect(result.stat_message).toEqual("OK");
            expect(result.data).toEqual(undefined);
        });

        it('should return BAD_REQUEST when product not found', async () => {
            const mockProduct: number[] = [0];
            (mockProductsRepository.update as jest.Mock).mockResolvedValue(mockProduct);

            const result = await productsService.update(dto);
            expect(mockProductsRepository.update).toHaveBeenCalledWith(dto);
            expect(result.stat_code).toEqual(StatusCodes.BAD_REQUEST);
            expect(result.stat_message).toEqual("Product is not exist");
            expect(result.data).toEqual(undefined);
        });
    });

    describe('delete product', () => {
        const dto: DTOProductByID = {
            id: 1
        };
        it('should delete an existing product', async () => {
            const mockProduct: number = 1;
            (mockProductsRepository.delete as jest.Mock).mockResolvedValue(mockProduct);

            const result = await productsService.delete(dto);

            expect(mockProductsRepository.delete).toHaveBeenCalledWith(dto.id);
            expect(result.stat_code).toEqual(StatusCodes.OK);
            expect(result.stat_message).toEqual("OK");
            expect(result.data).toEqual(undefined);
        });

        it('should return BAD_REQUEST when product not found', async () => {
            const mockProduct: number = 0;
            (mockProductsRepository.delete as jest.Mock).mockResolvedValue(mockProduct);

            const result = await productsService.delete(dto);

            expect(mockProductsRepository.delete).toHaveBeenCalledWith(dto.id);
            expect(result.stat_code).toEqual(StatusCodes.BAD_REQUEST);
            expect(result.stat_message).toEqual("Product is not exist");
            expect(result.data).toEqual(undefined);
        });
    });
});
