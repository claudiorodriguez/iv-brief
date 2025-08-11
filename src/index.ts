import express from 'express';
import {testJsCode} from './testJs';

const SERVER_PORT = 8080;

const app = express();

app
  .use(express.json())
  .use('/debug', (_, res) => {
    res.send(`Hello ${testJsCode('world')}`);
  });

app.listen(SERVER_PORT, () => {
  console.log(`Server started on port ${SERVER_PORT}`)
});
