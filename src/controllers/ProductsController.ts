import { Request, Response } from "express";
import { IProductsService } from "../interfaces/Products";
import { plainToInstance } from 'class-transformer'
import { DTOCreateProduct, DTOProductByID, DTOAllProduct, DTOUpdateProduct } from '../dto/dto.products'



export class ProductsController {
    public productsService: IProductsService;

    constructor(productsService: IProductsService) {
        this.productsService = productsService
    }

    getAll = async (req: Request, res: Response) => {
        const dto = plainToInstance(DTOAllProduct, req.query)
        const response = await this.productsService.findAll(dto)
        res.json(response)
    }

    getOne = async (req: Request, res: Response) => {
        const dto = plainToInstance(DTOProductByID, req.params)
        const response = await this.productsService.findById(dto);
        res.json(response);
    }

    create = async (req: Request, res: Response) => {
        const dto = plainToInstance(DTOCreateProduct, req.body)
        const response = await this.productsService.create(dto);
        res.json(response);
    }

    update = async (req: Request, res: Response) => {
        const dto = plainToInstance(DTOUpdateProduct, { ...req.body, ...req.params})
        const response = await this.productsService.update(dto)
        res.json(response);
    }

    delete = async (req: Request, res: Response) => {
        const dto = plainToInstance(DTOProductByID, req.params)
        const response = await this.productsService.delete(dto)
        res.json(response);
    }
}