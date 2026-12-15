#!/usr/bin/env node
/**
 * The hosted MCP server (`createHttpServer`), as deployed to Railway at https://mcp.ptrn.iambrian.com
 * (`mcp/railway.json`). Listens on `PORT`, 8080 by default.
 */
import { createHttpServer, loadCatalog, loadGuide, registryCatalogs } from './core/index.js';

const port = Number(process.env.PORT ?? 8080);
const server = createHttpServer({ catalogs: registryCatalogs(loadCatalog()), guide: loadGuide() });

server.listen(port, () => console.log(`ptrn-mcp listening on :${port}`));

for (const signal of ['SIGINT', 'SIGTERM'] as const) {
    process.on(signal, () => server.close(() => process.exit(0)));
}
