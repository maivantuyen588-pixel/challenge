import { IProductsRepository } from "../interfaces/Products";
import { IProductsService } from "../interfaces/Products";
import { DTOCreateProduct, DTOProductByID, DTOAllProduct, DTOUpdateProduct } from '../dto/dto.products'
import { apiResponse, APIResponse } from '../helpers/helper.apiResponse'
import { StatusCodes } from 'http-status-codes'



export class ProductsService implements IProductsService {
  constructor(private productsRepository: IProductsRepository) {
    this.productsRepository = productsRepository
  }

  async findAll(queryInfo: DTOAllProduct): Promise<APIResponse> {
    const products = await this.productsRepository.findAll(queryInfo);
    return apiResponse(StatusCodes.OK, "OK", products, {
      page: queryInfo.page,
      size: queryInfo.size,
    })
  }

  async findById(dto: DTOProductByID): Promise<APIResponse> {
    const product = await this.productsRepository.findById(dto.id);
    if (!product) return apiResponse(StatusCodes.BAD_REQUEST, "Product is not exist")
    return apiResponse(StatusCodes.OK, "OK", product)
  }

  async create(product: DTOCreateProduct): Promise<APIResponse> {
    const result = await this.productsRepository.create(product);
    return apiResponse(StatusCodes.OK, "OK", result)
  }

  async update(product: DTOUpdateProduct): Promise<APIResponse> {
    const result = await this.productsRepository.update(product);
    if(!result[0]) return apiResponse(StatusCodes.BAD_REQUEST, "Product is not exist")
    return apiResponse(StatusCodes.OK, "OK")
  }

  async delete(dto: DTOProductByID): Promise<APIResponse> {
    const result = await this.productsRepository.delete(dto.id);
    if(!result) return apiResponse(StatusCodes.BAD_REQUEST, "Product is not exist")
    return apiResponse(StatusCodes.OK, "OK")
  }

}