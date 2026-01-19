import express from "express";
import type { Request, Response, Express } from 'express';
const app: Express = express();

app.get('/', (req: Request, res: Response) => {
  res.status(200).json({
    message: 'Welcome to Tour Management System Backend',
  });
});

export default app;
