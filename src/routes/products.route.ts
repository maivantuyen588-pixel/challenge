import { Router } from 'express';
import { ProductsRepository } from '../repos/ProductRepo'
import { ProductsService } from '../services/ProductsService'
import { ProductsController } from '../controllers/ProductsController'

import { validator } from '../middlewares/middleware.validator'
import { DTOCreateProduct, DTOProductByID, DTOAllProduct, DTOUpdateProduct } from '../dto/dto.products'

const router = Router();

const productsRepository = new ProductsRepository();
const productsService = new ProductsService(productsRepository);
const productsController = new ProductsController(productsService);

router.post('/', [validator(DTOCreateProduct)], productsController.create);
router.get('/', [validator(DTOAllProduct)], productsController.getAll);
router.get('/:id', [validator(DTOProductByID)], productsController.getOne);
router.put('/:id', [validator(DTOUpdateProduct)], productsController.update);
router.delete('/:id', [validator(DTOProductByID)], productsController.delete);

export default router;