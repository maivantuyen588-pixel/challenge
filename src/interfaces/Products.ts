import { DTOCreateProduct, DTOProductByID, DTOAllProduct, DTOUpdateProduct } from '../dto/dto.products'
import { APIResponse } from '../helpers/helper.apiResponse'

export interface Product {
    id?: number,
    name?: string,
    category?: string,
    price?: Date
    description?: Date
}

export interface IProductsRepository {
    findAll(queryInfo: DTOAllProduct): Promise<Product[]>;
    findById(id: number): Promise<Product | null>;
    create(product: DTOCreateProduct): Promise<any>;
    update(product: DTOUpdateProduct): Promise<any>;
    delete(id: number): Promise<any>;
}

export interface IProductsService {
    findAll(queryInfo: DTOAllProduct): Promise<APIResponse>;
    findById(id: DTOProductByID): Promise<APIResponse>;
    create(product: DTOCreateProduct): Promise<APIResponse>;
    update(product: DTOUpdateProduct): Promise<APIResponse>;
    delete(id: DTOProductByID): Promise<APIResponse>;
}
