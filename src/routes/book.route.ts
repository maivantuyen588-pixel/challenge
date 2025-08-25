import { Router } from 'express';
import {
  createItem,
  getItemsList,
  getItemById,
  updateItem,
  deleteItem
} from '../controllers/items.controller';

import { BookRepository } from '../repos/BookRepo'
import { BookService } from '../services/BookService'
import { BookController } from '../controllers/BookController'

const router = Router();

const bookRepository = new BookRepository();
const bookService = new BookService(bookRepository);
const bookController = new BookController(bookService);

router.post('/', bookController.create);
router.get('/', bookController.getAll);
router.get('/:id', bookController.getOne);
router.put('/:id', bookController.update);
router.delete('/:id', bookController.delete);

export default router;