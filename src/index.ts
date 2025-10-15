import { start as startServer, stop as stopServer } from './app';

(() => {
    startServer();
})();

function handleSignal() {
    stopServer();
    process.exit(0);
}

process.on('SIGTERM', handleSignal);
process.on('SIGINT', handleSignal);
