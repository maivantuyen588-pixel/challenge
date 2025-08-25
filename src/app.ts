import express from 'express';
import bookRoutes from './routes/book.route';
import { errorHandler } from './middlewares/errorHandler';
import bodyParser from 'body-parser';
import logger from 'morgan';

const app = express();
app.use(logger('dev'));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));

const PORT = 3000;

app.use(express.json());

// TODO: add authen middleware
app.use('/book', bookRoutes);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});