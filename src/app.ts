
import express from 'express';
import authRouter from './routes/auth.route';

import cors from 'cors';

import * as dotenv from 'dotenv';
import eventRoute from './routes/event.route';
import  docsRouter  from './routes/docs.route';

import { swaggerSpec } from './config/swagger';

import swaggerUi from 'swagger-ui-express';

dotenv.config();

const app = express();
app.use(express.json());

app.use(cors());

// Register routes
app.use('/api/auth',authRouter); // This should be a GET request to the root URL


app.use("/api/events", eventRoute);


// app.use("/api/docs",docsRouter);

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));


// TODO: remove this 
app.get('/', (req, res) => {
  res.send('Welcome to the Express TypeScript API! \n go to the /api/docs for better docs ' ); 
});

export default app;
