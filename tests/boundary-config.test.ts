import { afterAll, beforeAll, expect, it } from '@rstest/core';

import { createFixture } from './fixture';

const { cleanup, lint, start, writeFixture } = createFixture();

beforeAll(async () => {
  await start();
  await writeFixture('src/.boundary.ts', '');
});
afterAll(cleanup);

it.each(['layers() { return []; }', 'get layers() { return []; }', 'set layers(value) {}'])(
  'rejects methods and accessors: %s',
  (property) => {
    const config = `export default defineBoundary({ ${property} });`;
    const messages = lint('use-dot-boundary', 'src/.boundary.ts', config);
    expect(messages).toHaveLength(1);
    expect(messages[0]?.message).toContain('Use named literal properties in a boundary config.');
  },
);
