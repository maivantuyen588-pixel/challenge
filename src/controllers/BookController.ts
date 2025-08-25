// src/interface/controllers/BookController.ts
import { Request, Response } from "express";
import { IBookService } from "../interfaces/Book";
export class BookController {
    public bookService: IBookService;

    constructor(bookService: IBookService) {
        this.bookService = bookService
    }

    getAll = async (req: Request, res: Response) => {
        // TODO: add pagination
        const books = await this.bookService.findAll();
        res.json(books);
    }

    getOne = async (req: Request, res: Response) => {
        const id = Number(req.params?.id)
        // TODO: add validation
        const books = await this.bookService.findById(id);
        res.json(books);
    }

    create = async (req: Request, res: Response) => {
        // TODO: add validation
        const bookRequest = req.body
        const books = await this.bookService.create({
            title: bookRequest.title,
            author: bookRequest.author,
            publishedDate: bookRequest.publishedDate
        });
        res.json(books);
    }

    update = async (req: Request, res: Response) => {
        // TODO: add validation
        const id = req.params?.id
        const book = req.body
        book.id = id
        const books = await this.bookService.update(book);
        res.json(books);
    }

    delete = async (req: Request, res: Response) => {
        // TODO: add validation
        const id = Number(req.params?.id)
        const books = await this.bookService.delete(id);
        res.json(books);
    }
}