import { IProductsRepository } from "../interfaces/Products";
import ProductModel from "../models/Product";
import { DTOCreateProduct, DTOAllProduct, DTOUpdateProduct } from '../dto/dto.products'




export class ProductsRepository implements IProductsRepository {
    
    async findAll(queryInfo: DTOAllProduct): Promise<any> {
        const condition: Record<string, any> = {
            offset: queryInfo.size * (queryInfo.page - 1),
            limit: queryInfo.size,
            order: [['price', queryInfo.sortPrice]]
        }
        const where: Record<string, any> = {}
        if(queryInfo.name){
            where.name = queryInfo.name
        }
        if(queryInfo.category){
            where.category = queryInfo.category
        }
        condition.where = where
        const products = await ProductModel.findAll({...condition})
        return products
    }
  
    async findById(id: number): Promise<any> {
        const product = await ProductModel.findByPk(id);
        return product
    }
  
    async create(productDTO: DTOCreateProduct): Promise<any> {
        const product = await ProductModel.create({...productDTO});
        return product
    }
  
    async update(productDTO: DTOUpdateProduct): Promise<any> {
        const product = await ProductModel.update(
            productDTO,
            {
                where: {
                    id: productDTO.id,
                },
            },
        );
        return product

    }
  
    async delete(id: number): Promise<any> {
        const result = await ProductModel.destroy(
            {
                where: {
                    id
                },
            },
        );
        return result
    }
}