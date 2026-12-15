import assert from 'node:assert/strict';
import type { AddressInfo } from 'node:net';
import { after, before, describe, test } from 'node:test';

import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StreamableHTTPClientTransport } from '@modelcontextprotocol/sdk/client/streamableHttp.js';

import { createHttpServer, type CatalogSource } from './core/http.js';
import { loadGuide } from './core/catalog.js';
import { fixture } from './core/fixture.js';

type TextResult = { content: { type: string; text: string }[] };

/** The latest release is 2.0.0; 1.2.3 is an older one; anything else was never published. */
const catalogs: CatalogSource = async (version) => {
    if (version === undefined || version === '2.0.0')
        return { ...fixture, meta: { ...fixture.meta, version: '2.0.0' } };
    return version === '1.2.3' ? fixture : undefined;
};

describe('src/http.integration.test.ts - the hosted server over HTTP', () => {
    const server = createHttpServer({ catalogs, guide: loadGuide() });
    let origin: string;

    before(async () => {
        await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
        origin = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
    });

    after(async () => {
        server.closeAllConnections();
        await new Promise((resolve) => server.close(resolve));
    });

    async function connect(path: string) {
        const client = new Client({ name: 'test', version: '0.0.0' });
        await client.connect(new StreamableHTTPClientTransport(new URL(path, origin)));
        return client;
    }

    async function call(client: Client, name: string, args: Record<string, unknown> = {}) {
        const result = (await client.callTool({ name, arguments: args })) as TextResult;
        return JSON.parse(result.content[0].text);
    }

    test('/mcp serves every tool from the latest release', async () => {
        const client = await connect('/mcp');
        try {
            assert.equal((await client.listTools()).tools.length, 7);
            const { version, component } = await call(client, 'get_component', { name: 'Button' });
            assert.equal(version, '2.0.0');
            assert.equal(component.import, '@ptrn/react/Button');
        } finally {
            await client.close();
        }
    });

    test('/v<version>/mcp serves that release', async () => {
        const client = await connect('/v1.2.3/mcp');
        try {
            assert.equal((await call(client, 'list_components')).version, '1.2.3');
        } finally {
            await client.close();
        }
    });

    test('a version that was never published answers 404', async () => {
        const response = await fetch(`${origin}/v9.9.9/mcp`, {
            method: 'POST',
            headers: { 'content-type': 'application/json', accept: 'application/json, text/event-stream' },
            body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/list' }),
        });
        assert.equal(response.status, 404);
        assert.match(await response.text(), /@ptrn\/react@9\.9\.9 is not published/);
    });

    test('answers the health check, refuses GET on the endpoint, and allows browsers to call it', async () => {
        const health = await fetch(`${origin}/health`);
        assert.equal(await health.text(), 'ok');

        const get = await fetch(`${origin}/mcp`);
        assert.equal(get.status, 405);
        assert.equal(get.headers.get('allow'), 'POST');

        const preflight = await fetch(`${origin}/mcp`, { method: 'OPTIONS' });
        assert.equal(preflight.status, 204);
        assert.equal(preflight.headers.get('access-control-allow-origin'), '*');

        assert.equal((await fetch(`${origin}/nope`)).status, 404);
    });
});
