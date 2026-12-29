import 'dotenv/config';
import app from './app.js';
import { closeDatabase, initializeDatabase } from './config/db.js';

const port = Number(process.env.PORT) || 3001;

await initializeDatabase();
const server = app.listen(port, () => {
  console.log(`Nông Nghiệp Xanh API is listening on port ${port}.`);
});

async function shutdown() {
  server.close(async () => {
    await closeDatabase();
    process.exit(0);
  });
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
