import { Server } from "node:http";

import config from "./config";
import express from "express";

import bodyParser from "body-parser";
import helmet from "helmet";
import compression from "compression";

const app = express();

app.set('etag', false);

app
    .use(compression())
    .use(helmet())
    .use(bodyParser.urlencoded({ extended: true }))
    .use(bodyParser.json());

app.get('/', (req, res) => {
    res.send('Server is running');
});

let server: Server | null = null;

export function start(): void {
    server = app.listen(config.httpPort, config.httpAddress, async () => {
        console.log('Listening on', `${config.httpAddress}:${config.httpPort}`);
    });
}

export function stop(): void {
    server?.close((err) => {
        console.log('Server stopped:', err);
    });
}
