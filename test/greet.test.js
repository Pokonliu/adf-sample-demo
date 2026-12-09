import { test } from 'node:test';
import assert from 'node:assert/strict';
import { greet } from '../src/greet.js';

test("greet('Ada') 返回 'Hello, Ada!'", () => {
  assert.equal(greet('Ada'), 'Hello, Ada!');
});
