import { Server } from 'http';
import mongoose from 'mongoose';
import app from './app.js';
import { envVars } from './app/config/env.js';

let server: Server;

const startServer = async () => {
  try {
    await mongoose.connect(
      envVars.DB_URL,
    );
    console.log('Conntect to DB!!');
    server = app.listen(5000, () => {
      console.log('server is listening to port 5000');
    });
  } catch (error) {
    console.log(error);
  }
};

startServer();

process.on('SIGTERM', err => {
  console.log('SIGTERM signal recieved... Server shutting down..', err);
  if (server) {
    server.close(() => {
      process.exit(1);
    });
  }
  process.exit(1);
});

process.on('SIGINT', err => {
  console.log('SIGINT signal recieved... Server shutting down..', err);
  if (server) {
    server.close(() => {
      process.exit(1);
    });
  }
  process.exit(1);
});

process.on('unhandledRejection', err => {
  console.log('unhandled Rejection detected... Server shutting down..', err);
  if (server) {
    server.close(() => {
      process.exit(1);
    });
  }
  process.exit(1);
});

process.on('uncaughtException', err => {
  console.log('Uncaught Exception detected... Server shutting down..', err);
  if (server) {
    server.close(() => {
      process.exit(1);
    });
  }
  process.exit(1);
});

