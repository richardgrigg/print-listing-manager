import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';

import modelsRouter from './routes/models.router';
import listingsRouter from './routes/listings.router';
import printJobsRouter from './routes/print-jobs.router';
import stockRouter from './routes/stock.router';

const app = express();

app.use(helmet());
app.use(cors({ origin: process.env.FRONTEND_URL ?? 'http://localhost:5173' }));
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/health', (_req, res) => res.json({ status: 'ok' }));

app.use('/api/models', modelsRouter);
app.use('/api/listings', listingsRouter);
app.use('/api/print-jobs', printJobsRouter);
app.use('/api/stock', stockRouter);

export default app;
