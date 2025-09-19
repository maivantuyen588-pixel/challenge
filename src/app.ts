import 'reflect-metadata'
import 'dotenv/config'
import 'express-async-errors'

import express, { Express } from 'express'
import http, { Server } from 'http'
import Productsrouter from './routes/products.route'
import bodyParser from 'body-parser'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import userAgent from 'express-useragent'
import compression from 'compression'
import zlib from 'zlib'
import rateLimit from 'express-rate-limit'
import SlowDown from 'express-slow-down'
import hpp from 'hpp'
import nocache from 'nocache'
import gracefulShutdown from 'http-graceful-shutdown'
import consola from 'consola'
import config from './config/config'
import { errorHandler } from './middlewares/errorHandler'


export class App {
    private app: Express
    private server: Server
    private version: string
    private env: string
    private port: string

    constructor() {
        this.app = express()
        this.server = http.createServer(this.app)
        this.version = '/api/v1'
        this.env = config.env
        this.port = config.port
    }


    private async config(): Promise<void> {
        this.app.disable('x-powered-by')
    }

    private async middleware(): Promise<void> {
        this.app.use(userAgent.express())
        this.app.use(nocache())
        this.app.use(bodyParser.json({ limit: '5mb' }))
        this.app.use(bodyParser.urlencoded({ extended: true }))
        this.app.use(helmet({ contentSecurityPolicy: false }))
        this.app.use(hpp({ checkBody: true, checkQuery: true }))
        this.app.use(
        cors({
            origin: '*',
            methods: ['GET', 'POST', 'DELETE', 'PUT', 'PATCH', 'OPTIONS'],
            allowedHeaders: ['Content-Type', 'Authorization', 'Accept'],
            credentials: true
        })
        )
        this.app.use(
        compression({
            strategy: zlib.constants.Z_RLE,
            level: zlib.constants.Z_BEST_COMPRESSION,
            memLevel: zlib.constants.Z_BEST_COMPRESSION
        })
        )
        this.app.use(
        rateLimit({
            windowMs: 24 * 60 * 3, // next request to endpoint
            max: 1000, // maximal request for all endpoint
            message: 'To many request, send back request after 3 minutes'
        })
        )
        this.app.use(
        SlowDown({
            windowMs: 24 * 60 * 1, // next request to endpoint
            delayMs: 24 * 60 * 2000, // increment delay
            delayAfter: 1000 // slow down after request
        })
        )

        if (!['production', 'test'].includes(this.env)) {
            this.app.use(morgan('dev'))
        }

    }

    private async route(): Promise<void> {
        this.app.use(`${this.version}/product`, Productsrouter)
    }

    private async errorHandler(): Promise<void> {
        this.app.use(errorHandler)
    }


    private async run(): Promise<void> {
        const serverInfo: string = `Server is running on port: ${this.port}`

        if (this.env != 'production') {
            this.server.listen(this.port, () => consola.info(serverInfo))
        } else {
            gracefulShutdown(
                this.server.listen(this.port, () => consola.info(serverInfo)),
                {
                    development: false,
                    forceExit: true,
                    timeout: 60000,
                    onShutdown: async function (): Promise<void> {
                    }
                }
            )
        }
    }

    public async main(): Promise<Server> {
        await this.middleware()
        await this.config()
        await this.route()
        await this.errorHandler()
        await this.run()
        return this.server
    }

}

;(async function () {
    const server = await new App().main()
    const unexpectedErrorHandler = (error: any) => {
        consola.info('Un-catch exception')
        consola.error(error)
    }
    
    process.on('uncaughtException', unexpectedErrorHandler)
    process.on('unhandledRejection', unexpectedErrorHandler)
    
    process.on('SIGTERM', () => {
        consola.info('SIGTERM received')
        server.close()
    })
})()