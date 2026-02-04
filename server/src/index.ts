import express from 'express';
import morgan from 'morgan';
import path from 'path';
import dotenv from 'dotenv';

import api from './api';
import basicAuth from "./basic-auth";

// Read the configuration from environment variables
dotenv.config({});

const server = express();
const port = process.env.PORT || 3000;

// EJS setup
server.set('views', path.resolve(__dirname, '../views'));
server.set('view engine', 'ejs');

// Middleware setup
server.use(morgan('dev'));
server.use(express.json());
server.use(express.urlencoded({ extended: false }));
server.use(basicAuth);

// Attach routers
server.use('/api', api);

// Use React for Frontend
server.use(express.static(path.join(__dirname, '../../dist/client')));

// Handle 404 not found
server.use((req, res) => {
  res.status(404).send('404 Not Found');
});

// Start the server
server.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});

